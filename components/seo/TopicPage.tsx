import type { Metadata } from "next";
import { topicBySlug, TOPICS } from "@/lib/topics";
import { INDIA_CITIES } from "@/lib/cities";
import { GUIDES } from "@/lib/guides";
import { faqLd, social } from "@/lib/seo";
import { Blocks, ContentShell, Cta, Faqs, LinkGrid } from "./Content";

export function topicMetadata(slug: string): Metadata {
  const t = topicBySlug(slug);
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${t.slug}` },
    ...social(`${t.title} · jain.dating`, t.description, `/${t.slug}`),
  };
}

export default function TopicPage({ slug }: { slug: string }) {
  const t = topicBySlug(slug);
  const related = t.related.map((s) => TOPICS.find((x) => x.slug === s)!).filter(Boolean);
  return (
    <ContentShell crumbs={[[t.title, `/${t.slug}`]]} ld={[faqLd(t.faqs)]}>
      <h1>{t.h1[0]}<i>{t.h1[1]}</i></h1>
      <p className="lede">{t.lede}</p>
      <Blocks body={t.body} />
      <Cta />
      <LinkGrid
        title="Jain dating by city"
        items={INDIA_CITIES.map((c) => ({ href: `/jain-dating/${c.slug}`, label: c.name }))}
      />
      <Faqs faqs={t.faqs} />
      <LinkGrid
        title="Keep reading"
        items={[
          ...related.map((r) => ({ href: `/${r.slug}`, label: r.title })),
          ...GUIDES.slice(0, 3).map((g) => ({ href: `/guides/${g.slug}`, label: g.title })),
        ]}
      />
    </ContentShell>
  );
}
