import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin";
import { allSignups, type Signup } from "@/lib/signups";
import { COMMUNITIES, DIETS, EDUCATION, GENDERS, HEARD_FROM, HEIGHTS, SECTS, STATUSES, TIMELINES, labelOf } from "@/lib/site";
import { ageOn } from "@/lib/validate";
import { getFunnel, type Funnel } from "@/lib/funnel";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Applications admin", robots: { index: false, follow: false } };

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function tally(values: string[]) {
  const m = new Map<string, number>();
  values.forEach((v) => m.set(v, (m.get(v) ?? 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

export default async function Admin({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  if (!(await isAdmin())) {
    const configured = (process.env.ADMIN_PASSWORD ?? "").length >= 8;
    return (
      <main className="page" style={{ maxWidth: 440 }}>
        <h1>Waitlist <i>admin</i></h1>
        {!configured ? (
          <p>Set an <strong>ADMIN_PASSWORD</strong> of at least 8 characters in Vercel, then redeploy.</p>
        ) : (
          <form method="post" action="/api/admin/login" className="card">
            <div className="f">
              <label htmlFor="pw">Password</label>
              <input id="pw" name="password" type="password" autoComplete="current-password" required autoFocus />
            </div>
            {sp.error && <p className="ferr" role="alert" style={{ marginTop: 10 }}>That password didn't match.</p>}
            <button className="btn acc" style={{ marginTop: 16 }} type="submit">Sign in</button>
          </form>
        )}
      </main>
    );
  }

  let rows;
  const funnel = await getFunnel(Number(sp.days) > 0 ? Math.min(Number(sp.days), 90) : 14).catch(() => null);
  try {
    rows = await allSignups();
  } catch (e) {
    return <main className="page"><h1>Can't reach the database</h1><p>Check SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel, and that schema.sql was run.</p><pre>{String((e as Error).message ?? e)}</pre></main>;
  }

  const now = Date.now();
  const day = 864e5;
  const today = rows.filter((r) => now - +new Date(r.created_at) < day).length;
  const week = rows.filter((r) => now - +new Date(r.created_at) < 7 * day).length;
  const referred = rows.filter((r) => r.referred_by).length;
  const count = (st: string) => rows.filter((r) => r.status === st).length;
  const cities = tally(rows.map((r) => r.city));
  const ages = tally(rows.map((r) => r.age_bracket));
  const sources = tally(rows.map((r) => r.source ?? "direct"));
  const genders = tally(rows.map((r) => labelOf(GENDERS, r.gender) || "not asked"));

  const status = sp.status ?? "pending";
  const city = sp.city ?? "";
  const gender = sp.gender ?? "";
  const q = (sp.q ?? "").toLowerCase().trim();
  // The review queue reads oldest first, in the same order as the public queue: friends referred, then who applied first.
  const ordered = status === "pending"
    ? [...rows].sort((a, b) => b.referral_count - a.referral_count || +new Date(a.created_at) - +new Date(b.created_at))
    : rows;
  const shown = ordered.filter((r) =>
    (status === "all" || r.status === status) &&
    (!city || r.city === city) &&
    (!gender || r.gender === gender) &&
    (!q || [r.name, r.email, r.whatsapp, r.instagram ?? "", r.referral_code, r.university ?? "", r.work ?? "", r.hometown ?? ""]
      .some((x) => x.toLowerCase().includes(q))));
  const page = shown.slice(0, 200);

  const qs = (over: Record<string, string>) => {
    const u = new URLSearchParams();
    const all = { status, city, gender, q: sp.q ?? "", ...over };
    Object.entries(all).forEach(([k, v]) => v && u.set(k, v));
    return `?${u.toString()}`;
  };
  const back = qs({});
  const [savedCode, savedStatus] = (sp.saved ?? "").split("-");

  return (
    <main className="admin">
      <div className="toolbar" style={{ justifyContent: "space-between" }}>
        <h1 style={{ margin: 0 }}>jain<span style={{ color: "var(--acc)" }}>.</span>dating applications</h1>
        <div className="toolbar" style={{ margin: 0 }}>
          <a className="btn acc sm" href="/api/admin/export">Download all as CSV</a>
          <form method="post" action="/api/admin/logout"><button className="btn ghost sm" type="submit">Sign out</button></form>
        </div>
      </div>

      {savedCode && <p className="notice" role="status">Saved: {savedCode} is now {labelOf(STATUSES, savedStatus).toLowerCase()}.</p>}
      {sp.failed && <p className="formerr" role="alert">That decision didn't save. Check that applications.sql has been run in Supabase, then try again.</p>}

      <div className="kpis">
        <div><b>{rows.length.toLocaleString("en-IN")}</b><span>Applications</span></div>
        <div><b>{count("pending")}</b><span>To review</span></div>
        <div><b>{count("approved")}</b><span>Approved</span></div>
        <div><b>{count("waitlisted")}</b><span>Waitlisted</span></div>
        <div><b>{count("rejected")}</b><span>Not now</span></div>
        <div><b>{today}</b><span>Last 24 hours</span></div>
        <div><b>{week}</b><span>Last 7 days</span></div>
        <div><b>{rows.length ? Math.round((referred / rows.length) * 100) : 0}%</b><span>Came from a friend's link</span></div>
      </div>

      <div className="kpis">
        <div><span>By city</span>{cities.slice(0, 8).map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
        <div><span>By gender</span>{genders.map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
        <div><span>By age</span>{ages.map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
        <div><span>By source</span>{sources.slice(0, 8).map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
      </div>

      <FunnelView funnel={funnel} />

      <div className="tabs" role="navigation" aria-label="Filter by status">
        {[...STATUSES, { value: "all", label: "All" }].map((t) => (
          <a key={t.value} href={qs({ status: t.value })} aria-current={status === t.value ? "page" : undefined}>
            {t.label} <span>{t.value === "all" ? rows.length : count(t.value)}</span>
          </a>
        ))}
      </div>

      <form className="toolbar" method="get">
        <input type="hidden" name="status" value={status} />
        <select name="city" defaultValue={city} aria-label="Filter by city">
          <option value="">All cities</option>
          {cities.map(([k, n]) => <option key={k} value={k}>{k} ({n})</option>)}
        </select>
        <select name="gender" defaultValue={gender} aria-label="Filter by gender">
          <option value="">Everyone</option>
          {GENDERS.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
        </select>
        <input name="q" defaultValue={sp.q ?? ""} placeholder="Search name, email, phone, Instagram, work" aria-label="Search" style={{ minWidth: 280 }} />
        <button className="btn sm" type="submit">Filter</button>
        <span className="small">Showing {page.length} of {shown.length}{shown.length > 200 ? " (narrow the filter or download the CSV)" : ""}</span>
      </form>

      {page.length === 0 && <p className="small">Nobody here.</p>}
      <div className="apps">
        {page.map((r, i) => <Applicant key={r.referral_code} r={r} back={back} next={page[i + 1]?.referral_code ?? ""} />)}
      </div>
    </main>
  );
}

function Applicant({ r, back, next }: { r: Signup; back: string; next: string }) {
  const age = r.date_of_birth ? ageOn(r.date_of_birth) : null;
  const height = r.height_cm ? labelOf(HEIGHTS, String(r.height_cm)).replace(/ \(.*$/, "") : "";
  const facts: [string, string | null | undefined][] = [
    ["Community", [labelOf(COMMUNITIES, r.community), labelOf(SECTS, r.sect)].filter(Boolean).join(" · ")],
    ["Diet", labelOf(DIETS, r.diet)],
    ["Applied by", r.applied_by === "parent" ? "A parent (contact details are the parent's)" : ""],
    ["Lives in", r.city],
    ["Home", r.hometown],
    ["Education", [labelOf(EDUCATION, r.education_level), r.university].filter(Boolean).join(" · ")],
    ["Work", r.work],
    ["Timeline", labelOf(TIMELINES, r.timeline)],
    ["Interests", r.interests],
    ["Heard from", (r.heard_from ?? []).map((h) => labelOf(HEARD_FROM, h)).join(", ")],
    ["Contact", `${r.email} · ${r.whatsapp}`],
    ["Referral", `${r.referral_code}${r.referred_by ? ` · invited by ${r.referred_by}` : ""} · ${r.referral_count} ${r.referral_count === 1 ? "friend" : "friends"} applied`],
  ];
  return (
    <article className="app" id={`a-${r.referral_code}`}>
      <header>
        <div>
          <h2>{r.name}</h2>
          <p className="small" style={{ margin: 0 }}>
            {[labelOf(GENDERS, r.gender), age !== null ? `${age}` : r.age_bracket, height, r.city].filter(Boolean).join(" · ")}
            {" · "}applied {fmt(r.created_at)}
          </p>
        </div>
        <span className={`pill ${r.status}`}>{labelOf(STATUSES, r.status)}{r.reviewed_at ? ` · ${fmt(r.reviewed_at)}` : ""}</span>
      </header>
      <div className="links">
        {r.instagram ? <a className="btn ghost sm" href={`https://instagram.com/${r.instagram}`} target="_blank" rel="noopener noreferrer">Instagram @{r.instagram}</a> : <span className="small">No Instagram</span>}
        {r.linkedin && <a className="btn ghost sm" href={r.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
        <a className="btn ghost sm" href={`https://wa.me/${r.whatsapp.replace("+", "")}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a className="btn ghost sm" href={`mailto:${r.email}`}>Email</a>
      </div>
      <dl>
        {facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <form method="post" action="/api/admin/review" className="decide">
        <input type="hidden" name="code" value={r.referral_code} />
        <input type="hidden" name="back" value={back} />
        <input type="hidden" name="next" value={next} />
        <input name="note" defaultValue={r.review_note ?? ""} placeholder="Private note (optional)" aria-label={`Note about ${r.name}`} maxLength={500} />
        <button className="btn sm ok" name="status" value="approved" type="submit" disabled={r.status === "approved"}>Approve</button>
        <button className="btn sm ghost" name="status" value="waitlisted" type="submit" disabled={r.status === "waitlisted"}>Waitlist</button>
        <button className="btn sm ghost no" name="status" value="rejected" type="submit" disabled={r.status === "rejected"}>Not now</button>
        {r.status !== "pending" && <button className="btn sm ghost" name="status" value="pending" type="submit">Back to review</button>}
      </form>
    </article>
  );
}

function FunnelView({ funnel }: { funnel: Funnel | null }) {
  if (!funnel || funnel.missing) {
    return (
      <p className="notice">
        Visitor funnel is off. Run <strong>supabase/funnel.sql</strong> in Supabase › SQL Editor to see how many people visit, start the
        form and finish each step.
      </p>
    );
  }
  const top = funnel.rows[0]?.sessions || 0;
  return (
    <section className="card" style={{ margin: "18px 0" }}>
      <h2 style={{ marginTop: 0, fontSize: 22 }}>Visitor funnel, last {funnel.days} days</h2>
      <p className="small" style={{ marginTop: 0 }}>
        Unique visitors who reached each point. Anonymous: no names or answers. <a href="?days=1">1 day</a> · <a href="?days=7">7</a> ·{" "}
        <a href="?days=14">14</a> · <a href="?days=30">30</a>
      </p>
      <ul className="cities" style={{ maxWidth: 680 }}>
        {funnel.rows.map((r) => (
          <li key={r.label} style={{ gridTemplateColumns: "260px 1fr 90px" }}>
            <span>{r.label}</span>
            <span className="bar"><i style={{ width: `${top ? (r.sessions / top) * 100 : 0}%` }} /></span>
            <b>{r.sessions}{top && r.sessions ? ` · ${Math.round((r.sessions / top) * 100)}%` : ""}</b>
          </li>
        ))}
      </ul>
      <div className="kpis" style={{ marginTop: 14 }}>
        <div><span>Visitors by source</span>{funnel.sources.slice(0, 8).map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
        <div><span>Where the form stops people</span>{funnel.errors.length ? funnel.errors.slice(0, 8).map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>) : <div style={{ padding: 0, background: "none" }}>None yet</div>}</div>
      </div>
    </section>
  );
}
