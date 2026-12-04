"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ShareBox from "./ShareBox";
import { AGE_BRACKETS, CITIES } from "@/lib/site";

type Status = { place: number; total: number; referrals: number; first_name: string };
type Done = { code: string; status: Status | null };

const empty = { name: "", email: "", whatsapp: "", age_bracket: "", city: "", city_other: "", instagram: "", website: "" };

export default function JoinForm({ refCode, source }: { refCode: string | null; source: string | null }) {
  const [v, setV] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<{ field?: string; error: string } | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const started = useRef<number>(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    started.current = Date.now();
    const saved = typeof window !== "undefined" ? localStorage.getItem("jd_code") : null;
    if (saved && /^[A-Z0-9]{6}$/.test(saved)) setDone({ code: saved, status: null });
  }, []);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));
  const bad = (f: string) => (err?.field === f ? true : undefined);
  const fieldErr = (f: string) => err?.field === f ? <span className="ferr" id={`${f}-err`}>{err.error}</span> : null;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setErr(null);
    if (!consent) {
      setErr({ field: "consent", error: "Please tick the box so we can contact you about your invitation." });
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, consent, ref: refCode, source, t: started.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErr({ field: data.field, error: data.error || "Something went wrong. Please try again." });
        if (data.field) document.getElementById(`f-${data.field}`)?.focus();
        return;
      }
      localStorage.setItem("jd_code", data.code);
      setDone({ code: data.code, status: data.status });
      setTimeout(() => box.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch {
      setErr({ error: "We couldn't reach the server. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    const s = done.status;
    return (
      <div className="card" ref={box} role="status">
        <p className="small" style={{ margin: 0, fontWeight: 600 }}>
          {s ? `Noted, with pleasure, ${s.first_name}.` : "Welcome back."} You're on the list.
        </p>
        {s ? (
          <>
            <div className="place">#{s.place}</div>
            <p className="small">in line, out of {s.total.toLocaleString("en-IN")} waiting. We'll write on WhatsApp or email when your invitation is ready.</p>
          </>
        ) : (
          <h3 style={{ marginTop: 12 }}>Your invitation is on its way.</h3>
        )}
        <h3 style={{ marginTop: 22 }}>Move up the list</h3>
        <p className="small">Each friend who joins with your link moves you ahead of everyone who hasn't shared theirs.</p>
        <ShareBox code={done.code} />
        <p className="small" style={{ marginTop: 18 }}>
          Check your place any time: <Link href={`/status/${done.code}`}>jain.dating/status/{done.code}</Link>
        </p>
        {!s && (
          <button type="button" className="btn ghost sm" style={{ marginTop: 6 }}
            onClick={() => { localStorage.removeItem("jd_code"); setDone(null); started.current = Date.now(); }}>
            Not you? Request another invitation
          </button>
        )}
      </div>
    );
  }

  return (
    <form className="card" onSubmit={submit} noValidate aria-label="Request an invitation">
      <div className="fields">
        <div className="f full">
          <label htmlFor="f-name">Full name</label>
          <input id="f-name" autoComplete="name" required value={v.name} onChange={set("name")} aria-invalid={bad("name")} maxLength={80} />
          {fieldErr("name")}
        </div>
        <div className="f">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" type="email" autoComplete="email" inputMode="email" required value={v.email} onChange={set("email")} aria-invalid={bad("email")} maxLength={200} />
          {fieldErr("email")}
        </div>
        <div className="f">
          <label htmlFor="f-whatsapp">WhatsApp number</label>
          <div className="phone-in">
            <span aria-hidden="true">+91</span>
            <input id="f-whatsapp" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="98765 43210" required value={v.whatsapp} onChange={set("whatsapp")} aria-invalid={bad("whatsapp")} maxLength={20} />
          </div>
          {fieldErr("whatsapp")}
        </div>
        <div className="f">
          <label htmlFor="f-age_bracket">Age</label>
          <select id="f-age_bracket" required value={v.age_bracket} onChange={set("age_bracket")} aria-invalid={bad("age_bracket")}>
            <option value="" disabled>Choose</option>
            {AGE_BRACKETS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>
          {fieldErr("age_bracket")}
        </div>
        <div className="f">
          <label htmlFor="f-city">City</label>
          <select id="f-city" required value={v.city} onChange={set("city")} aria-invalid={bad("city")}>
            <option value="" disabled>Choose</option>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            <option value="Other">Somewhere else</option>
          </select>
          {fieldErr("city")}
        </div>
        {v.city === "Other" && (
          <div className="f full">
            <label htmlFor="f-city_other">Which city?</label>
            <input id="f-city_other" autoComplete="address-level2" value={v.city_other} onChange={set("city_other")} aria-invalid={bad("city_other")} maxLength={60} />
            {fieldErr("city_other")}
          </div>
        )}
        <div className="f full">
          <label htmlFor="f-instagram">Instagram <em>(optional)</em></label>
          <input id="f-instagram" placeholder="@yourhandle" autoCapitalize="none" autoCorrect="off" value={v.instagram} onChange={set("instagram")} aria-invalid={bad("instagram")} aria-describedby="ig-hint" maxLength={80} />
          <span className="hint" id="ig-hint">Helps us confirm you're a real person, so invitations reach real people first.</span>
          {fieldErr("instagram")}
        </div>
        <div className="hp" aria-hidden="true">
          <label htmlFor="f-website">Leave this empty</label>
          <input id="f-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
        </div>
      </div>

      <label className="consent">
        <input id="f-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={bad("consent")} />
        <span>
          I'm a Jain aged 18 to 35, and I agree that jain.dating may contact me on WhatsApp and email about my invitation and the launch,
          as set out in the <Link href="/privacy" target="_blank">privacy notice</Link>. I can ask to be removed at any time.
        </span>
      </label>
      {fieldErr("consent")}

      <div className="submit-row">
        <button className="btn acc" type="submit" disabled={busy}>{busy ? "Requesting…" : "Request my invitation"}</button>
        <span className="small">Takes 30 seconds. No spam, ever.</span>
      </div>
      {err && !err.field && <div className="formerr" role="alert">{err.error}</div>}
      {err?.field && <div className="hp" role="alert">{err.error}</div>}
    </form>
  );
}
