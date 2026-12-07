import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JoinForm from "@/components/JoinForm";
import Like from "@/components/Like";
import CityCounts from "@/components/CityCounts";
import { getStats, getStatus } from "@/lib/stats";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const prompts: [string, string][] = [
  ["The way to win me over is", "Remember I don't eat after sunset, and plan dinner at 6."],
  ["A Jain value I live by", "Aparigraha. I own four shirts and zero regrets."],
  ["Two truths and a lie", "I've done Navanu, I can make farsan, I've never missed a Paryushan."],
  ["My most irrational fear", "Accidentally ordering a dish with garlic in it."],
];

const parentShare = `https://wa.me/?text=${encodeURIComponent(
  `Saw this and thought of you: jain.dating, an invite-only dating app for Jains. ${SITE_URL}`,
)}`;

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : null);
  const ref = one("ref")?.toUpperCase() ?? null;
  const source = one("utm_source") ?? one("src") ?? (ref ? "referral" : null);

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
              A dating app only for Jain singles, 18 to 35. Every member is checked by a real person, and you choose who you talk to: not your
              relatives, not an algorithm.
            </p>
            <p className="lede" style={{ fontSize: 17 }}>
              We're launching city by city. Apply now for early access; the cities with the most applications open first.
            </p>
            <div className="cta-row">
              <a className="btn acc" href="#join" data-cta="hero">Apply in 2 minutes</a>
              {stats?.showCounts && <span className="small"><b style={{ color: "var(--ink)" }}>{stats.total.toLocaleString("en-IN")}</b> already waiting</span>}
            </div>
            <div className="small">Free to apply · Free at launch · Your details are never shown publicly</div>
            <div className="facts"><span>Exclusively Jain</span><span>Verified members</span><span>Intentions welcome</span></div>
          </div>
          <div className="stage">
            <div className="toast" aria-hidden="true"><b>Aarav liked your prompt</b><q>Wait, you also make Jain pav bhaji with raw banana?</q></div>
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
                {["Looking for marriage", "Shwetambar", "Strict Jain", "Chauvihar", "Gujarati", "Engineer", "5′4″"].map((c) => <span key={c}>{c}</span>)}
              </div>
              <div className="prompt"><small>My ideal Sunday</small><p>Morning darshan, then a long walk and Jain pav bhaji with raw banana.</p><Like label="Like this prompt" /></div>
              <div className="prompt"><small>During Paryushan you'll find me</small><p>Doing ekasana and pretending I'm not thinking about dhokla.</p><Like label="Like this prompt" /></div>
              <div className="prompt"><small>We'll get along if</small><p>You think a trek to Palitana counts as a date.</p><Like label="Like this prompt" /></div>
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
          <JoinForm refCode={validRef} source={source} />
        </div>
      </section>

      <section className="band" id="profiles"><div className="wrap">
        <div className="head"><h2>Never feel the pressure of a <i>biodata</i> again.</h2><p>Three prompts. Six photographs. One remark worth replying to.</p></div>
        <div className="prompts">{prompts.map(([q, a]) => <div className="pc" key={q}><small>{q}</small><p>{a}</p></div>)}</div>
        <p className="small" style={{ marginTop: 16 }}>Sample prompts for illustration.</p>
      </div></section>

      <section className="band quiet" id="values"><div className="wrap qrow">
        <p><b>One common thread.</b> Everyone here is Jain. The rest, delightfully, is up to you. Preferences for sect, diet and practice wait discreetly in settings, should you care for them.</p>
        <div className="pick" aria-label="Optional filters"><span>Sect</span><span>Diet</span><span>Practice</span><span>Language</span><span>Gotra (private)</span></div>
      </div></section>

      <section className="band sand" id="how"><div className="wrap">
        <div className="head"><h2>How it <i>unfolds</i></h2></div>
        <div className="steps">
          <div className="step"><div className="n">1</div><h3>Apply</h3><p>Tell us about yourself and what you are looking for. Every application is reviewed by hand, and accepted members are invited as we open in their city.</p></div>
          <div className="step"><div className="n">2</div><h3>Compose and verify</h3><p>Six photographs, three prompts, ten unhurried minutes. A brief selfie, a small badge, a great deal of reassurance.</p></div>
          <div className="step"><div className="n">3</div><h3>Begin</h3><p>Admire a detail and say why. If the feeling is mutual, so is the conversation.</p></div>
        </div>
      </div></section>

      <section className="band" id="safety"><div className="wrap two">
        <div className="panel"><h2>Trust, <i>quietly kept</i></h2><ul>
          <li><b>Invited, always</b><span>Members join by invitation, so the community grows through people who know it.</span></li>
          <li><b>Verified, always</b><span>Every member 18+, mobile-confirmed, and invited to verify by selfie.</span></li>
          <li><b>Mutual, always</b><span>Conversations open only when interest does. Block or report in a tap.</span></li>
          <li><b>Discreet, always</b><span>Invisible to your contacts. Paused whenever life insists.</span></li>
          <li><b>Yours, always</b><span>Your data, stored in India and deleted on request. Built to India’s DPDP standards.</span></li>
        </ul></div>
        <div className="panel" style={{ background: "var(--acc)", color: "var(--acc-ink)" }}>
          <h2>Family, <i>by invitation</i></h2>
          <p>The people whose opinion you value get a seat at the table, never the final word. They may suggest; you decide.</p>
          <div className="mini"><div className="av" style={{ background: "linear-gradient(140deg,#ffd8a3,#f08a5d)" }} /><div><b>Dhruv, 29</b><small>Digambar · Bengaluru · Suggested by Mummy</small></div></div>
          <div className="mini"><div className="av" style={{ background: "linear-gradient(140deg,#cfe3d4,#2f7d4f)" }} /><div><b>Kavya, 26</b><small>Sthanakvasi · Mumbai · Suggested by Bhai</small></div></div>
          <p className="small" style={{ color: "#4a3200", marginTop: 12 }}>Sample profiles for illustration.</p>
        </div>
      </div></section>

      <section className="band sand" id="parents"><div className="wrap">
        <div className="head"><h2>For parents, <i>with our compliments</i></h2><p>You raised them with values. We simply built somewhere those values feel at home. The choice, naturally, remains theirs.</p></div>
        <div className="prompts">
          <div className="pc"><small>Genuine</small><p>Verified members, watched over with care.</p></div>
          <div className="pc"><small>Rooted</small><p>A community that already speaks your language.</p></div>
          <div className="pc"><small>Intentional</small><p>Those seeking marriage may say so, plainly.</p></div>
          <div className="pc"><small>Included</small><p>When invited, a suggestion or two is always welcome.</p></div>
        </div>
        <p style={{ marginTop: 22 }}><a className="btn" href={parentShare} target="_blank" rel="noopener" data-cta="parent-share">Send this to your child, casually</a></p>
      </div></section>

      <section className="band" id="faq"><div className="wrap" style={{ maxWidth: 820 }}>
        <h2>Before you <i>ask</i></h2>
        <details><summary>Is the app live yet?</summary><p>Not yet. We're reviewing applications now and will invite accepted members city by city, starting with the cities that have the most applications. Applying is free and takes about two minutes.</p></details>
        <details><summary>Why invite-only?</summary><p>A community built on trust grows best through people who already belong to it. We open city by city, so that when you arrive there are people worth meeting, and every member is verified.</p></details>
        <details><summary>How are applications reviewed?</summary><p>A person on our team reads every application and checks your Instagram (and LinkedIn, if you add it) to confirm you're real. We then approve you, save you a place on the waitlist, or let you know we can't offer a place yet. You can check your application any time from the link we give you.</p></details>
        <details><summary>How will you contact me?</summary><p>We'll only ever contact you from an @jain.dating email address or our verified WhatsApp. We will never ask you for money, a password or a one-time code. If someone does, it isn't us.</p></details>
        <details><summary>When will I get my invitation?</summary><p>We send invitations in waves, starting with the cities that have the longest waitlists. You'll hear from us on WhatsApp or email.</p></details>
        <details><summary>How do I move up the list?</summary><p>After you join, you get a personal link. Each friend who joins with it moves you ahead of everyone who hasn't shared theirs.</p></details>
        <details><summary>Who can join?</summary><p>jain.dating welcomes Jains living in India between 18 and 35. We’ll be extending our welcome in the seasons ahead.</p></details>
        <details><summary>Is this a matrimony service?</summary><p>No. jain.dating is a dating app for people who value something meaningful. Many members are looking for marriage and can say so on their profile, but the pace is always yours.</p></details>
        <details><summary>I'm a parent. Can I make a profile for my child?</summary><p>Every profile is created and managed by the member themselves. Your child can invite you to suggest profiles through Family mode.</p></details>
        <details><summary>What does it cost?</summary><p>Profiles, daily introductions, likes and conversations are complimentary at launch. Optional premium features may follow.</p></details>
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
