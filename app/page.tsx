import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JoinForm from "@/components/JoinForm";
import Like from "@/components/Like";
import CityCounts from "@/components/CityCounts";
import { getStats, getStatus } from "@/lib/stats";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const prompts: [string, string][] = [
  ["The way to win me over is", "Remember my coffee order. Bonus points if you know the good chaat place."],
  ["Green flag", "Calls their mom back. Also calls me back."],
  ["Two truths and a lie", "I've run a half marathon, I can cook for twelve, I've never missed a flight."],
  ["My most irrational fear", "Getting seated next to the uncle who asks about my salary."],
];

const parentShare = `https://wa.me/?text=${encodeURIComponent(
  `Saw this and thought of you: jain.dating, an invite-only dating app for Jain singles. ${SITE_URL}`,
)}`;

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : null);
  const ref = one("ref")?.toUpperCase() ?? null;
  const source = one("utm_source") ?? one("src") ?? (ref ? "referral" : null);
  const forParent = one("for") === "parent";

  const [stats, referrer] = await Promise.all([
    getStats(),
    ref && /^[A-Z0-9]{6}$/.test(ref) ? getStatus(ref).catch(() => null) : Promise.resolve(null),
  ]);
  const validRef = referrer ? ref : null;

  return (
    <>
      <Nav />
      <header className="band hero" id="top">
        <div className="wrap">
          <div>
            {referrer && (
              <div className="banner">{referrer.first_name} has invited you to join the jain.dating waitlist.</div>
            )}
            <div className="invite-tag"><i aria-hidden="true" />Early access · Opening city by city</div>
            <h1>Love, <i>pre-approved.</i></h1>
            <p className="lede">
              An invite-only dating app for Jain singles, 18 to 35. Every member is checked by a real person, so everyone you meet is
              genuine.
            </p>
            <p className="lede" style={{ fontSize: 17 }}>
              Parents can apply for their son or daughter too. We're launching city by city, and the cities with the most
              applications open first.
            </p>
            <div className="cta-row">
              <a className="btn acc" href="#join" data-cta="hero">Apply in 2 minutes</a>
              <a className="btn ghost" href="/?for=parent#join" data-cta="hero-parent">I'm a parent</a>
              {stats?.showCounts && <span className="small"><b style={{ color: "var(--ink)" }}>{stats.total.toLocaleString("en-IN")}</b> already waiting</span>}
            </div>
            <div className="small">Free to apply · Free at launch · Your details are never shown publicly</div>
            <div className="facts"><span>Exclusively Jain</span><span>Verified members</span><span>Intentions welcome</span></div>
          </div>
          <div className="stage">
            <div className="toast" aria-hidden="true"><b>Aarav liked your prompt</b><q>Okay, but which café? I need to know.</q></div>
            <div className="phone"><div className="screen"><div className="scr">
              <div className="top"><b>Riya</b><small>27 · Pune</small></div>
              <div className="photo">
                <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated profile photo">
                  <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd8a3" /><stop offset="1" stopColor="#f08a5d" /></linearGradient></defs>
                  <rect width="300" height="300" fill="url(#g1)" /><circle cx="230" cy="70" r="34" fill="#fff4dc" opacity=".8" />
                  <path d="M0 240q80-40 160 0t140-10v70H0z" fill="#e0703f" opacity=".5" /><circle cx="150" cy="150" r="46" fill="#7a3d22" />
                  <path d="M104 142q4-56 50-54 44 2 46 60-12-30-48-34-32 2-48 28z" fill="#2b140b" /><path d="M70 300q10-90 80-90t80 90z" fill="#1f5f74" />
                  <path d="M128 214l22 22 22-22" fill="none" stroke="#f2a31b" strokeWidth="5" />
                </svg>
                <Like label="Like photo" />
              </div>
              <div className="chipsrow" aria-label="Riya's details">
                {["Looking for marriage", "Gujarati", "Engineer", "Vegetarian", "5′4″"].map((c) => <span key={c}>{c}</span>)}
              </div>
              <div className="prompt"><small>My ideal Sunday</small><p>Badminton in the morning, a long brunch with friends, then a nap I won't apologise for.</p><Like label="Like this prompt" /></div>
              <div className="prompt"><small>A perfect first date</small><p>Coffee somewhere quiet, then a walk. I'll pick the café.</p><Like label="Like this prompt" /></div>
              <div className="prompt"><small>We'll get along if</small><p>You're always up for a last-minute road trip.</p><Like label="Like this prompt" /></div>
            </div>
              <div className="dock"><button aria-label="Skip" type="button"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" /></svg></button></div>
            </div></div>
            <div className="toast toast2" aria-hidden="true"><b><span className="dot" />Verified</b>Selfie check passed</div>
          </div>
        </div>
      </header>

      <section className="band sand join" id="join">
        <div className="wrap">
          <div>
            <h2>Apply to <i>join</i></h2>
            <p style={{ color: "var(--soft)" }}>
              Four short steps, about two minutes. A person on our team reads every application and checks it's really you, so everyone
              you meet here is real, Jain and single. Accepted members are invited as we open in their city.
            </p>
            <CityCounts stats={stats} />
          </div>
          <JoinForm refCode={validRef} source={source} forParent={forParent} />
        </div>
      </section>

      <section className="band" id="profiles"><div className="wrap">
        <div className="head"><h2>Never feel the pressure of a <i>biodata</i> again.</h2><p>Three prompts. Six photographs. One remark worth replying to.</p></div>
        <div className="prompts">{prompts.map(([q, a]) => <div className="pc" key={q}><small>{q}</small><p>{a}</p></div>)}</div>
        <p className="small" style={{ marginTop: 16 }}>Sample prompts for illustration.</p>
      </div></section>

      <section className="band quiet" id="values"><div className="wrap qrow">
        <p><b>Everyone here is Jain.</b> Beyond that, it's up to you. Filter by city, age, community or diet if you want to, or don't.</p>
        <div className="pick" aria-label="Optional filters"><span>City</span><span>Age</span><span>Community</span><span>Diet</span><span>Height</span></div>
      </div></section>

      <section className="band sand" id="how"><div className="wrap">
        <div className="head"><h2>How it <i>works</i></h2></div>
        <div className="steps">
          <div className="step"><div className="n">1</div><h3>Apply</h3><p>Takes about two minutes, for yourself or for your son or daughter. A real person reviews every application.</p></div>
          <div className="step"><div className="n">2</div><h3>Get verified</h3><p>When we open in your city, add a few photos and prompts and take a quick selfie check, so everyone knows you're real.</p></div>
          <div className="step"><div className="n">3</div><h3>Start talking</h3><p>Like something on a profile and say why. If they like you back, you can chat.</p></div>
        </div>
      </div></section>

      <section className="band" id="safety"><div className="wrap two">
        <div className="panel"><h2>Safe and <i>private</i></h2><ul>
          <li><b>Real people only</b><span>Every application is checked by a person. Every member is 18+, with a verified phone number and selfie.</span></li>
          <li><b>You choose who you talk to</b><span>Chats open only when you both like each other. Block or report anyone in one tap.</span></li>
          <li><b>Hidden from your contacts</b><span>People in your phone book won't see you. Pause your profile any time.</span></li>
          <li><b>Your data stays yours</b><span>Stored in India, never sold, and deleted whenever you ask.</span></li>
        </ul></div>
        <div className="panel" style={{ background: "var(--acc)", color: "var(--acc-ink)" }}>
          <h2>Family <i>welcome</i></h2>
          <p>Add your parents or a sibling so they can suggest profiles they think you'll like. They suggest, you decide.</p>
          <div className="mini"><div className="av" style={{ background: "linear-gradient(140deg,#ffd8a3,#f08a5d)" }} /><div><b>Dhruv, 29</b><small>Software engineer · Bengaluru · Suggested by Mummy</small></div></div>
          <div className="mini"><div className="av" style={{ background: "linear-gradient(140deg,#cfe3d4,#2f7d4f)" }} /><div><b>Kavya, 26</b><small>Doctor · Mumbai · Suggested by Bhai</small></div></div>
          <p className="small" style={{ color: "#4a3200", marginTop: 12 }}>Sample profiles for illustration.</p>
        </div>
      </div></section>

      <section className="band sand" id="parents"><div className="wrap">
        <div className="head"><h2>For <i>parents</i></h2><p>Looking for someone for your son or daughter? Apply for them in two minutes. We'll keep you in the loop, and they make the final call.</p></div>
        <div className="prompts">
          <div className="pc"><small>Verified</small><p>Every member is checked by a real person.</p></div>
          <div className="pc"><small>All Jain</small><p>Everyone on jain.dating is Jain.</p></div>
          <div className="pc"><small>Serious</small><p>Members can say upfront that they're looking for marriage.</p></div>
          <div className="pc"><small>You stay involved</small><p>Suggest profiles you think your child will like.</p></div>
        </div>
        <div className="cta-row" style={{ marginTop: 22 }}>
          <a className="btn acc" href="/?for=parent#join" data-cta="parent-apply">Apply for my son or daughter</a>
          <a className="btn" href={parentShare} target="_blank" rel="noopener" data-cta="parent-share">Send this to your child</a>
        </div>
      </div></section>

      <section className="band" id="faq"><div className="wrap" style={{ maxWidth: 820 }}>
        <h2>Before you <i>ask</i></h2>
        <details><summary>Is the app live yet?</summary><p>Not yet. We're reviewing applications now and will invite accepted members city by city, starting with the cities that have the most applications. Applying is free and takes about two minutes.</p></details>
        <details><summary>Why invite-only?</summary><p>So everyone here is real. A person reviews every application, and we open one city at a time so there are enough people to meet when you join.</p></details>
        <details><summary>How are applications reviewed?</summary><p>A person on our team reads every application and checks your Instagram (and LinkedIn, if you add it) to confirm you're real. We then approve you, save you a place on the waitlist, or let you know we can't offer a place yet. You can check your application any time from the link we give you.</p></details>
        <details><summary>How will you contact me?</summary><p>We'll only ever contact you from an @jain.dating email address or our verified WhatsApp. We will never ask you for money, a password or a one-time code. If someone does, it isn't us.</p></details>
        <details><summary>When will I get my invitation?</summary><p>We invite people in batches, starting with the cities that have the most applications. You'll hear from us on WhatsApp or email.</p></details>
        <details><summary>How do I move up the list?</summary><p>After you join, you get a personal link. Each friend who joins with it moves you ahead of everyone who hasn't shared theirs.</p></details>
        <details><summary>Who can join?</summary><p>Jain singles aged 18 to 35 living in India, and parents applying for them. We'll open to more ages and countries later.</p></details>
        <details><summary>Is this a matrimony site?</summary><p>Not exactly. It's a dating app for Jains who are serious about finding a partner. Many members want marriage and can say so on their profile. Nobody has to.</p></details>
        <details><summary>I'm a parent. Can I apply for my son or daughter?</summary><p>Yes. Choose "My son or daughter" at the start of the form, fill in your son's or daughter's details, and give your own phone number and email so we can reach you. Before anyone is matched, we'll ask them to confirm they're happy to join and to verify their profile themselves.</p></details>
        <details><summary>What does it cost?</summary><p>Nothing at launch. Profiles, likes and chats are free. We may add optional paid features later.</p></details>
        <details><summary>What do you do with my details?</summary><p>We use them only to manage the waitlist and send your invitation. They're stored in India, never sold, and deleted whenever you ask. Read the <a href="/privacy">privacy notice</a>.</p></details>
      </div></section>

      <section className="band dark"><div className="wrap">
        <h2>Some introductions are <i>worth the wait</i></h2>
        <p>Apply in two minutes. We’ll write when we open in your city, and the more people from your city apply, the sooner that is.</p>
        <a className="btn acc" href="#join" data-cta="footer">Apply now, it's free</a>
      </div></section>

      <Footer />
    </>
  );
}
