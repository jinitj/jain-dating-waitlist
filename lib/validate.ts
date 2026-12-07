import { CITIES, COMMUNITIES, DIETS, EDUCATION, GENDERS, HEARD_FROM, HEIGHTS, SECTS, TIMELINES } from "./site";

export type Application = {
  first_name: string; last_name: string; gender: string; date_of_birth: string; age_bracket: string; height_cm: number | null;
  community: string; sect: string; diet: string; city: string; hometown: string | null;
  education_level: string | null; university: string | null; work: string | null; timeline: string; interests: string | null;
  instagram: string; linkedin: string | null; heard_from: string[];
  email: string; whatsapp: string; ref: string | null; source: string | null;
  applied_by: "self" | "parent";
};

// Which step of the form each field lives on, so the form can jump back to a field the server rejects.
// Four short steps. Everything on step 2 except Instagram is optional, so a cold visitor can apply in about two minutes.
export const STEP_OF: Record<string, number> = {
  gender: 0, first_name: 0, last_name: 0, date_of_birth: 0, city: 0, city_other: 0,
  community: 1, sect: 1, diet: 1, timeline: 1,
  instagram: 2, linkedin: 2, heard_from: 2,
  height_cm: 2, hometown: 2, education_level: 2, university: 2, work: 2, interests: 2,
  email: 3, whatsapp: 3, consent: 3,
};

export function normalisePhone(raw: string): string | null {
  const s = raw.replace(/[\s\-().]/g, "");
  let digits: string;
  if (s.startsWith("+")) digits = s.slice(1);
  else if (/^0\d{10}$/.test(s)) digits = "91" + s.slice(1);
  else if (/^[6-9]\d{9}$/.test(s)) digits = "91" + s;
  else if (/^91[6-9]\d{9}$/.test(s)) digits = s;
  else digits = s;
  if (!/^\d{8,15}$/.test(digits)) return null;
  if (digits.startsWith("91") && !/^91[6-9]\d{9}$/.test(digits)) return null;
  return "+" + digits;
}

export function normaliseInstagram(raw: string): string | null | false {
  let s = raw.trim();
  if (!s) return null;
  s = s.replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@/, "").replace(/[/?#].*$/, "");
  return /^[A-Za-z0-9._]{1,30}$/.test(s) ? s : false;
}

export function normaliseLinkedIn(raw: string): string | null | false {
  const s = raw.trim();
  if (!s) return null;
  const m = s.match(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/(in|pub)\/([A-Za-z0-9\-_%.]{2,100})\/?(?:[?#].*)?$/i);
  return m ? `https://www.linkedin.com/${m[1].toLowerCase()}/${m[2]}` : false;
}

// Age in whole years on a given day, from a YYYY-MM-DD date of birth.
export function ageOn(dob: string, today = new Date()): number | null {
  const m = dob.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  let age = today.getUTCFullYear() - y;
  if (today.getUTCMonth() + 1 < mo || (today.getUTCMonth() + 1 === mo && today.getUTCDate() < d)) age--;
  return age;
}

export function ageBracket(age: number): string | null {
  if (age >= 18 && age <= 21) return "18-21";
  if (age >= 22 && age <= 25) return "22-25";
  if (age >= 26 && age <= 29) return "26-29";
  if (age >= 30 && age <= 35) return "30-35";
  return null;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const oneLine = (v: unknown) => str(v).replace(/\s+/g, " ");
const pick = (opts: { value: string }[], v: unknown) => (opts.some((o) => o.value === str(v)) ? str(v) : "");
type Fail = { ok: false; field: string; error: string };
const fail = (field: string, error: string): Fail => ({ ok: false, field, error });

// Checks one step's fields (or all of them). Shared by the form, step by step, and the server, all at once.
export function validateApplication(body: Record<string, unknown>, onlyStep?: number):
  { ok: true; value: Application } | Fail {
  const on = (f: string) => onlyStep === undefined || STEP_OF[f] === onlyStep;

  const gender = pick(GENDERS, body.gender);
  if (on("gender") && !gender) return fail("gender", "Please choose one.");
  const first_name = oneLine(body.first_name);
  if (on("first_name") && (first_name.length < 1 || first_name.length > 40)) return fail("first_name", "Please enter your first name.");
  const last_name = oneLine(body.last_name);
  if (on("last_name") && (last_name.length < 1 || last_name.length > 40)) return fail("last_name", "Please enter your last name.");
  const date_of_birth = str(body.date_of_birth);
  const age = /^\d{4}-\d{2}-\d{2}$/.test(date_of_birth) ? ageOn(date_of_birth) : null;
  if (on("date_of_birth") && age === null) return fail("date_of_birth", "Please enter your date of birth.");
  const age_bracket = age === null ? "" : ageBracket(age) ?? "";
  if (on("date_of_birth") && !age_bracket) return fail("date_of_birth", "jain.dating is for Jains aged 18 to 35 for now.");

  const community = pick(COMMUNITIES, body.community);
  if (on("community") && !community) return fail("community", "Please choose one.");
  const sect = pick(SECTS, body.sect);
  if (on("sect") && !sect) return fail("sect", "Please choose one.");
  const diet = pick(DIETS, body.diet);
  if (on("diet") && !diet) return fail("diet", "Please choose one.");

  let city = str(body.city);
  if (city === "Other") city = oneLine(body.city_other);
  else if (!CITIES.includes(city)) city = "";
  if (on("city") && (city.length < 2 || city.length > 60))
    return fail(str(body.city) === "Other" ? "city_other" : "city", "Please tell us which city you live in.");

  const timeline = pick(TIMELINES, body.timeline);
  if (on("timeline") && !timeline) return fail("timeline", "Please choose one.");

  // Optional details: checked only when given.
  const height_cm = Number(pick(HEIGHTS, body.height_cm)) || null;
  const hometown = oneLine(body.hometown);
  if (on("hometown") && hometown && (hometown.length < 2 || hometown.length > 60)) return fail("hometown", "Please keep this to a town or city.");
  const education_level = pick(EDUCATION, body.education_level) || null;
  const university = oneLine(body.university);
  if (on("university") && university && (university.length < 2 || university.length > 200))
    return fail("university", "Please keep this under 200 characters.");
  const work = str(body.work);
  if (on("work") && work && (work.length < 2 || work.length > 400)) return fail("work", "Please keep this under 400 characters.");
  const interests = str(body.interests);
  if (on("interests") && interests.length > 400) return fail("interests", "Please keep this under 400 characters.");

  const ig = normaliseInstagram(str(body.instagram));
  if (on("instagram") && !ig) return fail("instagram", ig === false ? "That doesn't look like an Instagram handle." : "Please add your Instagram handle so we can verify you.");
  const li = normaliseLinkedIn(str(body.linkedin));
  if (on("linkedin") && li === false) return fail("linkedin", "Please paste your LinkedIn profile link, like linkedin.com/in/yourname.");
  const heardRaw = Array.isArray(body.heard_from) ? body.heard_from : [];
  const heard_from = HEARD_FROM.map((o) => o.value).filter((v) => heardRaw.includes(v));

  const email = str(body.email).toLowerCase();
  if (on("email") && (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)))
    return fail("email", "Please enter a valid email address.");
  const whatsapp = normalisePhone(str(body.whatsapp));
  if (on("whatsapp") && !whatsapp) return fail("whatsapp", "Please enter a valid WhatsApp number, like 98765 43210.");
  if (on("consent") && body.consent !== true)
    return fail("consent", "Please tick the box so we can review your application and contact you.");

  const ref = /^[A-Za-z0-9]{6}$/.test(str(body.ref)) ? str(body.ref).toUpperCase() : null;
  const source = str(body.source).slice(0, 40) || null;
  const applied_by = str(body.applied_by) === "parent" ? "parent" : "self";

  return {
    ok: true,
    value: {
      first_name, last_name, gender, date_of_birth, age_bracket, height_cm, community, sect, diet, city,
      hometown: hometown || null, education_level, university: university || null, work: work || null,
      timeline, interests: interests || null,
      instagram: ig || "", linkedin: li || null, heard_from, email, whatsapp: whatsapp ?? "", ref, source, applied_by,
    },
  };
}
