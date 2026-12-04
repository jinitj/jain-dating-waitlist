import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { allSignups } from "@/lib/signups";

export const dynamic = "force-dynamic";

function cell(v: unknown): string {
  let s = v == null ? "" : String(v);
  // Stop spreadsheets running formulas typed into the form (phone numbers like +91... are safe).
  if (/^[=+\-@\t\r]/.test(s) && !/^\+\d+$/.test(s)) s = "'" + s;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const rows = await allSignups();
  const head = ["Joined", "Name", "Email", "WhatsApp", "Age", "City", "Instagram", "Referral code", "Referred by", "Friends referred", "Source", "Invited at", "Consent at"];
  const lines = [head.join(",")].concat(rows.map((r) => [
    r.created_at, r.name, r.email, r.whatsapp, r.age_bracket, r.city, r.instagram,
    r.referral_code, r.referred_by, r.referral_count, r.source, r.invited_at, r.consent_at,
  ].map(cell).join(",")));
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="jain-dating-waitlist-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
