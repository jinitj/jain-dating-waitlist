import { db } from "./db";

// Step names match the four steps of the application form (components/JoinForm.tsx).
const STEP_NAMES = ["The basics", "Jain background", "Verify (Instagram)", "Contact details"];

export type FunnelRow = { label: string; sessions: number };
export type Funnel = { days: number; rows: FunnelRow[]; sources: [string, number][]; errors: [string, number][]; missing: boolean };

type Ev = { session: string; event: string; step: number | null; source: string | null; detail: string | null };

// Unique visitors (per browser tab) who reached each point of the funnel in the last `days` days.
export async function getFunnel(days = 14): Promise<Funnel> {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const evs: Ev[] = [];
  for (let from = 0; from < 50000; from += 1000) {
    const { data, error } = await db().from("funnel_events").select("session,event,step,source,detail")
      .gte("created_at", since).order("id", { ascending: true }).range(from, from + 999);
    if (error) return { days, rows: [], sources: [], errors: [], missing: true };
    evs.push(...(data as Ev[]));
    if (!data || data.length < 1000) break;
  }

  const reached = (pred: (e: Ev) => boolean) => new Set(evs.filter(pred).map((e) => e.session)).size;
  const rows: FunnelRow[] = [
    { label: "Visited the site", sessions: reached((e) => e.event === "view") },
    { label: "Clicked an Apply button", sessions: reached((e) => e.event === "cta") },
    { label: "Started the form", sessions: reached((e) => e.event === "form_start") },
    ...STEP_NAMES.slice(0, -1).map((name, i) => ({
      label: `Finished step ${i + 1}: ${name}`,
      sessions: reached((e) => e.event === "step_done" && e.step === i),
    })),
    { label: "Pressed Submit", sessions: reached((e) => e.event === "submit") },
    { label: "Application saved", sessions: reached((e) => e.event === "submit_ok") },
    { label: "Shared their invite link", sessions: reached((e) => e.event === "share") },
  ];

  const firstSource = new Map<string, string>();
  evs.forEach((e) => { if (!firstSource.has(e.session)) firstSource.set(e.session, e.source || "direct"); });
  const tally = (vals: string[]) => {
    const m = new Map<string, number>();
    vals.forEach((v) => m.set(v, (m.get(v) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };
  const sources = tally([...firstSource.values()]);
  const errors = tally(evs.filter((e) => e.event === "step_error" || e.event === "submit_error")
    .map((e) => `${e.event === "submit_error" ? "submit" : `step ${(e.step ?? 0) + 1}`}: ${e.detail ?? "?"}`));
  return { days, rows, sources, errors, missing: false };
}
