/**
 * Guides (/guides/[slug]): helpful articles that answer what Jain singles and their parents search for.
 * A block is a paragraph (string), a heading ({ h }), or a list ({ list }).
 */
export type Block = string | { h: string } | { list: string[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** ISO dates, shown on the page and in the Article schema. */
  published: string;
  updated: string;
  readMinutes: number;
  body: Block[];
  faqs?: [string, string][];
};

export const GUIDES: Guide[] = [
  {
    slug: "jain-dating-app-vs-matrimony-site",
    title: "Jain dating app or Jain matrimony site? An honest comparison",
    description:
      "Matrimony sites, matchmakers, community biodata groups and dating apps all promise a Jain life partner. Here is how they actually differ, and which suits whom.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readMinutes: 6,
    body: [
      "If you are a Jain in your twenties or early thirties and you are thinking about a life partner, you have more options than your parents did, and more confusion. There are Jain matrimony websites, community biodata groups on WhatsApp, professional matchmakers, mainstream dating apps, and now Jain-only dating apps like jain.dating. They are not interchangeable. Here is a plain comparison.",
      { h: "Jain matrimony websites" },
      "Matrimony sites are built around the biodata: height, education, income, gotra, sect, family details and a photo. They are good at filtering, and many have very large numbers of Jain profiles. They are often used by parents on their children's behalf.",
      "The trade-off is that you meet a list of attributes before you meet a person. Conversations tend to start formally, and the pressure to decide quickly is high. Profiles are not always verified, and many are inactive.",
      { h: "Community biodata groups and matchmakers" },
      "WhatsApp groups run by samaj members and local matchmakers are trusted because someone in the community vouches for each family. They work well when both families are closely involved from the start.",
      "They are less suited to people who want to get to know someone before families meet, or who live far from where they grew up. Privacy is limited: biodatas get forwarded widely.",
      { h: "Mainstream dating apps" },
      "Apps like Hinge, Bumble and Tinder have huge user bases and good design, and you control the pace. The problem for Jains is simple maths: very few people on them are Jain, and filters for faith, diet or practice are blunt or missing. Many Jains report spending months on them without meeting anyone who shares their values.",
      { h: "Jain-only dating apps" },
      "A Jain dating app tries to combine the best of both: the pace and privacy of a dating app, with a pool where everyone shares the same foundation. On jain.dating, every member is Jain, verified, and reviewed by a person before they are let in. Profiles are built from photos and prompts rather than a biodata, and preferences for sect, diet, practice and language are available but optional.",
      "Intentions are welcome. Many members are looking for marriage and say so on their profile. But the first conversation is about the person, not the paperwork.",
      { h: "So which should you use?" },
      { list: [
        "If your family is leading the search and you're comfortable with a formal process, a matrimony site or a trusted matchmaker is a sensible start.",
        "If you want to meet someone yourself first, at your own pace, and only then involve family, a Jain dating app is the better fit.",
        "If you're happy to meet people outside the community, mainstream apps have the largest pools.",
        "Many people use more than one. That's fine. What matters is that you're honest about what you're looking for.",
      ] },
    ],
    faqs: [
      ["Is jain.dating a matrimony site?", "No. jain.dating is a dating app for Jains who value something meaningful. Many members are looking for marriage and can say so on their profile, but profiles are built around photos and prompts, not biodata, and the pace is yours."],
      ["Can parents use jain.dating?", "Every profile is created and managed by the member themselves. Members can invite family to suggest profiles through Family mode, but the choice stays with the member."],
    ],
  },
  {
    slug: "jain-friendly-first-date-ideas",
    title: "18 Jain-friendly first date ideas (that aren't just coffee)",
    description:
      "First date ideas for Jain couples that work around chauvihar, root vegetables and sunset, from morning walks and museums to temple visits and cooking together.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readMinutes: 5,
    body: [
      "Dinner and a movie is the default first date almost everywhere. For many Jains it's also the least practical: dinner might be after sunset, half the menu has onion, garlic or potato, and you spend the evening interrogating the waiter. The good news is that the best first dates were never about the food.",
      { h: "Daytime dates that make chauvihar easy" },
      { list: [
        "A sunrise or early-morning walk somewhere beautiful, followed by breakfast.",
        "A weekend museum or gallery visit, then a late lunch.",
        "A heritage walk through your city's old quarter.",
        "A botanical garden or a nature trail.",
        "A bookshop crawl, with a rule that you each buy the other one book.",
        "A morning at a farmers' market, reading labels together.",
      ] },
      { h: "Food dates, done the Jain way" },
      { list: [
        "A thali restaurant that does Jain food properly, so nobody has to ask twice.",
        "A cooking date: make Jain pav bhaji with raw banana, or a farsan neither of you has tried.",
        "A chaat crawl, ordering carefully, before sunset.",
        "A dessert-only date. Many sweets are naturally Jain-friendly.",
        "Fresh fruit and a picnic in a park.",
      ] },
      { h: "Dates with a little meaning" },
      { list: [
        "A visit to a temple you have never been to, then a walk afterwards.",
        "A day trip to a nearby tirth, once you know each other a little.",
        "Volunteering together at an animal shelter or a jeev daya project.",
        "A pravachan or a lecture on Jain philosophy, followed by a long conversation about it.",
      ] },
      { h: "Low-pressure classics" },
      { list: [
        "A pottery or painting class.",
        "A live music performance or a play.",
        "A board game café.",
      ] },
      { h: "A few tips" },
      "Say what you eat early, plainly, and without apology. Someone who shares your values will find it reassuring, not awkward. If your practice differs, for example one of you keeps chauvihar and the other doesn't, choose a daytime plan for the first few dates and talk about it when it comes up naturally.",
      "And keep the first date short. An hour or two that ends while you both still want more is better than an evening that runs out of conversation.",
    ],
  },
  {
    slug: "how-to-tell-jain-parents-you-are-dating",
    title: "How to tell your Jain parents you're dating someone",
    description:
      "A practical, respectful guide to telling Jain parents about a relationship: when to do it, what to say, how to handle sect or diet differences, and how to bring family in.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readMinutes: 6,
    body: [
      "For many Jain families, 'dating' is still a loaded word. Parents worry about reputation, about compatibility, and about being left out of one of the biggest decisions of their child's life. None of that means the conversation has to go badly. It means it helps to plan it.",
      { h: "Decide what you're actually telling them" },
      "'I've met someone and I'd like you to know' is a very different conversation from 'We're getting married.' Be clear in your own mind about where things stand, and say that, not more and not less.",
      { h: "Choose your timing" },
      "Many people wait until they are sure the relationship is serious. That's reasonable, but don't wait so long that your parents find out from someone else. In a close community, they often do.",
      "Avoid festivals, family functions and days that are already stressful. A quiet weekend, one-on-one or with the parent who is more likely to be an ally, usually works better than an announcement at dinner.",
      { h: "Lead with what they care about" },
      "Parents' first questions are rarely about romance. They want to know that the person is good, that they share your values, and that you're being sensible. Lead with that: how you met, what kind of person they are, their family, and how they practise.",
      "If you met on a Jain dating app, say so. On jain.dating every member is verified and reviewed by a person, which answers a common worry before it is asked.",
      { h: "If there are differences" },
      { list: [
        "Sect: if one of you is Shwetambar and the other Digambar, or Sthanakvasi or Terapanthi, explain how the two of you see it. Most families care less about the label than about practice and respect.",
        "Diet: if your practice differs, say how you've agreed to handle it at home. Specifics are reassuring.",
        "Language or region: Gujarati, Marwari, Kutchi and South Indian Jain families have different customs. Show that you've thought about it.",
      ] },
      { h: "Invite them in, on your terms" },
      "Many parents want to feel included rather than to decide. Ask for their advice. Offer a low-key meeting, such as lunch or a temple visit, before anything formal. On jain.dating, Family mode lets you invite a parent or sibling to suggest profiles, which some families find a comfortable middle ground.",
      { h: "Expect more than one conversation" },
      "The first reaction is rarely the final one. Give your parents time, answer questions calmly, and keep showing them the same respect you're asking for.",
    ],
  },
  {
    slug: "shwetambar-digambar-relationship",
    title: "Shwetambar and Digambar: does sect matter in a relationship?",
    description:
      "What Jain couples from different sects actually need to talk about, from temple practice and festivals to food and family expectations, with respect for both traditions.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readMinutes: 5,
    body: [
      "Shwetambar and Digambar Jains share the same core: the Tirthankaras, ahimsa, anekantavada and aparigraha, and the Navkar Mantra. The two traditions differ in some texts, in practices around monastic life, in how idols are adorned in temples, and in some festival customs. Within each, there are further traditions, such as Murtipujak, Sthanakvasi and Terapanthi among Shwetambars.",
      "For a couple, the question is rarely theological. It's practical: how will we live, and how will our families feel?",
      { h: "What couples say actually matters" },
      { list: [
        "Daily practice: how often each of you goes to the temple, does samayik or pratikraman, and keeps chauvihar.",
        "Diet at home: whether root vegetables are cooked, and what happens on tithis and during Paryushan.",
        "Festivals: Paryushan and Das Lakshan fall at the same season but are observed differently. Agree how you'll mark both.",
        "Temples: which temple you'll go to as a family, or whether you'll go to both.",
        "Children: how you'll pass on the faith, and which traditions they'll grow up with.",
        "Family expectations: whose customs will lead at weddings and family functions.",
      ] },
      { h: "Questions worth asking early" },
      { list: [
        "What does being Jain look like for you on an ordinary Tuesday?",
        "Which practices are non-negotiable for you, and which are flexible?",
        "How involved are your parents in this decision?",
        "How did your family celebrate Paryushan or Das Lakshan growing up?",
      ] },
      { h: "How jain.dating handles sect" },
      "Everyone on jain.dating is Jain. Sect, diet, practice and language are optional filters in your settings. You can use them, or leave them open and decide person by person. Many members find that two people who practise in a similar way, across sects, have more in common than two people who share a label but not a lifestyle.",
    ],
  },
  {
    slug: "dating-during-paryushan",
    title: "Dating during Paryushan: a practical guide for Jain couples",
    description:
      "How to date, talk and plan meetings during Paryushan and Das Lakshan, with ideas that respect fasting, pratikraman and the spirit of the season.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readMinutes: 4,
    body: [
      "Paryushan, and Das Lakshan for Digambar Jains, is the most important time of the Jain year: days of fasting, reflection, pratikraman and forgiveness. If you've just started seeing someone, it can be unclear what's appropriate. Here is a simple approach.",
      { h: "Talk about it before it starts" },
      "Ask how the other person observes the season. Some keep full upvas, some keep ekasana or biyasana, some go to the temple every evening, and some observe more lightly. There's no right answer, only an honest one.",
      { h: "Ideas that fit the season" },
      { list: [
        "Go to a pravachan or pratikraman together and talk about it afterwards.",
        "Keep in touch with short messages rather than long calls, if one of you is fasting.",
        "Plan a meal together for the parna, the day the fast is broken.",
        "Send Micchami Dukkadam with a personal note on Samvatsari. It means more than a forwarded image.",
      ] },
      { h: "What to avoid" },
      { list: [
        "Suggesting food dates, or anything after sunset, unless you've been asked.",
        "Pressure to meet if the other person wants to keep the days quiet.",
        "Treating the season as an interruption. For many Jains it's the heart of the year.",
      ] },
      "A relationship that can make space for each other's faith from the start is a good sign. Paryushan is a natural time to find out.",
    ],
  },
  {
    slug: "jain-dating-profile-tips",
    title: "How to write a Jain dating profile people want to reply to",
    description:
      "Practical tips for photos, prompts and bios on a Jain dating app, with examples, so your profile shows your values without reading like a biodata.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readMinutes: 5,
    body: [
      "Most Jains who are new to dating apps write their profile like a biodata: height, education, job, sect, 'family-oriented'. It's accurate and it's forgettable. A good profile makes someone want to reply.",
      { h: "Photos" },
      { list: [
        "Lead with a clear, recent photo of your face, smiling, in good light.",
        "Add a full-length photo and one doing something you love.",
        "One photo with family or friends is warm. More than one makes people guess which one is you.",
        "Skip sunglasses, heavy filters and group shots as your first photo.",
      ] },
      { h: "Prompts" },
      "Prompts are where you show who you are. Be specific. 'I love travelling' tells nobody anything; 'I've done the Palitana climb three times and I'm still slower than my grandmother' starts a conversation.",
      { list: [
        "The way to win me over is… 'Remember I don't eat after sunset, and plan dinner at 6.'",
        "A Jain value I live by… 'Aparigraha. I own four shirts and zero regrets.'",
        "My ideal Sunday… 'Morning darshan, then a long walk and Jain pav bhaji with raw banana.'",
      ] },
      { h: "Talking about faith and practice" },
      "Be honest about how you practise. If you keep chauvihar, say so. If you're more relaxed, say that too. Honest profiles save everyone time and attract the right people. On jain.dating, sect, diet and practice can also be shown as profile details, so your prompts don't have to carry it all.",
      { h: "Intentions" },
      "If you're looking for marriage, it's fine to say so. Clarity is attractive. What makes it feel heavy is a profile that is only about marriage and nothing about you.",
      { h: "First messages" },
      "Reply to something specific in their profile. 'Hi' is easy to ignore; 'Wait, you also make Jain pav bhaji with raw banana?' is not.",
    ],
  },
  {
    slug: "questions-to-ask-before-marriage-jain-couples",
    title: "25 questions Jain couples should talk about before marriage",
    description:
      "The conversations Jain couples should have before getting engaged: faith and practice, food at home, family, money, careers, children and where to live.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readMinutes: 6,
    body: [
      "Compatibility on paper, the same community, similar families, is a good start. It isn't the whole story. These are the conversations that couples most often wish they'd had earlier.",
      { h: "Faith and practice" },
      { list: [
        "What does practising Jainism mean to you day to day?",
        "Do you keep chauvihar? Will we at home?",
        "How do you observe Paryushan or Das Lakshan?",
        "How often do you go to the temple, and which one?",
        "Are there practices you'd like to take up, or let go of, after marriage?",
      ] },
      { h: "Food and home" },
      { list: [
        "Will our kitchen cook root vegetables?",
        "What about eating out, and at friends' homes?",
        "How will we handle it if one of us practises more strictly than the other?",
        "Who will cook, and will we have help?",
      ] },
      { h: "Family" },
      { list: [
        "Do we want to live with either set of parents, now or later?",
        "How involved will our families be in decisions?",
        "How will we split festivals and family functions between both families?",
        "What role do you see yourself playing for your parents as they age?",
      ] },
      { h: "Careers and money" },
      { list: [
        "What are your career plans for the next five years?",
        "Will either of us join a family business?",
        "Would you move cities, or countries, for work?",
        "How will we manage money: joint, separate, or both?",
        "How do you feel about dana and giving, and how much?",
      ] },
      { h: "Children" },
      { list: [
        "Do you want children, and when?",
        "How will we raise them in the faith?",
        "Pathshala, or something else?",
        "How strict will their diet be?",
      ] },
      { h: "The two of you" },
      { list: [
        "How do you handle disagreement?",
        "What does a good weekend look like to you?",
        "What do you need from a partner that you haven't said out loud yet?",
      ] },
      "None of these needs a perfect answer. What matters is that you can talk about them honestly, and that you like the way the other person thinks. That, more than any biodata, is what compatibility looks like.",
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
