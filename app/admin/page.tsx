import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin";
import { allSignups } from "@/lib/signups";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Waitlist admin · jain.dating", robots: { index: false, follow: false } };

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
  const withIg = rows.filter((r) => r.instagram).length;
  const cities = tally(rows.map((r) => r.city));
  const ages = tally(rows.map((r) => r.age_bracket));
  const sources = tally(rows.map((r) => r.source ?? "direct"));

  const city = sp.city ?? "";
  const q = (sp.q ?? "").toLowerCase().trim();
  const shown = rows.filter((r) =>
    (!city || r.city === city) &&
    (!q || [r.name, r.email, r.whatsapp, r.instagram ?? "", r.referral_code].some((x) => x.toLowerCase().includes(q))));

  return (
    <main className="admin">
      <div className="toolbar" style={{ justifyContent: "space-between" }}>
        <h1 style={{ margin: 0 }}>jain<span style={{ color: "var(--acc)" }}>.</span>dating waitlist</h1>
        <div className="toolbar" style={{ margin: 0 }}>
          <a className="btn acc sm" href="/api/admin/export">Download all as CSV</a>
          <form method="post" action="/api/admin/logout"><button className="btn ghost sm" type="submit">Sign out</button></form>
        </div>
      </div>

      <div className="kpis">
        <div><b>{rows.length.toLocaleString("en-IN")}</b><span>Total sign-ups</span></div>
        <div><b>{today}</b><span>Last 24 hours</span></div>
        <div><b>{week}</b><span>Last 7 days</span></div>
        <div><b>{rows.length ? Math.round((referred / rows.length) * 100) : 0}%</b><span>Came from a friend's link</span></div>
        <div><b>{rows.length ? Math.round((withIg / rows.length) * 100) : 0}%</b><span>Gave Instagram</span></div>
      </div>

      <div className="kpis">
        <div><span>By city</span>{cities.slice(0, 8).map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
        <div><span>By age</span>{ages.map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
        <div><span>By source</span>{sources.slice(0, 8).map(([k, n]) => <div key={k} style={{ padding: 0, background: "none", minWidth: 0 }}>{k}: <strong>{n}</strong></div>)}</div>
      </div>

      <form className="toolbar" method="get">
        <select name="city" defaultValue={city} aria-label="Filter by city">
          <option value="">All cities</option>
          {cities.map(([k, n]) => <option key={k} value={k}>{k} ({n})</option>)}
        </select>
        <input name="q" defaultValue={sp.q ?? ""} placeholder="Search name, email, phone, Instagram" aria-label="Search" style={{ minWidth: 280 }} />
        <button className="btn sm" type="submit">Filter</button>
        <span className="small">Showing {Math.min(shown.length, 500)} of {shown.length}{shown.length > 500 ? " (download the CSV for all)" : ""}</span>
      </form>

      <div className="tablewrap">
        <table>
          <thead><tr><th>Joined (IST)</th><th>Name</th><th>Email</th><th>WhatsApp</th><th>Age</th><th>City</th><th>Instagram</th><th>Friends</th><th>Code</th><th>Invited by</th><th>Invited</th></tr></thead>
          <tbody>
            {shown.slice(0, 500).map((r) => (
              <tr key={r.referral_code}>
                <td>{fmt(r.created_at)}</td>
                <td>{r.name}</td>
                <td><a href={`mailto:${r.email}`}>{r.email}</a></td>
                <td><a href={`https://wa.me/${r.whatsapp.replace("+", "")}`} target="_blank" rel="noopener">{r.whatsapp}</a></td>
                <td>{r.age_bracket}</td>
                <td>{r.city}</td>
                <td>{r.instagram ? <a href={`https://instagram.com/${r.instagram}`} target="_blank" rel="noopener">@{r.instagram}</a> : ""}</td>
                <td>{r.referral_count}</td>
                <td>{r.referral_code}</td>
                <td>{r.referred_by ?? ""}</td>
                <td>{r.invited_at ? fmt(r.invited_at) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small" style={{ marginTop: 14 }}>
        To mark someone as invited (which takes them out of the queue), open Supabase › Table Editor › waitlist and set their invited_at.
      </p>
    </main>
  );
}
