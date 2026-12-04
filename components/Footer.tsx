import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2026 jain.dating · Invite-only</span>
        <span>
          <Link href="/privacy">Privacy notice</Link> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </span>
      </div>
    </footer>
  );
}
