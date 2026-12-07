import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const EVENTS = new Set(["view", "cta", "form_start", "step_done", "step_error", "submit", "submit_ok", "submit_error", "share"]);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[^\w.:@-]/g, "").slice(0, max) || null : null);

// Records one anonymous funnel event. Never fails loudly: analytics must not break the page.
export async function POST(req: Request) {
  try {
    const b = (await req.json()) as Record<string, unknown>;
    const event = clean(b.e, 40);
    const session = clean(b.s, 40);
    if (!event || !EVENTS.has(event) || !session) return new NextResponse(null, { status: 204 });
    const step = Number.isInteger(b.step) && (b.step as number) >= 0 && (b.step as number) < 20 ? (b.step as number) : null;
    const { error } = await db().from("funnel_events").insert({
      session, event, step, source: clean(b.src, 40), detail: clean(b.d, 60),
    });
    if (error) console.error("event insert failed", error.message);
  } catch (e) {
    console.error("event failed", e);
  }
  return new NextResponse(null, { status: 204 });
}
