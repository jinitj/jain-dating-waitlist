import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CITY_PAGES, cityBySlug } from "@/lib/cities";
import { GUIDES } from "@/lib/guides";
import { faqLd, social } from "@/lib/seo";
import { ContentShell, Cta, Faqs, LinkGrid } from "@/components/seo/Content";

export const dynamicParams = false;
export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ city: c.slug }));
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const c = cityBySlug((await params).city);
  if (!c) return {};
  const name = cap(c.name);
  const india = c.country === "India";
  const title = india ? `Jain Dating in ${name}: Meet Jain Singles` : `Jain Singles in ${name}: NRI Jain Dating`;
  const description = `${c.tagline} jain.dating is the invite-only dating app for verified Jain singles, 18 to 35. ${india ? `Join the waitlist from ${c.name}.` : `Join the waitlist to bring us to ${c.name}.`}`;
  return { title, description, alternates: { canonical: `/jain-dating/${c.slug}` }, ...social(`${title} · jain.dating`, description, `/jain-dating/${c.slug}`) };
}

function faqs(name: string, india: boolean): [string, string][] {
  return [
    [
      `Is jain.dating available in ${name}?`,
      india
        ? `jain.dating opens city by city, starting with the cities with the longest waitlists. Join from ${name} and invite friends to bring ${name} up the list.`
        : `Not yet. We're opening in India first. Join the waitlist from ${name}, choose 'Somewhere else' as your city, and every sign-up helps us decide where to go next.`,
    ],
    [`Who can join from ${name}?`, "Jains aged 18 to 35. Every member is verified and reviewed by a person before they're let in."],
    ["Is it free?", "Profiles, daily introductions, likes and conversations are complimentary at launch."],
    ["Is it a matrimony site?", "No. It's a dating app for Jains who want something meaningful. Many members are looking for marriage and can say so, but the pace is yours."],
  ];
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const c = cityBySlug((await params).city);
  if (!c) notFound();
  const name = cap(c.name);
  const india = c.country === "India";
  const f = faqs(c.name, india);
  const nearby = CITY_PAGES.filter((x) => x.slug !== c.slug && (x.country === "India") === india).slice(0, 8);
  return (
    <ContentShell
      crumbs={[["Jain dating by city", "/jain-dating"], [india ? `Jain dating in ${name}` : `Jain singles in ${name}`, `/jain-dating/${c.slug}`]]}
      ld={[faqLd(f)]}
    >
      <h1>{india ? <>Jain dating in <i>{name}</i></> : <>Jain singles in <i>{c.name}</i></>}</h1>
      <p className="lede">{c.tagline}</p>
      {c.intro.map((p) => <p key={p}>{p}</p>)}

      <h2>Jain singles across {c.name}</h2>
      <p>Our waitlist includes Jain singles from neighbourhoods such as:</p>
      <ul className="chips">{c.areas.map((a) => <li key={a}>{a}</li>)}</ul>

      <h2>Jain-friendly first dates in {c.name}</h2>
      <ul>{c.dateIdeas.map((d) => <li key={d}>{d}</li>)}</ul>
      <p>More ideas in our guide to <Link href="/guides/jain-friendly-first-date-ideas">Jain-friendly first dates</Link>.</p>

      <h2>Why jain.dating</h2>
      <ul>
        <li><strong>Exclusively Jain.</strong> Shwetambar, Digambar, Sthanakvasi, Terapanthi: one common thread.</li>
        <li><strong>Hand-reviewed and verified.</strong> Every member is checked by a person and invited to verify with a selfie.</li>
        <li><strong>Private.</strong> Invisible to your contacts. Paused whenever life insists.</li>
        <li><strong>Intentions welcome.</strong> Say plainly if you're looking for marriage.</li>
      </ul>

      <Cta city={c.name} />
      <Faqs faqs={f} />
      <LinkGrid title={india ? "Jain dating in other cities" : "Jain singles in other cities"} items={nearby.map((x) => ({ href: `/jain-dating/${x.slug}`, label: cap(x.name) }))} />
      <LinkGrid title="Guides for Jain singles" items={GUIDES.slice(0, 4).map((g) => ({ href: `/guides/${g.slug}`, label: g.title }))} />
    </ContentShell>
  );
}
