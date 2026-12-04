import { AGE_BRACKETS, CITIES } from "./site";

export type JoinInput = {
  name: string; email: string; whatsapp: string; age_bracket: string; city: string;
  instagram: string | null; ref: string | null; source: string | null;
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

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateJoin(body: Record<string, unknown>):
  { ok: true; value: JoinInput } | { ok: false; field: string; error: string } {
  const name = str(body.name).replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 80) return { ok: false, field: "name", error: "Please enter your name." };

  const email = str(body.email).toLowerCase();
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return { ok: false, field: "email", error: "Please enter a valid email address." };

  const whatsapp = normalisePhone(str(body.whatsapp));
  if (!whatsapp) return { ok: false, field: "whatsapp", error: "Please enter a valid WhatsApp number, like 98765 43210." };

  const age_bracket = str(body.age_bracket);
  if (!AGE_BRACKETS.some((a) => a.value === age_bracket))
    return { ok: false, field: "age_bracket", error: "Please choose your age. jain.dating is for ages 18 to 35." };

  let city = str(body.city);
  if (city === "Other") city = str(body.city_other).replace(/\s+/g, " ");
  else if (!CITIES.includes(city)) city = "";
  if (city.length < 2 || city.length > 60)
    return { ok: false, field: city === "" && str(body.city) === "Other" ? "city_other" : "city", error: "Please tell us your city." };

  const instagram = normaliseInstagram(str(body.instagram));
  if (instagram === false) return { ok: false, field: "instagram", error: "That doesn't look like an Instagram handle." };

  if (body.consent !== true)
    return { ok: false, field: "consent", error: "Please tick the box so we can contact you about your invitation." };

  const ref = /^[A-Za-z0-9]{6}$/.test(str(body.ref)) ? str(body.ref).toUpperCase() : null;
  const source = str(body.source).slice(0, 40) || null;

  return { ok: true, value: { name, email, whatsapp, age_bracket, city, instagram, ref, source } };
}
