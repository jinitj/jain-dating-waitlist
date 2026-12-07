import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Tracker from "@/components/Tracker";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, JsonLd, KEYWORDS, SITE_NAME, appLd, organizationLd, websiteLd } from "@/lib/seo";

// Self-hosted by Next at build time: no render-blocking request to Google Fonts, no layout shift.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-serif" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-sans" });

const verification: Metadata["verification"] = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
    : undefined,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s · jain.dating" },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: KEYWORDS,
  category: "dating",
  alternates: { canonical: "/" },
  openGraph: {
    title: DEFAULT_TITLE,
    description: "An invite-only dating app for Jain singles, 18 to 35. Request your invitation.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: "An invite-only dating app for Jain singles, 18 to 35." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#f2a31b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <Tracker />
        <Analytics />
        <JsonLd data={[organizationLd, websiteLd, appLd]} />
      </body>
    </html>
  );
}
