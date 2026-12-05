import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getStatus } from "@/lib/stats";
import { CONSENT_VERSION } from "@/lib/site";
import { validateApplication } from "@/lib/validate";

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
  if (body.website || (Number.isFinite(startedAt) && Date.now() - startedAt < 8000)) {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }

  const v = validateApplication(body);
  if (!v.ok) return NextResponse.json({ error: v.error, field: v.field }, { status: 422 });
  const x = v.value;

  try {
    const { data, error } = await db().rpc("submit_application", {
      p: { ...x, consent_version: CONSENT_VERSION },
    });
    if (error) throw error;
    const result = data as { status: string; code?: string };
    if (result.status === "exists") {
      return NextResponse.json(
        { error: "We already have an application with this email or WhatsApp number. We'll be in touch.", field: "email" },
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
