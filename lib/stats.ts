import { db } from "./db";

export type CityCount = { city: string; waiting: number };
export type Stats = { total: number; cities: CityCount[]; showCounts: boolean };

export async function getStats(): Promise<Stats | null> {
  try {
    const { data, error } = await db().rpc("waitlist_city_counts");
    if (error) throw error;
    const cities = (data as { city: string; waiting: number | string }[]).map((r) => ({
      city: r.city,
      waiting: Number(r.waiting),
    }));
    const total = cities.reduce((s, c) => s + c.waiting, 0);
    const min = Number(process.env.PUBLIC_COUNT_MIN ?? 25);
    return { total, cities, showCounts: total >= min };
  } catch (e) {
    console.error("getStats failed", e);
    return null;
  }
}

export type Status = {
  place: number; total: number; referrals: number; first_name: string; city: string; invited: boolean;
  status: "pending" | "approved" | "waitlisted" | "rejected";
};

export async function getStatus(code: string): Promise<Status | null> {
  if (!/^[A-Za-z0-9]{6}$/.test(code)) return null;
  const { data, error } = await db().rpc("waitlist_status", { p_code: code });
  if (error) throw error;
  const row = (data as Status[] | null)?.[0];
  if (!row) return null;
  return { ...row, place: Number(row.place), total: Number(row.total), referrals: Number(row.referrals) };
}
