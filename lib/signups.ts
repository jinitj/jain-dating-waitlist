import { db } from "./db";

export type ReviewStatus = "pending" | "approved" | "waitlisted" | "rejected";

export type Signup = {
  created_at: string; name: string; first_name: string | null; last_name: string | null;
  email: string; whatsapp: string; age_bracket: string; city: string; instagram: string | null;
  gender: string | null; date_of_birth: string | null; height_cm: number | null;
  community: string | null; sect: string | null; diet: string | null; hometown: string | null;
  education_level: string | null; university: string | null; work: string | null;
  timeline: string | null; interests: string | null; linkedin: string | null; heard_from: string[] | null;
  status: ReviewStatus; reviewed_at: string | null; review_note: string | null;
  referral_code: string; referred_by: string | null; referral_count: number;
  source: string | null; invited_at: string | null; consent_at: string;
};

const COLS = [
  "created_at", "name", "first_name", "last_name", "email", "whatsapp", "age_bracket", "city", "instagram",
  "gender", "date_of_birth", "height_cm", "community", "sect", "diet", "hometown",
  "education_level", "university", "work", "timeline", "interests", "linkedin", "heard_from",
  "status", "reviewed_at", "review_note",
  "referral_code", "referred_by", "referral_count", "source", "invited_at", "consent_at",
].join(",");

export async function allSignups(): Promise<Signup[]> {
  const out: Signup[] = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await db().from("waitlist").select(COLS)
      .order("created_at", { ascending: false }).range(from, from + page - 1);
    if (error) throw error;
    out.push(...(data as unknown as Signup[]));
    if (!data || data.length < page) break;
  }
  return out;
}

export async function setReview(code: string, status: ReviewStatus, note: string): Promise<boolean> {
  const { data, error } = await db().rpc("review_application", { p_code: code, p_status: status, p_note: note });
  if (error) throw error;
  return data === true;
}
