import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getStatus } from "@/lib/stats";
import { CONSENT_VERSION } from "@/lib/site";
import { validateJoin } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // Simple bot checks: a hidden field people never fill, and a form filled implausibly fast.
  const startedAt = Number(body.t);
  if (body.website || (Number.isFinite(startedAt) && Date.now() - startedAt < 2500)) {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }

  const v = validateJoin(body);
  if (!v.ok) return NextResponse.json({ error: v.error, field: v.field }, { status: 422 });
  const x = v.value;

  try {
    const { data, error } = await db().rpc("join_waitlist", {
      p_name: x.name, p_email: x.email, p_whatsapp: x.whatsapp, p_age_bracket: x.age_bracket,
      p_city: x.city, p_instagram: x.instagram, p_ref: x.ref,
      p_consent_version: CONSENT_VERSION, p_source: x.source,
    });
    if (error) throw error;
    const result = data as { status: string; code?: string };
    if (result.status === "exists") {
      return NextResponse.json(
        { error: "This email or WhatsApp number is already on the list. We'll be in touch.", field: "email" },
        { status: 409 },
      );
    }
    const status = await getStatus(result.code!);
    return NextResponse.json({ code: result.code, status });
  } catch (e) {
    console.error("join failed", e);
    return NextResponse.json({ error: "Something went wrong on our side. Please try again in a minute." }, { status: 500 });
  }
}
