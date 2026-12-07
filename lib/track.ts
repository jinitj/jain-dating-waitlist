"use client";
// Anonymous funnel counts: which step people reach and where they drop off.
// Sends no names, contact details or answers; only an event name, a step number and the link they came from.
// Stored in the funnel_events table (supabase/funnel.sql) and shown on /admin.

const SESSION_KEY = "jd_sid";
const SOURCE_KEY = "jd_src";

function sessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "nostorage";
  }
}

// The first source seen in this tab wins, so a visitor who arrived from Instagram stays "instagram" after clicking around.
export function rememberSource(source: string | null) {
  try {
    if (source && !sessionStorage.getItem(SOURCE_KEY)) sessionStorage.setItem(SOURCE_KEY, source.slice(0, 40));
  } catch { /* private mode */ }
}

function source(): string | null {
  try { return sessionStorage.getItem(SOURCE_KEY); } catch { return null; }
}

export function track(event: string, step?: number, detail?: string) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({ s: sessionId(), e: event, step: step ?? null, src: source(), d: detail ?? null });
  try {
    if (navigator.sendBeacon?.("/api/event", new Blob([body], { type: "application/json" }))) return;
  } catch { /* fall through */ }
  fetch("/api/event", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
}
