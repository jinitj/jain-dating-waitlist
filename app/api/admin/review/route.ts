import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { setReview, type ReviewStatus } from "@/lib/signups";

export const dynamic = "force-dynamic";

const STATUSES: ReviewStatus[] = ["pending", "approved", "waitlisted", "rejected"];

// Records a review decision from the /admin page, then goes back to the same view, at the next applicant.
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  // Only accept posts from our own pages.
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return NextResponse.json({ error: "Bad origin" }, { status: 403 });

  const form = await req.formData();
  const code = String(form.get("code") ?? "").toUpperCase();
  const status = String(form.get("status") ?? "") as ReviewStatus;
  const note = String(form.get("note") ?? "").slice(0, 500);
  const back = String(form.get("back") ?? "");
  const next = String(form.get("next") ?? "").toUpperCase();

  const url = new URL("/admin", req.url);
  if (back.startsWith("?")) url.search = back;
  url.searchParams.delete("saved");
  url.searchParams.delete("failed");

  if (!/^[A-Z0-9]{6}$/.test(code) || !STATUSES.includes(status)) {
    url.searchParams.set("failed", "1");
    return NextResponse.redirect(url, 303);
  }
  try {
    const ok = await setReview(code, status, note);
    url.searchParams.set(ok ? "saved" : "failed", `${code}-${status}`);
  } catch (e) {
    console.error("review failed", e);
    url.searchParams.set("failed", code);
  }
  if (/^[A-Z0-9]{6}$/.test(next)) url.hash = `a-${next}`;
  return NextResponse.redirect(url, 303);
}
