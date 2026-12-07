import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice for applicants",
  description: "How jain.dating handles your application details under India's DPDP Act 2023: stored in India, never sold, deleted on request.",
  alternates: { canonical: "/privacy" },
};

const OPERATOR = process.env.NEXT_PUBLIC_OPERATOR_NAME;

export default function Privacy() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <>
      <Nav home={false} />
      <main className="page">
        <h1>Applicant privacy <i>notice</i></h1>
        <p className="small">Last updated 5 December 2026 · Version application-v1</p>
        <p>
          This notice explains how jain.dating{OPERATOR ? ` (operated by ${OPERATOR})` : ""} handles the details you give us when you apply
          to join, under India's Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. A full privacy policy for the app
          will be published before it launches.
        </p>

        <h2>The short version</h2>
        <ul>
          <li>We use your details only to review your application, run the waitlist, and suggest introductions if you are accepted.</li>
          <li>A person on our team reads your application. No other member sees it.</li>
          <li>Your details are stored in India (Mumbai).</li>
          <li>We never sell your data and never share it with advertisers.</li>
          <li>You can ask us to see, correct or delete your details, or stop contacting you, at any time by writing to {mail}.</li>
        </ul>

        <h2>What we collect</h2>
        <ul>
          <li><strong>What you type in the form:</strong> name, gender, date of birth, Jain community and sect, diet, current city, your
            marriage timeline, Instagram handle, email and WhatsApp number; and, only if you choose to add them, height, hometown, education,
            a line about your work, interests, LinkedIn profile and how you heard about us.</li>
          <li><strong>If a parent applies for you:</strong> the details they give about you, plus their own email and WhatsApp number, which
            we use to reach them. Before you are matched with anyone, we contact you to confirm you want to join. If you don't, we delete the
            application.</li>
          <li><strong>Review details:</strong> whether your application is under review, approved, waitlisted or declined, when we decided, and a short private note from the reviewer.</li>
          <li><strong>Waitlist details:</strong> when you applied, your invite code, who invited you (if anyone), how many friends joined with your link, and a record of your consent with its time.</li>
          <li><strong>Basic technical logs</strong> kept by our hosting provider for security, such as IP address and browser type.</li>
          <li><strong>Anonymous visit counts:</strong> which pages are visited, which link brought a visitor, and how far through the form
            people get, tied only to a random number that lasts until you close the tab. No cookies, and nothing that names you. We use this
            to make the site clearer.</li>
        </ul>
        <p>We do not ask for your gotra, photos, Aadhaar or bank details when you apply. Your Jain community, sect and diet are things you choose to share so that we can suggest compatible introductions.</p>

        <h2>Why we use it</h2>
        <ul>
          <li>To review your application by hand and decide whether we can offer you a place.</li>
          <li>To keep your place on the waitlist and show you where you stand.</li>
          <li>To contact you on WhatsApp and email about your application, your invitation and the launch.</li>
          <li>To check, by looking at your Instagram (and LinkedIn, if you add it), that applicants are real people.</li>
          <li>If you are accepted, to suggest introductions to members whose background, values and plans fit yours.</li>
          <li>To decide which cities to open first. Only city totals are ever shown publicly, never names.</li>
        </ul>
        <p>We rely on your consent, which you give by ticking the box on the form. Nothing is pre-ticked.</p>

        <h2>Who can see it</h2>
        <ul>
          <li>The small jain.dating team who review applications, only as needed.</li>
          <li><strong>Supabase</strong> (database, stored in Mumbai, India) and <strong>Vercel</strong> (website hosting), who work for us under contracts and may use the data only on our instructions.</li>
          <li>WhatsApp and our email provider, only when we send you a message.</li>
          <li>Authorities, only when the law requires it.</li>
        </ul>
        <p>The friend who invited you sees only that someone applied with their link, not who. We only ever contact you from an @jain.dating email address or our verified WhatsApp.</p>

        <h2>How long we keep it</h2>
        <p>
          If you are accepted, for as long as you are a member. Otherwise, until 12 months after we close the waitlist. If you ask us to delete your details,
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
        <p>jain.dating is only for people aged 18 to 35. If we learn that someone under 18 has joined, we delete their details.</p>

        <h2>Security</h2>
        <p>Your details travel encrypted, are stored encrypted, and are reachable only from our server with a secret key. If a breach ever affects you, we'll tell you without delay and report it as the law requires.</p>

        <h2>Contact</h2>
        <p>Questions or requests: {mail}</p>
      </main>
      <Footer />
    </>
  );
}
