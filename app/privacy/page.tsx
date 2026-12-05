import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Waitlist privacy notice",
  description: "How jain.dating handles your waitlist details under India's DPDP Act 2023: stored in India, never sold, deleted on request.",
  alternates: { canonical: "/privacy" },
};

const OPERATOR = process.env.NEXT_PUBLIC_OPERATOR_NAME;

export default function Privacy() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <>
      <Nav home={false} />
      <main className="page">
        <h1>Waitlist privacy <i>notice</i></h1>
        <p className="small">Last updated 4 December 2026 · Version waitlist-v1</p>
        <p>
          This notice explains how jain.dating{OPERATOR ? ` (operated by ${OPERATOR})` : ""} handles the details you give us when you join
          the waitlist, under India's Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. A full privacy policy for the app
          will be published before it launches.
        </p>

        <h2>The short version</h2>
        <ul>
          <li>We use your details only to run the waitlist and send you your invitation.</li>
          <li>Your details are stored in India (Mumbai).</li>
          <li>We never sell your data and never share it with advertisers.</li>
          <li>You can ask us to see, correct or delete your details, or stop contacting you, at any time by writing to {mail}.</li>
        </ul>

        <h2>What we collect</h2>
        <ul>
          <li><strong>What you type in the form:</strong> name, email, WhatsApp number, age range, city and, if you choose, your Instagram handle.</li>
          <li><strong>Waitlist details:</strong> when you joined, your invite code, who invited you (if anyone), how many friends joined with your link, and a record of your consent with its time.</li>
          <li><strong>Basic technical logs</strong> kept by our hosting provider for security, such as IP address and browser type.</li>
        </ul>
        <p>We do not ask for your religion details, gotra, photos, date of birth, Aadhaar or bank details on the waitlist.</p>

        <h2>Why we use it</h2>
        <ul>
          <li>To keep your place on the waitlist and show you where you stand.</li>
          <li>To contact you on WhatsApp and email about your invitation and the launch.</li>
          <li>To check, using your optional Instagram handle, that sign-ups are real people.</li>
          <li>To decide which cities to open first. Only city totals are ever shown publicly, never names.</li>
        </ul>
        <p>We rely on your consent, which you give by ticking the box on the form. Nothing is pre-ticked.</p>

        <h2>Who can see it</h2>
        <ul>
          <li>The small jain.dating team, only as needed to run the waitlist.</li>
          <li><strong>Supabase</strong> (database, stored in Mumbai, India) and <strong>Vercel</strong> (website hosting), who work for us under contracts and may use the data only on our instructions.</li>
          <li>WhatsApp and our email provider, only when we send you a message.</li>
          <li>Authorities, only when the law requires it.</li>
        </ul>
        <p>The friend who invited you sees only that someone joined with their link, not who.</p>

        <h2>How long we keep it</h2>
        <p>
          Until you join the app, or until 12 months after we close the waitlist, whichever comes first. If you ask us to delete your details,
          we will do so within 7 days.
        </p>

        <h2>Your rights</h2>
        <ul>
          <li>Get a summary of the details we hold about you.</li>
          <li>Correct or update them.</li>
          <li>Have them deleted.</li>
          <li>Withdraw your consent, which is as easy as giving it. Reply STOP to any WhatsApp message or email from us, or write to {mail}.</li>
          <li>Nominate someone to act for you if you die or cannot act yourself.</li>
          <li>Raise a complaint with us at {mail}, and, if you're not satisfied, with the Data Protection Board of India at <a href="https://dpbi.gov.in">dpbi.gov.in</a>.</li>
        </ul>
        <p>We reply within 30 days at most.</p>

        <h2>Age</h2>
        <p>The waitlist is only for people aged 18 to 35. If we learn that someone under 18 has joined, we delete their details.</p>

        <h2>Security</h2>
        <p>Your details travel encrypted, are stored encrypted, and are reachable only from our server with a secret key. If a breach ever affects you, we'll tell you without delay and report it as the law requires.</p>

        <h2>Contact</h2>
        <p>Questions or requests: {mail}</p>
      </main>
      <Footer />
    </>
  );
}
