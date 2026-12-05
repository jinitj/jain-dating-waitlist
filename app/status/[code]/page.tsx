import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ShareBox from "@/components/ShareBox";
import { getStatus } from "@/lib/stats";
import { OFFICIAL_DOMAIN } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Your application · jain.dating", robots: { index: false } };

export default async function StatusPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const s = await getStatus(code).catch(() => null);
  return (
    <>
      <Nav home={false} />
      <main className="page">
        {!s ? (
          <>
            <h1>We couldn't find that <i>link</i></h1>
            <p>Check that you copied the whole link. If you haven't applied yet, it takes about three minutes.</p>
            <Link className="btn acc" href="/#join">Apply to jain.dating</Link>
          </>
        ) : s.invited || s.status === "approved" ? (
          <>
            <h1>You're <i>in</i>, {s.first_name}.</h1>
            <p>We've read your application and we'd love to have you. Look for our message on WhatsApp or email with your invitation and first introductions.</p>
            <p className="notice">We'll only ever contact you from an <b>@{OFFICIAL_DOMAIN}</b> email address or our verified WhatsApp.</p>
          </>
        ) : s.status === "rejected" ? (
          <>
            <h1>Thank you for <i>applying</i>, {s.first_name}.</h1>
            <p>We've read your application. We aren't able to offer you a place right now, as we're keeping the first members to a small group in each city. We'll write if that changes.</p>
          </>
        ) : (
          <>
            <p className="small" style={{ fontWeight: 600, margin: 0 }}>
              {s.first_name}, {s.status === "waitlisted" ? "you're on the waitlist. Your place in line" : "your application is in review. Your place in line"}
            </p>
            <div className="place">#{s.place.toLocaleString("en-IN")}</div>
            <p>
              out of {s.total.toLocaleString("en-IN")} waiting.{" "}
              {s.status === "waitlisted"
                ? "We've read your application and saved you a place. We'll invite you as we open more spots in your city. "
                : "Every application is read by a person, in the order of the list. "}
              {s.referrals > 0
                ? `${s.referrals} ${s.referrals === 1 ? "friend has" : "friends have"} applied with your link. Thank you.`
                : "No friends have applied with your link yet."}
            </p>
            <h2>Move up the <i>list</i></h2>
            <p>Each friend who applies with your link moves you ahead of everyone who hasn't shared theirs.</p>
            <ShareBox code={code.toUpperCase()} />
            <p className="small" style={{ marginTop: 24 }}>Keep this page's link to check your place later.</p>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
