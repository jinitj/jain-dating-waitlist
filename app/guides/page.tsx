import type { Metadata } from "next";
import { GUIDES } from "@/lib/guides";
import { social } from "@/lib/seo";
import { ContentShell, Cta, LinkGrid } from "@/components/seo/Content";

const title = "Guides for Jain Singles: Dating, Family and Marriage";
const description =
  "Practical guides for Jain singles and their families: first date ideas, talking to parents, Shwetambar and Digambar relationships, Paryushan, profiles and questions to ask before marriage.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  ...social(`${title} · jain.dating`, description, "/guides"),
};

export default function GuidesIndex() {
  return (
    <ContentShell crumbs={[["Guides", "/guides"]]}>
      <h1>Guides for <i>Jain singles</i></h1>
      <p className="lede">Honest, practical writing on dating, family and marriage, for Jains and the people who love them.</p>
      <LinkGrid title="All guides" items={GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.title, note: g.description }))} />
      <Cta />
    </ContentShell>
  );
}
