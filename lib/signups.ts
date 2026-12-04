import { db } from "./db";

export type Signup = {
  created_at: string; name: string; email: string; whatsapp: string; age_bracket: string; city: string;
  instagram: string | null; referral_code: string; referred_by: string | null; referral_count: number;
  source: string | null; invited_at: string | null; consent_at: string;
};

const COLS = "created_at,name,email,whatsapp,age_bracket,city,instagram,referral_code,referred_by,referral_count,source,invited_at,consent_at";

export async function allSignups(): Promise<Signup[]> {
  const out: Signup[] = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await db().from("waitlist").select(COLS)
      .order("created_at", { ascending: false }).range(from, from + page - 1);
    if (error) throw error;
    out.push(...(data as Signup[]));
    if (!data || data.length < page) break;
  }
  return out;
}
