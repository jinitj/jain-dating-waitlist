import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { allSignups, type Signup } from "@/lib/signups";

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
  const cols: [string, (r: Signup) => unknown][] = [
    ["Applied", (r) => r.created_at], ["Status", (r) => r.status], ["Reviewed at", (r) => r.reviewed_at], ["Review note", (r) => r.review_note],
    ["Applied by", (r) => r.applied_by ?? "self"], ["Name", (r) => r.name], ["Gender", (r) => r.gender], ["Date of birth", (r) => r.date_of_birth], ["Age", (r) => r.age_bracket],
    ["Height (cm)", (r) => r.height_cm], ["Community", (r) => r.community], ["Sect", (r) => r.sect], ["Diet", (r) => r.diet],
    ["City", (r) => r.city], ["Hometown", (r) => r.hometown], ["Education", (r) => r.education_level], ["University", (r) => r.university],
    ["Work", (r) => r.work], ["Timeline", (r) => r.timeline], ["Interests", (r) => r.interests],
    ["Email", (r) => r.email], ["WhatsApp", (r) => r.whatsapp], ["Instagram", (r) => r.instagram], ["LinkedIn", (r) => r.linkedin],
    ["Heard from", (r) => (r.heard_from ?? []).join("; ")], ["Referral code", (r) => r.referral_code], ["Referred by", (r) => r.referred_by],
    ["Friends referred", (r) => r.referral_count], ["Source", (r) => r.source], ["Invited at", (r) => r.invited_at], ["Consent at", (r) => r.consent_at],
  ];
  const lines = [cols.map(([h]) => h).join(",")].concat(rows.map((r) => cols.map(([, f]) => cell(f(r))).join(",")));
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="jain-dating-applications-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
