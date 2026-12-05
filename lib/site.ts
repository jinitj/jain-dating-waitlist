export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://jain.dating").replace(/\/$/, "");
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@jain.dating";
export const CONSENT_VERSION = "application-v1-2026-12";
// We only ever write from this domain. Shown on the page so people can spot impostors.
export const OFFICIAL_DOMAIN = "jain.dating";

export const CITIES = [
  "Mumbai", "Ahmedabad", "Delhi NCR", "Bengaluru", "Pune", "Surat", "Kolkata",
  "Chennai", "Hyderabad", "Jaipur", "Indore", "Rajkot", "Vadodara", "Nagpur",
];

export const AGE_BRACKETS = [
  { value: "18-21", label: "18 to 21" },
  { value: "22-25", label: "22 to 25" },
  { value: "26-29", label: "26 to 29" },
  { value: "30-35", label: "30 to 35" },
];

export function referralLink(code: string) {
  return `${SITE_URL}/?ref=${code}`;
}

type Opt = { value: string; label: string };

export const GENDERS: Opt[] = [{ value: "man", label: "Man" }, { value: "woman", label: "Woman" }];
export const COMMUNITIES: Opt[] = [
  { value: "marwari", label: "Marwari Jain" },
  { value: "gujarati", label: "Gujarati Jain" },
  { value: "other", label: "Other (Jain)" },
];
export const SECTS: Opt[] = [
  { value: "shwetambar", label: "Shwetambar" },
  { value: "digambar", label: "Digambar" },
  { value: "not_sure", label: "I'm not sure" },
];
export const DIETS: Opt[] = [
  { value: "strict_jain", label: "Strict Jain" },
  { value: "vegetarian", label: "Vegetarian (non-Jain)" },
  { value: "vegetarian_eggs", label: "Vegetarian, eggs in baking" },
  { value: "flexible", label: "Flexible" },
];
export const EDUCATION: Opt[] = [
  { value: "bachelors", label: "Bachelor's" },
  { value: "masters", label: "Master's" },
  { value: "doctorate", label: "Doctorate" },
  { value: "diploma", label: "Diploma" },
  { value: "other", label: "Other" },
];
export const TIMELINES: Opt[] = [
  { value: "within_1", label: "Within a year" },
  { value: "1_2", label: "In 1 to 2 years" },
  { value: "after_2", label: "After 2 years" },
  { value: "not_fixed", label: "Not fixed, but serious" },
];
export const HEARD_FROM: Opt[] = [
  { value: "instagram", label: "Instagram" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "friend", label: "A friend or family" },
  { value: "member", label: "A member's invite link" },
  { value: "search", label: "Google search" },
  { value: "other", label: "Somewhere else" },
];
export const STATUSES: Opt[] = [
  { value: "pending", label: "To review" },
  { value: "approved", label: "Approved" },
  { value: "waitlisted", label: "Waitlisted" },
  { value: "rejected", label: "Not now" },
];

// Heights offered in the form, 4'6" to 6'8", stored in centimetres.
export const HEIGHTS: Opt[] = Array.from({ length: 27 }, (_, i) => {
  const inches = 54 + i;
  return { value: String(Math.round(inches * 2.54)), label: `${Math.floor(inches / 12)}′${inches % 12}″ (${Math.round(inches * 2.54)} cm)` };
});

export const labelOf = (opts: Opt[], v: string | null | undefined) => opts.find((o) => o.value === v)?.label ?? v ?? "";

export function shareText(code: string) {
  return `I just applied to jain.dating, a hand-vetted, invite-only community for Jains. Apply with my link and we both move up: ${referralLink(code)}`;
}
