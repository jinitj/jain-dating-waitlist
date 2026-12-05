import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import type { Block } from "@/lib/guides";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export function Blocks({ body }: { body: Block[] }) {
  return (
    <>
      {body.map((b, i) =>
        typeof b === "string" ? <p key={i}>{b}</p>
        : "h" in b ? <h2 key={i}>{b.h}</h2>
        : <ul key={i}>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>,
      )}
    </>
  );
}

export function Faqs({ faqs, title = "Questions, answered" }: { faqs: [string, string][]; title?: string }) {
  return (
    <section className="faqs">
      <h2>{title}</h2>
      {faqs.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </section>
  );
}

export function Cta({ city }: { city?: string }) {
  return (
    <aside className="cta-box">
      <h2>Some introductions are <i>worth the wait</i></h2>
      <p>
        {city
          ? `Apply from ${city}. Every application is reviewed by hand, and we open first in the cities with the most applicants.`
          : "Every application is reviewed by hand. We open city by city, starting where the most people have applied."}
      </p>
      <Link className="btn acc" href="/#join">Apply now</Link>
    </aside>
  );
}

export type LinkItem = { href: string; label: string; note?: string };

export function LinkGrid({ title, items }: { title: string; items: LinkItem[] }) {
  return (
    <section className="linkgrid-wrap">
      <h2>{title}</h2>
      <ul className="linkgrid">
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href}><b>{it.label}</b>{it.note && <span>{it.note}</span>}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Shared frame for content pages: nav, visible breadcrumbs (+ schema), body, footer. */
export function ContentShell({ crumbs, children, ld = [] }: { crumbs: [string, string][]; children: React.ReactNode; ld?: object[] }) {
  return (
    <>
      <Nav home={false} />
      <main className="page content">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            {crumbs.map(([name, href], i) => (
              <li key={href}>{i === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}</li>
            ))}
          </ol>
        </nav>
        {children}
      </main>
      <Footer />
      <JsonLd data={[breadcrumbLd(crumbs), ...ld]} />
    </>
  );
}
