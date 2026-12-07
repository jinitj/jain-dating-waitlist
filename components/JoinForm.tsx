"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ShareBox from "./ShareBox";
import {
  CITIES, COMMUNITIES, DIETS, EDUCATION, GENDERS, HEARD_FROM, HEIGHTS, OFFICIAL_DOMAIN, SECTS, TIMELINES,
} from "@/lib/site";
import { STEP_OF, validateApplication } from "@/lib/validate";
import { track } from "@/lib/track";

type Status = { place: number; total: number; referrals: number; first_name: string };
type Done = { code: string; status: Status | null };
type Opt = { value: string; label: string };

const empty = {
  gender: "", first_name: "", last_name: "", date_of_birth: "", height_cm: "",
  community: "", sect: "", diet: "",
  city: "", city_other: "", hometown: "",
  education_level: "", university: "", work: "",
  timeline: "", interests: "",
  instagram: "", linkedin: "",
  email: "", whatsapp: "", website: "",
};
type Values = typeof empty;

const STEPS = [
  { title: "The basics", note: "We open city by city, so this tells us where to begin." },
  { title: "Background", note: "So we can suggest people with a similar background." },
  { title: "Verify it's you", note: "Every application is read by a person. Your Instagram helps us confirm you're real." },
  { title: "How we'll reach you", note: "Only used to tell you our decision. Never shown to anyone else." },
];

// Pre-tick "how did you hear about us" from the link they arrived on (jain.dating/ig, /wa, ?utm_source=...).
function heardFromSource(source: string | null): string[] {
  const s = (source ?? "").toLowerCase();
  if (s.startsWith("ig") || s.includes("instagram")) return ["instagram"];
  if (s.startsWith("wa") || s.includes("whatsapp")) return ["whatsapp"];
  if (s.includes("google") || s === "search") return ["search"];
  return [];
}
const DRAFT_KEY = "jd_application_draft";
const OPTIONAL_DETAILS = ["height_cm", "hometown", "education_level", "university", "work", "interests"];

export default function JoinForm({ refCode, source, forParent = false }: { refCode: string | null; source: string | null; forParent?: boolean }) {
  // "parent": a mother or father applying on behalf of their son or daughter. Answers describe the child; contact details are the parent's.
  const [who, setWho] = useState<"self" | "parent">(forParent ? "parent" : "self");
  const par = who === "parent";
  const [v, setV] = useState<Values>(empty);
  const [heard, setHeard] = useState<string[]>(refCode ? ["member"] : heardFromSource(source));
  const [consent, setConsent] = useState(false);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<{ field?: string; error: string } | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [more, setMore] = useState(false);
  const started = useRef<number>(0);
  const box = useRef<HTMLFormElement & HTMLDivElement>(null);

  useEffect(() => {
    started.current = Date.now();
    const saved = localStorage.getItem("jd_code");
    if (saved && /^[A-Z0-9]{6}$/.test(saved)) { setDone({ code: saved, status: null }); return; }
    try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
      if (d?.v) { setV({ ...empty, ...d.v, website: "" }); setHeard(d.heard ?? []); setStep(Math.min(d.step ?? 0, STEPS.length - 1)); if (d.who === "parent" || d.who === "self") setWho(forParent ? "parent" : d.who); }
    } catch { /* ignore a broken draft */ }
  }, []);

  // Keep a draft for this tab only, so a refresh doesn't lose a half-finished application.
  useEffect(() => {
    if (!done && started.current) sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ v: { ...v, website: "" }, heard, step, who }));
  }, [v, heard, step, done, who]);

  const startedTracked = useRef(false);
  const touched = () => {
    if (startedTracked.current) return;
    startedTracked.current = true;
    track("form_start");
  };
  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    touched();
    setV((s) => ({ ...s, [k]: e.target.value }));
  };
  const choose = (k: keyof Values, val: string) => { touched(); setV((s) => ({ ...s, [k]: val })); };
  const bad = (f: string) => (err?.field === f ? true : undefined);
  const fieldErr = (f: string) => err?.field === f ? <span className="ferr" id={`${f}-err`} role="alert">{err.error}</span> : null;

  const payload = () => ({ ...v, heard_from: heard, consent, ref: refCode, source, applied_by: who, t: started.current });

  function focusField(f: string) {
    if (OPTIONAL_DETAILS.includes(f)) setMore(true);
    setTimeout(() => {
      const el = document.getElementById(`f-${f}`) as HTMLElement | null;
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 30);
  }

  function goTo(n: number) {
    setErr(null);
    setStep(n);
    setTimeout(() => {
      box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      box.current?.querySelector<HTMLElement>("h3")?.focus();
    }, 30);
  }

  function next() {
    const r = validateApplication(payload(), step);
    if (!r.ok) { setErr({ field: r.field, error: r.error }); focusField(r.field); track("step_error", step, r.field); return; }
    track("step_done", step);
    goTo(step + 1);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    if (step < STEPS.length - 1) { next(); return; }
    setErr(null);
    const r = validateApplication(payload());
    if (!r.ok) {
      setErr({ field: r.field, error: r.error });
      setStep(STEP_OF[r.field] ?? step);
      focusField(r.field);
      return;
    }
    setBusy(true);
    track("submit", step);
    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload()),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        track("submit_error", step, data.field || String(res.status));
        setErr({ field: data.field, error: data.error || "Something went wrong. Please try again." });
        if (data.field) { setStep(STEP_OF[data.field] ?? step); focusField(data.field); }
        return;
      }
      track("submit_ok", step, who);
      localStorage.setItem("jd_code", data.code);
      sessionStorage.removeItem(DRAFT_KEY);
      setDone({ code: data.code, status: data.status });
      setTimeout(() => box.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch {
      track("submit_error", step, "network");
      setErr({ error: "We couldn't reach the server. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  const genderOpts: Opt[] = par ? GENDERS.map((g) => ({ ...g, label: g.value === "man" ? "Son" : "Daughter" })) : GENDERS;
  const choices = (name: keyof Values, opts: Opt[], cols = 2) => (
    <div className={`opts c${cols}`} role="radiogroup" id={`f-${name}`} tabIndex={-1}
      aria-labelledby={`l-${name}`} aria-invalid={bad(name)} aria-describedby={err?.field === name ? `${name}-err` : undefined}>
      {opts.map((o) => (
        <label key={o.value} className={v[name] === o.value ? "opt on" : "opt"}>
          <input type="radio" name={name} value={o.value} checked={v[name] === o.value} onChange={() => choose(name, o.value)} />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );

  if (done) {
    const s = done.status;
    return (
      <div className="card" ref={box} role="status">
        <p className="small" style={{ margin: 0, fontWeight: 600 }}>
          {s ? (par ? `Thank you. ${s.first_name}'s application is in.` : `Thank you, ${s.first_name}. Your application is in.`) : "Welcome back. Your application is in."}
        </p>
        <h3 style={{ marginTop: 12 }}>Every application is read by a person.</h3>
        <p className="small">
          We review applications by hand, in the order of the list. When we've read yours, we'll write on WhatsApp or email.
          {s ? ` You're #${s.place.toLocaleString("en-IN")} in line for review.` : ""}
        </p>
        <p className="notice">We'll only ever contact you from an <b>@{OFFICIAL_DOMAIN}</b> email address or our verified WhatsApp. We will never ask you for money or a password.</p>
        <h3 style={{ marginTop: 22 }}>Move up the list</h3>
        <p className="small">Each friend who applies with your link moves you ahead of everyone who hasn't shared theirs. The more people from your city apply, the sooner we open there.</p>
        <ShareBox code={done.code} />
        <p className="small" style={{ marginTop: 18 }}>
          Check your application any time: <Link href={`/status/${done.code}`}>jain.dating/status/{done.code}</Link>
        </p>
        {!s && (
          <button type="button" className="btn ghost sm" style={{ marginTop: 6 }}
            onClick={() => { localStorage.removeItem("jd_code"); setDone(null); setStep(0); started.current = Date.now(); }}>
            Not you? Start a new application
          </button>
        )}
      </div>
    );
  }

  const last = step === STEPS.length - 1;
  return (
    <form className="card apply" ref={box} onSubmit={submit} noValidate aria-label="Apply to jain.dating">
      <div className="progress" aria-hidden="true"><i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
      <p className="small stepno">Step {step + 1} of {STEPS.length}</p>
      <h3 tabIndex={-1}>{STEPS[step].title}</h3>
      <p className="small">{STEPS[step].note}</p>

      <div className="fields">
        {step === 0 && <>
          <div className="f full">
            <span className="lab" id="l-who">Who's applying?</span>
            <div className="opts c2" role="radiogroup" aria-labelledby="l-who">
              {([["self", "Myself"], ["parent", "My son or daughter (I'm a parent)"]] as const).map(([val, label]) => (
                <label key={val} className={who === val ? "opt on" : "opt"}>
                  <input type="radio" name="who" value={val} checked={who === val} onChange={() => { touched(); setWho(val); }} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            {par && <span className="hint">Fill this in with your son's or daughter's details. We'll ask for your own phone number and email at the end.</span>}
          </div>
          <div className="f full">
            <span className="lab" id="l-gender">{par ? "Applying for my" : "I am a"}</span>
            {choices("gender", genderOpts)}
            {fieldErr("gender")}
          </div>
          <div className="f">
            <label htmlFor="f-first_name">{par ? "Their first name" : "First name"}</label>
            <input id="f-first_name" autoComplete="given-name" value={v.first_name} onChange={set("first_name")} aria-invalid={bad("first_name")} maxLength={40} />
            {fieldErr("first_name")}
          </div>
          <div className="f">
            <label htmlFor="f-last_name">{par ? "Their last name" : "Last name"}</label>
            <input id="f-last_name" autoComplete="family-name" value={v.last_name} onChange={set("last_name")} aria-invalid={bad("last_name")} maxLength={40} />
            {fieldErr("last_name")}
          </div>
          <div className="f">
            <label htmlFor="f-date_of_birth">{par ? "Their date of birth" : "Date of birth"}</label>
            <input id="f-date_of_birth" type="date" autoComplete="bday" value={v.date_of_birth} onChange={set("date_of_birth")} aria-invalid={bad("date_of_birth")} min="1985-01-01" max={new Date().toISOString().slice(0, 10)} />
            {fieldErr("date_of_birth")}
          </div>
          <div className="f">
            <label htmlFor="f-city">{par ? "City they live in" : "City you live in"}</label>
            <select id="f-city" value={v.city} onChange={set("city")} aria-invalid={bad("city")}>
              <option value="" disabled>Choose</option>
              {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              <option value="Other">Somewhere else</option>
            </select>
            {fieldErr("city")}
          </div>
          {v.city === "Other" && (
            <div className="f full">
              <label htmlFor="f-city_other">Which city?</label>
              <input id="f-city_other" autoComplete="address-level2" placeholder="e.g. Udaipur, or London, UK" value={v.city_other} onChange={set("city_other")} aria-invalid={bad("city_other")} maxLength={60} />
              {fieldErr("city_other")}
            </div>
          )}
        </>}

        {step === 1 && <>
          <div className="f full">
            <span className="lab" id="l-community">Community</span>
            {choices("community", COMMUNITIES, 3)}
            {fieldErr("community")}
          </div>
          <div className="f full">
            <span className="lab" id="l-sect">Sect</span>
            {choices("sect", SECTS, 3)}
            {fieldErr("sect")}
          </div>
          <div className="f full">
            <span className="lab" id="l-diet">Diet</span>
            {choices("diet", DIETS)}
            {fieldErr("diet")}
          </div>
          <div className="f full">
            <span className="lab" id="l-timeline">{par ? "When are they hoping to marry?" : "When are you hoping to marry?"}</span>
            {choices("timeline", TIMELINES)}
            {fieldErr("timeline")}
          </div>
        </>}

        {step === 2 && <>
          <div className="f full">
            <label htmlFor="f-instagram">{par ? "Their Instagram handle" : "Instagram handle"}</label>
            <input id="f-instagram" placeholder="@yourhandle" autoCapitalize="none" autoCorrect="off" value={v.instagram} onChange={set("instagram")} aria-invalid={bad("instagram")} aria-describedby="ig-hint" maxLength={80} />
            <span className="hint" id="ig-hint">Only to confirm {par ? "they're" : "you're"} a real person. A private account is fine; we may send a follow request. We never post or message from it.</span>
            {fieldErr("instagram")}
          </div>
          <div className="f full">
            <label htmlFor="f-linkedin">{par ? "Their LinkedIn" : "LinkedIn"} profile link <em>(optional)</em></label>
            <input id="f-linkedin" type="url" inputMode="url" placeholder="linkedin.com/in/yourname" autoCapitalize="none" autoCorrect="off" value={v.linkedin} onChange={set("linkedin")} aria-invalid={bad("linkedin")} maxLength={200} />
            {fieldErr("linkedin")}
          </div>
          <details className="f full more" open={more} onToggle={(e) => setMore(e.currentTarget.open)}>
            <summary>Optional: add a few details to be reviewed sooner</summary>
            <div className="fields" style={{ marginTop: 12 }}>
              <div className="f">
                <label htmlFor="f-height_cm">Height</label>
                <select id="f-height_cm" value={v.height_cm} onChange={set("height_cm")} aria-invalid={bad("height_cm")}>
                  <option value="">Choose</option>
                  {HEIGHTS.map((h) => <option key={h.value} value={h.value}>{h.label}</option>)}
                </select>
              </div>
              <div className="f">
                <label htmlFor="f-hometown">Hometown</label>
                <input id="f-hometown" placeholder="e.g. Jodhpur" value={v.hometown} onChange={set("hometown")} aria-invalid={bad("hometown")} maxLength={60} />
                {fieldErr("hometown")}
              </div>
              <div className="f full">
                <span className="lab" id="l-education_level">Highest level of education</span>
                {choices("education_level", EDUCATION, 3)}
              </div>
              <div className="f full">
                <label htmlFor="f-university">University and field of study</label>
                <input id="f-university" placeholder="e.g. NMIMS Mumbai, Finance" value={v.university} onChange={set("university")} aria-invalid={bad("university")} maxLength={200} />
                {fieldErr("university")}
              </div>
              <div className="f full">
                <label htmlFor="f-work">{par ? "What do they do?" : "What do you do?"}</label>
                <textarea id="f-work" rows={2} placeholder="e.g. I run a small design studio, and help with our family textile business in Surat." value={v.work} onChange={set("work")} aria-invalid={bad("work")} maxLength={400} />
                {fieldErr("work")}
              </div>
              <div className="f full">
                <label htmlFor="f-interests">{par ? "How do they spend their time?" : "How do you spend your time?"}</label>
                <textarea id="f-interests" rows={2} placeholder="e.g. Badminton on weekends, baking, a big trip every winter." value={v.interests} onChange={set("interests")} aria-invalid={bad("interests")} maxLength={400} />
                {fieldErr("interests")}
              </div>
            </div>
          </details>
          <fieldset className="f full" id="f-heard_from" tabIndex={-1}>
            <legend className="lab">How did you hear about jain.dating? <em className="hint">(optional)</em></legend>
            <div className="opts c2">
              {HEARD_FROM.map((o) => (
                <label key={o.value} className={heard.includes(o.value) ? "opt on" : "opt"}>
                  <input type="checkbox" checked={heard.includes(o.value)}
                    onChange={(e) => setHeard((h) => e.target.checked ? [...h, o.value] : h.filter((x) => x !== o.value))} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>}

        {step === 3 && <>
          <div className="f full">
            <label htmlFor="f-email">{par ? "Your email" : "Email"}</label>
            <input id="f-email" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={set("email")} aria-invalid={bad("email")} maxLength={200} />
            {fieldErr("email")}
          </div>
          <div className="f full">
            <label htmlFor="f-whatsapp">{par ? "Your WhatsApp number" : "WhatsApp number"}</label>
            <div className="phone-in">
              <span aria-hidden="true">+91</span>
              <input id="f-whatsapp" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="98765 43210" value={v.whatsapp} onChange={set("whatsapp")} aria-invalid={bad("whatsapp")} aria-describedby="wa-hint" maxLength={20} />
            </div>
            <span className="hint" id="wa-hint">Outside India? Start with + and your country code.</span>
            {fieldErr("whatsapp")}
          </div>
          <p className="notice full">We'll only ever contact you from an <b>@{OFFICIAL_DOMAIN}</b> email address or our verified WhatsApp. We will never ask you for money or a password.</p>
        </>}

        <div className="hp" aria-hidden="true">
          <label htmlFor="f-website">Leave this empty</label>
          <input id="f-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
        </div>
      </div>

      {last && <>
        <label className="consent">
          <input id="f-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={bad("consent")} />
          {par ? (
            <span>
              I'm their parent. They know about this application and are happy for me to apply. The answers are true, and I agree that
              jain.dating may review it, check their Instagram and LinkedIn, and contact me on WhatsApp and email about it, as set out in the{" "}
              <Link href="/privacy" target="_blank">privacy notice</Link>. Either of us can ask for these details to be deleted at any time.
            </span>
          ) : (
            <span>
              I'm a Jain aged 18 to 35, my answers are true, and I agree that jain.dating may review my application, check my Instagram
              and LinkedIn, and contact me on WhatsApp and email about it, as set out in the{" "}
              <Link href="/privacy" target="_blank">privacy notice</Link>. I can ask for my details to be deleted at any time.
            </span>
          )}
        </label>
        {fieldErr("consent")}
      </>}

      <div className="submit-row">
        {step > 0 && <button type="button" className="btn ghost" onClick={() => goTo(step - 1)}>Back</button>}
        <button className="btn acc" type="submit" disabled={busy}>
          {last ? (busy ? "Sending…" : "Submit my application") : "Continue"}
        </button>
        {step === 0 && <span className="small">About 2 minutes. Free. Every application is read by a person.</span>}
      </div>
      {err && !err.field && <div className="formerr" role="alert">{err.error}</div>}
    </form>
  );
}
