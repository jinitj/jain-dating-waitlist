import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, guideBySlug } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { faqLd, social } from "@/lib/seo";
import { Blocks, ContentShell, Cta, Faqs, LinkGrid } from "@/components/seo/Content";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    ...social(g.title, g.description, `/guides/${g.slug}`, { type: "article", publishedTime: g.published, modifiedTime: g.updated }),
  };
}

const fmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    datePublished: g.published,
    dateModified: g.updated,
    inLanguage: "en-IN",
    mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
    image: `${SITE_URL}/opengraph-image`,
    author: { "@type": "Organization", name: "jain.dating", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  return (
    <ContentShell crumbs={[["Guides", "/guides"], [g.title, `/guides/${g.slug}`]]} ld={[article, ...(g.faqs ? [faqLd(g.faqs)] : [])]}>
      <article>
        <h1>{g.title}</h1>
        <p className="small">By the jain.dating team · Updated <time dateTime={g.updated}>{fmt(g.updated)}</time> · {g.readMinutes} min read</p>
        <p className="lede">{g.description}</p>
        <Blocks body={g.body} />
      </article>
      <Cta />
      {g.faqs && <Faqs faqs={g.faqs} />}
      <LinkGrid title="More guides" items={others.slice(0, 4).map((x) => ({ href: `/guides/${x.slug}`, label: x.title }))} />
      <p className="small">Looking for Jain singles near you? See <Link href="/jain-dating">Jain dating by city</Link>.</p>
    </ContentShell>
  );
}
