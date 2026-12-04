export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://jain.dating").replace(/\/$/, "");
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@jain.dating";
export const CONSENT_VERSION = "waitlist-v1-2026-12";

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

export function shareText(code: string) {
  return `I just joined the waitlist for jain.dating, an invite-only dating app for Jains. Join with my link and we both move up: ${referralLink(code)}`;
}
