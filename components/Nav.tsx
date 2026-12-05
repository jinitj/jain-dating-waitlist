import Link from "next/link";
import { OFFICIAL_DOMAIN } from "@/lib/site";

export default function Nav({ home = true }: { home?: boolean }) {
  const p = home ? "" : "/";
  return (
    <>
    <p className="topnote">Applications are reviewed by hand. We'll only ever contact you from <b>@{OFFICIAL_DOMAIN}</b>.</p>
    <nav aria-label="Main">
      <div className="wrap">
        <Link className="logo" href="/">jain<span>.</span>dating</Link>
        {home && (
          <ul>
            <li><a href="#profiles">Profiles</a></li>
            <li><a href="#how">How it works</a></li>
            <li><a href="#safety">Safety</a></li>
            <li><a href="#parents">For parents</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        )}
        {!home && (
          <ul>
            <li><Link href="/jain-dating-app">The app</Link></li>
            <li><Link href="/jain-dating">Cities</Link></li>
            <li><Link href="/guides">Guides</Link></li>
          </ul>
        )}
        <a className="btn sm" href={`${p}#join`}>Apply</a>
      </div>
    </nav>
    </>
  );
}
