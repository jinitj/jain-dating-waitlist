import type { Stats } from "@/lib/stats";
import { CITIES } from "@/lib/site";

export default function CityCounts({ stats }: { stats: Stats | null }) {
  if (!stats || !stats.showCounts) {
    return (
      <p className="small" style={{ marginTop: 22 }}>
        <b style={{ color: "var(--ink)" }}>The first invitations go to the cities with the longest lists.</b> Join early, and bring your city with you.
      </p>
    );
  }
  const known = stats.cities.filter((c) => CITIES.includes(c.city));
  const other = stats.cities.filter((c) => !CITIES.includes(c.city)).reduce((s, c) => s + c.waiting, 0);
  const rows = known.slice(0, 6);
  const rest = known.slice(6).reduce((s, c) => s + c.waiting, 0) + other;
  if (rest > 0) rows.push({ city: "Elsewhere", waiting: rest });
  const max = Math.max(...rows.map((r) => r.waiting), 1);
  return (
    <>
      <p className="small" style={{ marginTop: 22, marginBottom: 0 }}>
        <b style={{ color: "var(--ink)" }}>{stats.total.toLocaleString("en-IN")} waiting so far.</b> The first invitations go to the cities with the longest lists.
      </p>
      <ul className="cities" aria-label="People waiting by city">
        {rows.map((r) => (
          <li key={r.city}>
            <span>{r.city}</span>
            <span className="bar" aria-hidden="true"><i style={{ width: `${Math.max(4, (r.waiting / max) * 100)}%` }} /></span>
            <b>{r.waiting.toLocaleString("en-IN")}</b>
          </li>
        ))}
      </ul>
    </>
  );
}
