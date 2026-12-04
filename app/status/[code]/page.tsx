import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ShareBox from "@/components/ShareBox";
import { getStatus } from "@/lib/stats";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Your place on the list · jain.dating", robots: { index: false } };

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
            <p>Check that you copied the whole link. If you haven't joined yet, you can request an invitation in thirty seconds.</p>
            <Link className="btn acc" href="/#join">Request an invitation</Link>
          </>
        ) : s.invited ? (
          <>
            <h1>Your invitation is <i>ready</i>, {s.first_name}.</h1>
            <p>Look for our message on WhatsApp or email. Welcome to jain.dating.</p>
          </>
        ) : (
          <>
            <p className="small" style={{ fontWeight: 600, margin: 0 }}>{s.first_name}, your place on the list</p>
            <div className="place">#{s.place.toLocaleString("en-IN")}</div>
            <p>
              out of {s.total.toLocaleString("en-IN")} waiting.{" "}
              {s.referrals > 0
                ? `${s.referrals} ${s.referrals === 1 ? "friend has" : "friends have"} joined with your link. Thank you.`
                : "No friends have joined with your link yet."}
            </p>
            <h2>Move up the <i>list</i></h2>
            <p>Each friend who joins with your link moves you ahead of everyone who hasn't shared theirs.</p>
            <ShareBox code={code.toUpperCase()} />
            <p className="small" style={{ marginTop: 24 }}>Keep this page's link to check your place later.</p>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
