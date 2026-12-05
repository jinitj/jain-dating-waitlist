import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { INDIA_CITIES } from "@/lib/cities";
import { GUIDES } from "@/lib/guides";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footlinks">
        <div>
          <h2>jain.dating</h2>
          <ul>
            <li><Link href="/jain-dating-app">Jain dating app</Link></li>
            <li><Link href="/jain-matrimony">Jain matrimony, without the biodata</Link></li>
            <li><Link href="/jain-matchmaking">Jain matchmaking</Link></li>
            <li><Link href="/jain-singles">Meet Jain singles</Link></li>
          </ul>
        </div>
        <div>
          <h2>Jain dating by city</h2>
          <ul className="cols">
            {INDIA_CITIES.map((c) => <li key={c.slug}><Link href={`/jain-dating/${c.slug}`}>{c.name}</Link></li>)}
            <li><Link href="/jain-dating">NRI Jains abroad</Link></li>
          </ul>
        </div>
        <div>
          <h2>Guides</h2>
          <ul>
            {GUIDES.slice(0, 5).map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link></li>)}
            <li><Link href="/guides">All guides</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <span>© 2026 jain.dating · The invite-only Jain dating app</span>
        <span>
          <Link href="/privacy">Privacy notice</Link> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </span>
      </div>
    </footer>
  );
}
