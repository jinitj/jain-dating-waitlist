import { SITE_URL, CONTACT_EMAIL } from "./site";

export const SITE_NAME = "jain.dating";
export const DEFAULT_TITLE = "jain.dating · The invite-only Jain dating app";
export const DEFAULT_DESCRIPTION =
  "jain.dating is an invite-only dating app for Jain singles, 18 to 35. Verified, hand-reviewed members, Jain values built in, and a gentler alternative to matrimony biodata. Join the waitlist.";

export const KEYWORDS = [
  "Jain dating", "Jain dating app", "Jain singles", "Jain matchmaking", "Jain matrimony",
  "Jain marriage", "Jain life partner", "Jain dating site", "Jain community dating",
  "Shwetambar Jain", "Digambar Jain", "Jain bride", "Jain groom", "NRI Jain", "invite-only dating app India",
];

export const url = (path = "/") => `${SITE_URL}${path === "/" ? "" : path}`;

/** Renders a schema.org JSON-LD block. `<` is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: CONTACT_EMAIL,
  description: DEFAULT_DESCRIPTION,
  areaServed: "IN",
  knowsAbout: ["Jain dating", "Jain matchmaking", "Jain matrimony", "Jainism"],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["Jain Dating", "jain dating app"],
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const appLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: "LifestyleApplication",
  applicationSubCategory: "Dating",
  operatingSystem: "iOS, Android",
  description: DEFAULT_DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function breadcrumbLd(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: url(path),
    })),
  };
}

export function faqLd(faqs: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/** Per-page Open Graph and Twitter tags. The image is the site-wide card from app/opengraph-image.tsx. */
export function social(title: string, description: string, path: string, extra: Record<string, unknown> = {}) {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "jain.dating · The invite-only Jain dating app" }];
  return {
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", title, description, url: path, images, ...extra },
    twitter: { card: "summary_large_image" as const, title, description, images: ["/opengraph-image"] },
  };
}
