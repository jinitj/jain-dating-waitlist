import type { Metadata } from "next";
import { ABROAD_CITIES, INDIA_CITIES } from "@/lib/cities";
import { social } from "@/lib/seo";
import { ContentShell, Cta, LinkGrid } from "@/components/seo/Content";

const title = "Jain Dating by City: Mumbai, Ahmedabad, Delhi, Bengaluru and more";
const description =
  "Find Jain singles in your city. jain.dating is opening city by city across India, starting with Mumbai, Ahmedabad, Delhi NCR, Bengaluru and Pune. NRI Jains welcome to apply.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/jain-dating" },
  ...social(`${title} · jain.dating`, description, "/jain-dating"),
};

export default function CitiesHub() {
  return (
    <ContentShell crumbs={[["Jain dating by city", "/jain-dating"]]}>
      <h1>Jain dating, <i>city by city</i></h1>
      <p className="lede">
        jain.dating is an invite-only dating app for Jain singles, 18 to 35. We're opening one city at a time, and the number of applicants decides
        where we arrive first.
      </p>
      <LinkGrid title="In India" items={INDIA_CITIES.map((c) => ({ href: `/jain-dating/${c.slug}`, label: `Jain dating in ${c.name}`, note: c.tagline }))} />
      <LinkGrid title="NRI Jains abroad" items={ABROAD_CITIES.map((c) => ({ href: `/jain-dating/${c.slug}`, label: `Jain singles in ${c.name}`, note: c.tagline }))} />
      <Cta />
    </ContentShell>
  );
}
