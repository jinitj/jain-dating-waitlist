import type { Block } from "./guides";

/** Keyword landing pages. Each one targets one search intent and has its own angle and copy. */
export type Topic = {
  slug: string;
  /** Search-facing <title> (the site name is appended). */
  title: string;
  description: string;
  h1: [string, string];
  lede: string;
  body: Block[];
  faqs: [string, string][];
  related: string[];
};

export const TOPICS: Topic[] = [
  {
    slug: "jain-dating-app",
    title: "Jain Dating App for Jain Singles in India",
    description:
      "jain.dating is an invite-only Jain dating app for singles aged 18 to 35. Every member is Jain, verified and reviewed by hand. Photos and prompts, not biodata. Join the waitlist.",
    h1: ["The Jain dating app, ", "by invitation"],
    lede: "Everyone here is Jain. Everyone is verified. And every member is reviewed by a person before they're let in.",
    body: [
      { h: "Why a Jain-only dating app?" },
      "On mainstream apps, Jains are a tiny fraction of users. You can swipe for months and meet almost nobody who understands chauvihar, Paryushan or why you asked whether the sauce has garlic. A Jain dating app starts from shared values, so the conversation can be about everything else.",
      { h: "How jain.dating works" },
      { list: [
        "Apply for an invitation. We open city by city, starting where the waitlist is longest.",
        "Build a profile from six photos and three prompts, then verify with a quick selfie.",
        "Like a specific photo or prompt and say why. Conversations only open when the interest is mutual.",
      ] },
      { h: "Built for Jain life" },
      { list: [
        "Optional filters for sect (Shwetambar, Digambar, Sthanakvasi, Terapanthi), diet, practice and language.",
        "Gotra kept private, for those whose families ask.",
        "Family mode: invite a parent or sibling to suggest profiles. They suggest, you decide.",
        "Invisible to your contacts, and paused whenever you need.",
        "Your data stored in India, never sold, deleted on request.",
      ] },
      { h: "Who it's for" },
      "Jain singles aged 18 to 35 who want something meaningful, whether that's marriage soon or simply someone worth getting to know. Members can say plainly if they're looking for marriage. Nobody has to.",
    ],
    faqs: [
      ["Is there a dating app only for Jains?", "Yes. jain.dating is an invite-only dating app exclusively for Jains aged 18 to 35. Every member is verified and reviewed by a person before joining."],
      ["Is jain.dating free?", "Profiles, daily introductions, likes and conversations are complimentary at launch. Optional premium features may follow."],
      ["Which cities is jain.dating in?", "We are opening in India city by city, starting with the cities with the longest waitlists, such as Mumbai, Ahmedabad, Delhi NCR, Bengaluru and Pune. Jains in other cities and abroad can join the waitlist to bring us there."],
      ["Is jain.dating safe?", "Every member is 18 or over, mobile-confirmed and invited to verify with a selfie. Conversations open only on mutual interest, and you can block or report anyone in a tap."],
    ],
    related: ["jain-matrimony", "jain-matchmaking", "jain-singles"],
  },
  {
    slug: "jain-matrimony",
    title: "Jain Matrimony Without the Biodata",
    description:
      "Looking for a Jain life partner? jain.dating is a modern alternative to Jain matrimony sites: verified, hand-reviewed Jain singles who meet as people first. Marriage-minded members welcome.",
    h1: ["Jain matrimony, ", "without the biodata"],
    lede: "Many of our members are looking for marriage. They'd just rather meet a person than a spreadsheet.",
    body: [
      { h: "A different way to find a Jain life partner" },
      "Jain matrimony sites and biodata groups have helped generations of families. But for many Jains in their twenties and thirties, the process feels like an interview: attributes first, person later, and a decision expected after one meeting.",
      "jain.dating keeps what works, a community where everyone shares the same faith and values, and changes what doesn't. You meet through photos and prompts that show who someone is. You talk at your own pace. And you can say plainly that you're looking for marriage.",
      { h: "What matrimony-minded members get" },
      { list: [
        "A clear 'looking for marriage' intention on your profile, so you meet people who want the same.",
        "Optional details for sect, diet, practice, language and a private gotra field.",
        "Verified members only, each reviewed by a person. No fake or inactive profiles.",
        "Family mode, so parents can suggest profiles when you invite them.",
        "Privacy: no biodata forwarded around, and nobody in your contacts can see you.",
      ] },
      { h: "Dating or matrimony?" },
      "Neither label fits perfectly. jain.dating is for Jains who are serious about finding the right person and want to choose for themselves. Read our honest comparison of Jain dating apps and matrimony sites in the guides.",
    ],
    faqs: [
      ["Is jain.dating a Jain matrimony site?", "Not in the traditional sense. It's a dating app where many members are marriage-minded and can say so. Profiles are built from photos and prompts, not biodata, and each member manages their own profile."],
      ["Can parents create a profile for their son or daughter?", "No. Every profile is created and managed by the member. Members can invite family to suggest profiles through Family mode."],
      ["Can I filter by Shwetambar or Digambar?", "Yes. Sect, diet, practice and language are optional filters. Gotra can be added privately."],
    ],
    related: ["jain-dating-app", "jain-matchmaking", "jain-singles"],
  },
  {
    slug: "jain-matchmaking",
    title: "Jain Matchmaking, Curated and Hand-Reviewed",
    description:
      "Curated Jain matchmaking for singles aged 18 to 35. Every jain.dating member is reviewed by a person, introductions are thoughtful, and conversations open only on mutual interest.",
    h1: ["Jain matchmaking, ", "hand-reviewed"],
    lede: "The care of a good matchmaker, the privacy of an app, and a community where everyone is Jain.",
    body: [
      { h: "Every member, reviewed by a person" },
      "jain.dating is invite-only. Every application is reviewed by a real person before anyone is let in, and every member is verified. That keeps the community genuine, serious and Jain, and it's why we open city by city rather than all at once.",
      { h: "Thoughtful introductions" },
      "Instead of an endless feed, you get a considered set of daily introductions from people whose values and intentions line up with yours. Like a specific photo or prompt and say why. If the feeling is mutual, so is the conversation.",
      { h: "How it compares to a traditional matchmaker" },
      { list: [
        "You see and choose for yourself, rather than waiting for a call.",
        "Your details aren't shared with families you haven't chosen to meet.",
        "Family can still take part, by invitation, through Family mode.",
        "Complimentary at launch.",
      ] },
    ],
    faqs: [
      ["How does jain.dating matchmaking work?", "You apply for an invitation and every application is reviewed by a person. Once in, you receive daily introductions to verified Jain members and can start a conversation when interest is mutual."],
      ["Why is jain.dating invite-only?", "A community built on trust grows best through people who already belong to it. Reviewing every member by hand keeps profiles genuine and the community Jain."],
      ["Do you have a matchmaking fee?", "No. Profiles, introductions, likes and conversations are complimentary at launch."],
    ],
    related: ["jain-dating-app", "jain-matrimony", "jain-singles"],
  },
  {
    slug: "jain-singles",
    title: "Meet Jain Singles Near You",
    description:
      "Meet verified Jain singles aged 18 to 35 in Mumbai, Ahmedabad, Delhi, Bengaluru, Pune and beyond. jain.dating is the invite-only community for Jain singles. Join the waitlist.",
    h1: ["Meet Jain singles ", "who share your values"],
    lede: "Shwetambar or Digambar, strict or relaxed, Gujarati, Marwari, Kutchi or none of the above. One common thread.",
    body: [
      { h: "Why it's hard to meet Jain singles" },
      "Jains are a small, close community. Most young Jains meet the same people at the same functions, or not at all once they move for college or work. Mainstream apps have very few Jains, and matrimony sites can feel formal and family-led.",
      { h: "A community, not a catalogue" },
      "jain.dating is invite-only, and members can invite a few friends of their own once they're in. That means the people you meet are part of a community that vouches for itself. Every member is verified and reviewed by a person.",
      { h: "Jain singles by city" },
      "We're opening in India city by city, starting with the cities with the longest waitlists. Find your city below, or join from anywhere and tell us where you are.",
    ],
    faqs: [
      ["Where can I meet Jain singles?", "Beyond family introductions and community events, jain.dating is an invite-only app where every member is a verified Jain single aged 18 to 35."],
      ["Is jain.dating only for people looking for marriage?", "No. Many members are marriage-minded and can say so, but jain.dating is for any Jain single, 18 to 35, who wants something meaningful. The pace is always yours."],
      ["Can NRI Jains join?", "Yes, NRI Jains can join the waitlist. We're opening in India first, and the waitlist decides where we go next."],
    ],
    related: ["jain-dating-app", "jain-matrimony", "jain-matchmaking"],
  },
];

export const topicBySlug = (slug: string) => {
  const t = TOPICS.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown topic ${slug}`);
  return t;
};
