import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// Called once a day by Vercel (see vercel.json) so the free Supabase project never pauses for inactivity.
export async function GET() {
  const { error } = await db().from("waitlist").select("id", { count: "exact", head: true });
  return NextResponse.json({ ok: !error }, { status: error ? 500 : 200 });
}
