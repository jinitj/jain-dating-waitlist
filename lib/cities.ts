/**
 * City landing pages (/jain-dating/[slug]). Each page has its own copy so that no two pages are
 * near-duplicates. Keep claims general and true: the app opens in India first, city by city.
 */
export type CityPage = {
  slug: string;
  name: string;
  /** The value stored by the waitlist form, when the city is in its list. */
  formCity?: string;
  region: string;
  country: "India" | "United States" | "United Kingdom" | "Canada" | "United Arab Emirates" | "Singapore";
  /** Short line used in the page description and the city grid. */
  tagline: string;
  intro: string[];
  /** Neighbourhoods or places locals will recognise. */
  areas: string[];
  dateIdeas: string[];
};

export const CITY_PAGES: CityPage[] = [
  {
    slug: "mumbai",
    name: "Mumbai",
    formCity: "Mumbai",
    region: "Maharashtra",
    country: "India",
    tagline: "Gujarati, Marwari and Kutchi Jain singles from Walkeshwar to Borivali.",
    intro: [
      "Mumbai has one of the largest Jain communities anywhere, spread across Gujarati, Marwari and Kutchi families and every sect. That also makes it one of the hardest places to meet someone new: your circles overlap, everyone knows an aunty who knows your aunty, and the commute eats the evening.",
      "jain.dating gives Mumbai's Jain singles a quieter way to meet. Every member is Jain, verified and reviewed by a person before they are let in, and nobody in your contacts can see you're there.",
    ],
    areas: ["Walkeshwar and Malabar Hill", "Ghatkopar", "Borivali and Kandivali", "Mulund", "Bandra and Juhu", "Navi Mumbai"],
    dateIdeas: [
      "A sunset walk on Marine Drive, done before chauvihar.",
      "A gallery afternoon in Kala Ghoda, then Jain chaat that doesn't need negotiating.",
      "An early morning at Sanjay Gandhi National Park, with a stop at the Kanheri Caves.",
    ],
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    formCity: "Ahmedabad",
    region: "Gujarat",
    country: "India",
    tagline: "For Amdavadi Jains who would rather not meet through a biodata.",
    intro: [
      "In Ahmedabad, Jain food is the default rather than the exception, and the Hutheesing temple is a landmark, not a tourist stop. What is harder to find is a way to meet someone outside the family network without it becoming a formal proposal on the first day.",
      "jain.dating is built for exactly that. Profiles say what you value in your own words, intentions are welcome but never forced, and conversations only open when the interest is mutual.",
    ],
    areas: ["Paldi", "Navrangpura", "Satellite and Prahlad Nagar", "Bodakdev", "Vastrapur", "Gandhinagar"],
    dateIdeas: [
      "A walk along the Sabarmati Riverfront at dusk.",
      "The heritage walk through the old city pols, ending near Hutheesing.",
      "Manek Chowk on a weeknight, ordering carefully.",
    ],
  },
  {
    slug: "delhi",
    name: "Delhi NCR",
    formCity: "Delhi NCR",
    region: "Delhi, Gurugram and Noida",
    country: "India",
    tagline: "Jain singles across Delhi, Gurugram and Noida, in one place.",
    intro: [
      "Delhi's Jain community is old, from the families around the Lal Mandir in Chandni Chowk to the professionals who moved to Gurugram and Noida for work. Across a city this spread out, the chance of meeting another Jain by accident is small.",
      "jain.dating brings Jain singles across the NCR into one invite-only community, so you can meet people who already understand why you checked the menu twice.",
    ],
    areas: ["Chandni Chowk and Old Delhi", "Rohini and Pitampura", "South Delhi", "Gurugram", "Noida", "Dwarka"],
    dateIdeas: [
      "A morning at Sunder Nursery, before the heat sets in.",
      "Lodhi Garden, then a coffee in Khan Market.",
      "A walk past the Lal Mandir and through the lanes of Chandni Chowk.",
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    formCity: "Bengaluru",
    region: "Karnataka",
    country: "India",
    tagline: "Jain professionals in Bengaluru, far from home and close to each other.",
    intro: [
      "Many of Bengaluru's Jain singles came for work from Gujarat, Rajasthan or Maharashtra, and their community back home is a long flight away. Others grew up here, around Chickpet and Jayanagar, a few hours from Shravanabelagola.",
      "Either way, the usual apps make you scroll through hundreds of profiles to find someone who shares your values. On jain.dating, everyone does.",
    ],
    areas: ["Chickpet", "Jayanagar and Basavanagudi", "Koramangala and HSR Layout", "Indiranagar", "Whitefield", "Malleshwaram"],
    dateIdeas: [
      "An early walk in Cubbon Park, then breakfast.",
      "A day trip to Shravanabelagola, if you are both up for the steps.",
      "A long afternoon in a Church Street bookshop.",
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    formCity: "Pune",
    region: "Maharashtra",
    country: "India",
    tagline: "A dating app for Pune's Jain students and young professionals.",
    intro: [
      "Pune has a large Jain business community and, thanks to its colleges and IT parks, a steady stream of young Jains who moved here on their own. It is a city where you can easily go months without meeting someone who shares your faith.",
      "jain.dating is opening city by city, starting with the cities with the longest waitlists. If you're in Pune, join now and bring your friends, so Pune is early.",
    ],
    areas: ["Camp and Koregaon Park", "Kothrud", "Baner and Aundh", "Viman Nagar", "Hinjewadi", "Pimpri-Chinchwad"],
    dateIdeas: [
      "A sunrise hike up Sinhagad.",
      "A walk through the Aga Khan Palace gardens.",
      "Chai and a slow afternoon in Koregaon Park.",
    ],
  },
  {
    slug: "surat",
    name: "Surat",
    formCity: "Surat",
    region: "Gujarat",
    country: "India",
    tagline: "For Surati Jains who want to choose for themselves.",
    intro: [
      "Surat's Jain community is closely knit, and many families are connected through the diamond and textile trades. That closeness is a gift, and it can also mean that every introduction comes with a dozen people watching.",
      "jain.dating lets you meet people privately, at your own pace. Your profile is invisible to your contacts, and you decide when it is time to tell the family.",
    ],
    areas: ["Adajan", "Vesu", "Ghod Dod Road", "Piplod", "Athwalines", "Gopipura"],
    dateIdeas: [
      "An evening walk at Dumas beach.",
      "A Surti food crawl, Jain style.",
      "A quiet afternoon at the Sardar Patel Museum.",
    ],
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    formCity: "Kolkata",
    region: "West Bengal",
    country: "India",
    tagline: "Marwari and Gujarati Jain singles in Kolkata.",
    intro: [
      "Kolkata's Jain community has been part of the city for generations, from Burrabazar to the Parasnath temple in Belgachia. Today many of its young people are scattered across Salt Lake, New Town and the south of the city.",
      "jain.dating gives them a way to meet each other again, with verified profiles and no pressure to decide anything before you are ready.",
    ],
    areas: ["Burrabazar", "Alipore and Ballygunge", "Salt Lake", "New Town", "Bhowanipore", "Howrah"],
    dateIdeas: [
      "The Parasnath temple gardens in Belgachia on a quiet morning.",
      "A walk at Prinsep Ghat at sunset.",
      "College Street bookshops, then coffee.",
    ],
  },
  {
    slug: "chennai",
    name: "Chennai",
    formCity: "Chennai",
    region: "Tamil Nadu",
    country: "India",
    tagline: "Jain singles in Chennai, from Sowcarpet to OMR.",
    intro: [
      "Chennai's Jain families, many with roots in Rajasthan and Gujarat, have long been centred around Sowcarpet. Their children now work across the city, from T. Nagar to the IT corridor on OMR, and the community events that once did the introducing happen less often.",
      "jain.dating is a modern, invite-only way for Chennai's Jain singles to meet, with your values respected from the first message.",
    ],
    areas: ["Sowcarpet", "T. Nagar", "Kilpauk and Purasawalkam", "Anna Nagar", "Velachery", "OMR"],
    dateIdeas: [
      "An early walk on Besant Nagar beach.",
      "A day trip to Mahabalipuram.",
      "An evening of music during the December season.",
    ],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    formCity: "Hyderabad",
    region: "Telangana",
    country: "India",
    tagline: "Jain singles in Hyderabad and Secunderabad.",
    intro: [
      "Hyderabad's Jain community includes old business families in Secunderabad and Begum Bazaar and thousands of young professionals who moved for jobs in HITEC City. Kolanupaka, one of South India's best known Jain tirths, is a short drive away.",
      "If you're a Jain single in Hyderabad, jain.dating is the invite-only app built for you. Join the waitlist and help bring Hyderabad up the list.",
    ],
    areas: ["Secunderabad", "Begum Bazaar", "Banjara Hills and Jubilee Hills", "Gachibowli and HITEC City", "Kondapur", "Abids"],
    dateIdeas: [
      "A day trip to the Kolanupaka temple.",
      "A walk around Durgam Cheruvu at dusk.",
      "Golconda Fort in the late afternoon.",
    ],
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    formCity: "Jaipur",
    region: "Rajasthan",
    country: "India",
    tagline: "For Jaipur's Jain singles, Digambar and Shwetambar alike.",
    intro: [
      "Rajasthan is where many Jain families trace their roots, and Jaipur still has a large Jain community of its own, with temples from Sanganer to the old city. It's also a city where marriage is often a family project from the start.",
      "jain.dating gives you room to meet someone first. Family mode lets the people you trust suggest profiles when you invite them, but the choice is always yours.",
    ],
    areas: ["Johari Bazaar and the walled city", "C-Scheme", "Malviya Nagar", "Vaishali Nagar", "Mansarovar", "Sanganer"],
    dateIdeas: [
      "Sunrise at Nahargarh.",
      "A visit to the Sanganer Jain temple, then lunch.",
      "Jawahar Kala Kendra for an exhibition or a play.",
    ],
  },
  {
    slug: "indore",
    name: "Indore",
    formCity: "Indore",
    region: "Madhya Pradesh",
    country: "India",
    tagline: "Indore's Jain singles, the ones who know their way around Sarafa.",
    intro: [
      "Indore has a large and active Jain community, and its famous Kanch Mandir is one of the most visited Jain temples in Central India. Introductions here usually come through family and community networks.",
      "jain.dating adds a modern, private option: verified Jain singles, reviewed by a person, meeting on their own terms.",
    ],
    areas: ["Itwaria Bazaar", "Vijay Nagar", "Palasia", "Rajendra Nagar", "Sudama Nagar", "Bhawarkua"],
    dateIdeas: [
      "A night at Sarafa Bazaar, ordering Jain carefully.",
      "A morning visit to the Kanch Mandir.",
      "A drive out to Patalpani at the end of the monsoon.",
    ],
  },
  {
    slug: "rajkot",
    name: "Rajkot",
    formCity: "Rajkot",
    region: "Gujarat",
    country: "India",
    tagline: "A dating app for Rajkot's Jain singles.",
    intro: [
      "Rajkot is a proud Saurashtra city with deep Jain roots, and Palitana and Girnar are within reach for a weekend. Its young Jains increasingly study and work further afield, which makes meeting someone from home harder than it used to be.",
      "jain.dating lets Rajkot's Jain singles meet each other, and Jains in other Gujarat cities, in one trusted place.",
    ],
    areas: ["Kalavad Road", "Race Course", "University Road", "Yagnik Road", "Raiya Road", "150 Feet Ring Road"],
    dateIdeas: [
      "An evening at Aji Dam garden.",
      "A weekend yatra to Palitana together, once you're both ready for that conversation.",
      "Gathiya and chai, the Rajkot way.",
    ],
  },
  {
    slug: "vadodara",
    name: "Vadodara",
    formCity: "Vadodara",
    region: "Gujarat",
    country: "India",
    tagline: "Jain singles in Vadodara, invite-only.",
    intro: [
      "Vadodara's Jain community spans the old city and the newer neighbourhoods around Alkapuri and Akota, with a large student population at MSU. It's big enough to have choices and small enough that everyone seems to know everyone.",
      "On jain.dating your profile stays invisible to your contacts, so you can meet people without the whole city hearing about it.",
    ],
    areas: ["Alkapuri", "Akota", "Old City and Mandvi", "Karelibaug", "Gotri", "Manjalpur"],
    dateIdeas: [
      "An afternoon at Laxmi Vilas Palace.",
      "A walk in Sayaji Baug.",
      "A trip to Pavagadh and Champaner.",
    ],
  },
  {
    slug: "nagpur",
    name: "Nagpur",
    formCity: "Nagpur",
    region: "Maharashtra",
    country: "India",
    tagline: "Jain singles in Nagpur and Vidarbha.",
    intro: [
      "Nagpur and the wider Vidarbha region have a long-established Jain community, both Digambar and Shwetambar. For young Jains here, the pool of people to meet through family alone can feel small.",
      "jain.dating connects Nagpur's Jain singles with each other and, as we grow, with Jains across Maharashtra.",
    ],
    areas: ["Itwari", "Dharampeth", "Civil Lines", "Sadar", "Manish Nagar", "Ramdaspeth"],
    dateIdeas: [
      "An evening walk at Futala Lake.",
      "Ambazari garden on a winter morning.",
      "Orange season, at any café that will make you a fresh juice.",
    ],
  },
  // Diaspora: not open yet. These pages say so plainly and invite people to register interest.
  {
    slug: "new-jersey",
    name: "New Jersey and New York",
    region: "Tri-state area",
    country: "United States",
    tagline: "For NRI Jains in the tri-state area. We're coming, and your sign-ups decide when.",
    intro: [
      "The New York and New Jersey area is home to one of the biggest Jain communities outside India, with active temples and Jain centres across the region. Even so, young Jains here say the same thing: the only Jains they meet are the ones they grew up with.",
      "jain.dating is opening in India first. If you live in the tri-state area, join the waitlist and choose 'Somewhere else' as your city. Every sign-up tells us where to open next.",
    ],
    areas: ["Edison and Central Jersey", "North Jersey", "Manhattan and Queens", "Long Island", "Westchester", "Philadelphia"],
    dateIdeas: [
      "A walk on the High Line.",
      "A fall drive up the Hudson Valley.",
      "Jain-friendly Gujarati thali on Oak Tree Road.",
    ],
  },
  {
    slug: "bay-area",
    name: "the Bay Area",
    region: "California",
    country: "United States",
    tagline: "Jain singles in San Francisco, the South Bay and the East Bay.",
    intro: [
      "The Bay Area has a large Jain community, centred on the Jain Center of Northern California in Milpitas, and thousands of Jain engineers and founders in their twenties and thirties. Most of them have tried the mainstream apps and found very few Jains there.",
      "jain.dating is opening in India first. Join the waitlist from the Bay Area, choose 'Somewhere else' as your city, and help bring us to California sooner.",
    ],
    areas: ["Milpitas and San José", "Fremont", "Sunnyvale and Mountain View", "San Francisco", "East Bay", "Peninsula"],
    dateIdeas: [
      "A morning hike at Mission Peak.",
      "A walk at Crissy Field with a Golden Gate view.",
      "A Saturday at a farmers' market, reading every label together.",
    ],
  },
  {
    slug: "london",
    name: "London",
    region: "England",
    country: "United Kingdom",
    tagline: "For British Jains in London and Leicester.",
    intro: [
      "Britain's Jain community, much of it with roots in Gujarat and East Africa, is concentrated in London and Leicester, with the Oshwal Centre in Potters Bar as one of its best-known landmarks. Young British Jains often grow up with a strong community and very few ways to meet beyond it.",
      "jain.dating is opening in India first. If you're in the UK, join the waitlist, choose 'Somewhere else' as your city, and tell your friends. The longest lists get us first.",
    ],
    areas: ["Harrow and Wembley", "Edgware and Stanmore", "Kenton", "Potters Bar", "Leicester", "Central London"],
    dateIdeas: [
      "A walk on Primrose Hill.",
      "An afternoon at the British Museum.",
      "A Gujarati thali in Wembley, Jain on request.",
    ],
  },
  {
    slug: "toronto",
    name: "Toronto",
    region: "Ontario",
    country: "Canada",
    tagline: "Jain singles in Toronto and the GTA.",
    intro: [
      "The Greater Toronto Area has a growing Jain community, with families who arrived from India, East Africa and the UK. For young Jains here, the community is close but the dating pool is small.",
      "jain.dating is opening in India first. Join from Toronto, choose 'Somewhere else' as your city, and help us decide where to go next.",
    ],
    areas: ["Mississauga", "Brampton", "Scarborough", "Markham", "Downtown Toronto", "Oakville"],
    dateIdeas: [
      "A walk along the Toronto Islands.",
      "Fall colours on the Bruce Trail.",
      "Gerrard India Bazaar, menus checked twice.",
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    region: "UAE",
    country: "United Arab Emirates",
    tagline: "For Jain singles in Dubai and across the UAE.",
    intro: [
      "Dubai has a sizeable Jain community, much of it Gujarati and in business. Many young Jains here grew up between the UAE and India, and their families are often looking for matches in both.",
      "jain.dating is opening in India first. Join from Dubai, choose 'Somewhere else' as your city, and help bring us to the Gulf.",
    ],
    areas: ["Bur Dubai and Karama", "Downtown Dubai", "Dubai Marina", "Jumeirah Lake Towers", "Sharjah", "Abu Dhabi"],
    dateIdeas: [
      "An early evening walk along the Dubai Creek.",
      "Al Fahidi heritage district, then karak chai.",
      "A desert sunrise, before it gets hot.",
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "Singapore",
    country: "Singapore",
    tagline: "Jain singles in Singapore.",
    intro: [
      "Singapore's Jain community is small, active and well organised, and many of its young members work in finance and technology. The city is tiny, but meeting another Jain single can still take years.",
      "jain.dating is opening in India first. Join from Singapore, choose 'Somewhere else' as your city, and tell us you're waiting.",
    ],
    areas: ["Little India", "Tanjong Pagar", "Holland Village", "Novena", "Bukit Timah", "East Coast"],
    dateIdeas: [
      "An early walk in the Botanic Gardens.",
      "The Southern Ridges trail.",
      "A Jain thali in Little India.",
    ],
  },
];

export const INDIA_CITIES = CITY_PAGES.filter((c) => c.country === "India");
export const ABROAD_CITIES = CITY_PAGES.filter((c) => c.country !== "India");
export const cityBySlug = (slug: string) => CITY_PAGES.find((c) => c.slug === slug);
