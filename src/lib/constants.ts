export const SITE = {
  name: "The Khan Group",
  // TODO (Raza owes — Appendix A #3): swap in the purchased production domain,
  // then add it in Vercel > Settings > Domains and verify in Search Console.
  url: "https://thekhangroup.com",
  tagline: "Your Deal. Our Expertise.",
  // Semantic H1 for the homepage (Appendix B, approved copy — do not reword).
  h1: "Dallas-Fort Worth Real Estate Group | Residential, Commercial, Land & Investment",
  description:
    "Broker-led real estate team serving the Dallas-Fort Worth metroplex. Residential, commercial, land, and investment transactions under JPAR® Real Estate.",
  market: "Dallas-Fort Worth Metroplex",
  phone: "214-986-7461",
  email: "razakhan@jpar.net",
  address: "5045 Lorimar Dr, Ste 180, Plano, TX 75093",
  addressParts: {
    street: "5045 Lorimar Dr, Ste 180",
    city: "Plano",
    region: "TX",
    postalCode: "75093",
    country: "US",
  },
  officePhone: "972-836-9295",
  license: "0705251",
  brokerage: "JPAR® - Dallas/Fort Worth",
  parentOrganization: "JP Piccinini Real Estate Services, LLC (JPAR®)",
  counties: ["Collin County", "Dallas County", "Denton County", "Tarrant County"],
};

/**
 * TREC §531.20 requires both links on the homepage of a broker/team site,
 * readily noticeable and at a minimum 10-point font. Rendered in the Footer,
 * which appears on every page — see components/layout/Footer.tsx.
 */
export const TREC_LINKS = [
  {
    label: "Texas Real Estate Commission Information About Brokerage Services",
    // TODO (Raza owes — Appendix A #2): drop JPAR's completed IABS PDF in at
    // public/documents/IABS.pdf, same filename — no code change needed.
    // Everything we know (Raza's name, licence #0705251, JPAR, office, phone,
    // email) is already in the site; the only fields we cannot source are
    // JPAR's firm licence number and its designated broker, which is why this
    // has to be JPAR's own form rather than one we generate.
    href: "/documents/IABS.pdf",
  },
  {
    label: "Texas Real Estate Commission Consumer Protection Notice",
    href: "https://www.trec.texas.gov/forms/consumer-protection-notice",
  },
];

export const AGENT = {
  firstName: "Raza",
  lastName: "Khan",
  fullName: "Raza Khan",
  title: "The Khan Group | JPAR® Real Estate",
  license: "0705251",
  photo: "/images/team/raza-khan.jpg",
  languages: ["English", "Hindi", "Urdu"],
  social: {
    facebook: "https://www.facebook.com/razakhanre",
    instagram: "https://www.instagram.com/razakhanre",
    linkedin: "https://www.linkedin.com/in/razakhanre/",
  },
  bio: {
    intro:
      "Raza Khan is a licensed Texas Real Estate Broker and Realtor of The Khan Group at JPAR Real Estate, with nine years of experience serving clients across the Dallas-Fort Worth metroplex. His practice spans land, commercial, investment, and residential transactions, supported by advanced credentials from the CCIM Institute and the Realtors Land Institute, along with Real Estate Negotiation Expert and Certified Pricing Strategy Advisor designations.",
    whoWeServe:
      "The Khan Group works with homeowners buying their first or next home, sellers preparing to list, investors building rental and commercial portfolios, business owners searching for the right location, and developers evaluating land for subdivision or commercial use. Whether the assignment is a starter home in Carrollton, a custom build in Prosper, a retail pad site in Frisco, or a transitional land parcel in Celina, every client gets the same broker-level judgment and institutional-grade analysis.",
    approach:
      "We bring the analytical rigor of commercial and land practice — financial modeling, pricing strategy, market data, negotiation discipline — to every transaction, regardless of size or price point. Homeowners get a broker who treats their largest personal asset with the same care a developer expects on a multi-million-dollar parcel. Investors and developers get a residential-fluent partner who understands both sides of mixed-use and transitional opportunities.",
    whereWeWork:
      "Based in Plano, The Khan Group serves clients throughout Collin, Denton, Dallas, and Tarrant counties, with commercial, land, and investment representation extending into Kaufman, Rockwall, and other North Texas submarkets.",
  },
};

export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export type NavItem = NavLink | NavGroup;

export function isNavGroup(item: NavItem): item is NavGroup {
  return "links" in item;
}

// "AI Advisor" was removed from the top nav in task 4.2 — Ask TKG is reached
// through the persistent bottom-right launcher instead, with /chat remaining as
// the full-page version of the same assistant.
export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    links: [
      { label: "Residential", href: "/residential" },
      { label: "Commercial", href: "/commercial" },
      { label: "Land", href: "/land" },
      { label: "Investment", href: "/investment" },
    ],
  },
  { label: "Tools", href: "/tools" },
  { label: "Contact", href: "/contact" },
];

/** Approved CTA copy (Appendix B) — keep these strings verbatim. */
export const CTA = {
  nav: "Book a Consultation",
  navTooltip: "Complimentary 30-minute consultation",
  contact: "Schedule Your Complimentary Consultation",
  contactMicrocopy: "Complimentary 30-minute consultation · no obligation",
};

export const NAV_LINKS_FLAT: NavLink[] = NAV_LINKS.flatMap((item) =>
  isNavGroup(item) ? item.links : [item]
);

/**
 * Hero stat wall v2 (task 3.1). The sub-labels are the accuracy mechanism —
 * two of these belong to Raza individually, not the team, and a team site must
 * not present individual awards as group awards. Do not drop the sub-labels,
 * and do not reintroduce a review-count stat.
 */
export const STATS = [
  { value: "$50M+", label: "Closed Across Dallas-Fort Worth", sublabel: null },
  { value: "14+", label: "Combined Years of Industry Experience", sublabel: null },
  {
    value: "Top 3 of 3,700+",
    label: "Agents",
    sublabel: "Team Lead · JPAR Agent of the Year Finalist",
  },
  {
    value: "2×",
    label: "Circle of Excellence Awards",
    sublabel: "Earned by Team Leadership · 2021 & 2022",
  },
];

/**
 * The single services taxonomy (task 2.4). These four titles must match the
 * Services nav group and the homepage H1 exactly. The homepage previously
 * presented this concept twice with near-identical copy; there is now one
 * section, rendered by components/home/ServicesSection.tsx.
 */
export const SERVICES = [
  {
    title: "Residential",
    href: "/residential",
    description: "Buyer and seller representation at every price point across DFW.",
    proof: "PSA-certified pricing built on comparable sales, not estimates.",
    image: "/images/residential.jpg",
  },
  {
    title: "Commercial",
    href: "/commercial",
    description: "Retail, office, and industrial acquisition and leasing.",
    proof: "CCIM Institute underwriting on every commercial deal.",
    image: "/images/commercial.jpg",
  },
  {
    title: "Land & Development",
    href: "/land",
    description: "Raw land, transitional parcels, and subdivision-ready sites.",
    proof: "Realtors Land Institute credentials for site and feasibility analysis.",
    image: "/images/city-aerial.jpg",
  },
  {
    title: "Investment",
    href: "/investment",
    description: "Rental portfolios, commercial holdings, and 1031 exchanges.",
    proof: "Cap rate and cash flow modeling before you write an offer.",
    image: "/images/office-interior.jpg",
  },
];

export const WHO_WE_SERVE = [
  {
    title: "Residential Clients",
    description:
      "Broker-level analysis on every home — whether you're buying your first, selling to move up, or building a rental portfolio.",
    points: [
      "First-time and move-up home buyers",
      "Sellers with PSA-backed pricing strategy",
      "Single-family rental investors",
      "DFW relocation clients",
    ],
    image: "/images/residential.jpg",
  },
  {
    title: "Commercial & Land Clients",
    description:
      "CCIM and RLI credentials behind every retail, office, land, and investment deal — regardless of size.",
    points: [
      "Retail, office, and industrial acquisitions",
      "Land packaging and subdivision development",
      "Commercial lease and investment properties",
      "1031 exchange and portfolio repositioning",
    ],
    image: "/images/commercial.jpg",
  },
];

export interface Offering {
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface PastWorkItem {
  type: string;
  location: string;
  priceRange: string;
  description: string;
  image: string;
}

export const RESIDENTIAL_OFFERINGS: Offering[] = [
  {
    title: "First-Time & Move-Up Buyers",
    description:
      "Patient, step-by-step guidance for first-time buyers, and strategic timing and negotiation for move-up buyers.",
  },
  {
    title: "Sellers",
    description:
      "PSA-certified pricing strategy using real comparable sales data, market positioning, and fast-close execution.",
  },
  {
    title: "Investment Property Buyers",
    description:
      "Cap rate analysis and rental projections for clients building a single-family rental portfolio.",
  },
  {
    title: "Relocation Clients",
    description:
      "Submarket comparisons, school district research, and commute-pattern analysis for clients moving into DFW.",
  },
];

export const RESIDENTIAL_PROCESS: ProcessStep[] = [
  {
    title: "Consultation",
    description:
      "We discuss your priorities — location, size, budget, and timeline for buyers, or pricing goals for sellers.",
  },
  {
    title: "Strategy",
    description:
      "Buyers get a targeted property search with market analysis on every home. Sellers get a PSA-backed comparative market analysis.",
  },
  {
    title: "Execution",
    description:
      "Showings, tours, and RENE-designated negotiation — with honest, no-sugarcoating assessments along the way.",
  },
  {
    title: "Closing",
    description:
      "Inspections, appraisals, and paperwork managed end-to-end, with availability for questions throughout.",
  },
];

export const RESIDENTIAL_PAST_WORK: PastWorkItem[] = [
  {
    type: "Single-Family Home",
    location: "Frisco, TX",
    priceRange: "$500K – $600K",
    description:
      "Move-up buyer represented from search through close in a competitive multiple-offer environment.",
    image: "/images/residential.jpg",
  },
  {
    type: "Single-Family Home",
    location: "Carrollton, TX",
    priceRange: "$400K – $500K",
    description:
      "First-time buyer guided through financing, inspection, and negotiation to a successful close.",
    image: "/images/architecture.jpg",
  },
  {
    type: "Single-Family Home",
    location: "Fort Worth, TX",
    priceRange: "$350K – $450K",
    description:
      "Seller representation with PSA-backed pricing strategy resulting in a fast, near-asking sale.",
    image: "/images/city-aerial.jpg",
  },
];

export const COMMERCIAL_OFFERINGS: Offering[] = [
  {
    title: "Retail Pad Sites & Acquisitions",
    description:
      "Site selection and acquisition analysis for retail investors and owner-users across DFW growth corridors.",
  },
  {
    title: "Office & Industrial Leasing",
    description:
      "Tenant and landlord representation for office suites and industrial/warehouse space.",
  },
  {
    title: "Commercial Investment Properties",
    description:
      "Acquisition and disposition of income-producing commercial assets, backed by CCIM Institute underwriting.",
  },
  {
    title: "1031 Exchange Identification",
    description:
      "Replacement property sourcing and coordination for clients executing a like-kind exchange.",
  },
];

export const COMMERCIAL_PROCESS: ProcessStep[] = [
  {
    title: "Consultation",
    description:
      "We discuss your objectives, timeline, and asset criteria — no pressure, no obligation.",
  },
  {
    title: "Strategy",
    description:
      "Financial modeling and opportunity identification, backed by CCIM Institute-level underwriting.",
  },
  {
    title: "Execution",
    description:
      "Due diligence, negotiations, and closing coordination — keeping you informed at every step.",
  },
  {
    title: "Ongoing Relationship",
    description:
      "Continued support as your portfolio grows, not a one-time transaction.",
  },
];

export const COMMERCIAL_PAST_WORK: PastWorkItem[] = [
  {
    type: "Retail Pad Site",
    location: "Plano, TX",
    priceRange: "$1M – $2M",
    description:
      "CCIM-backed acquisition analysis supporting a retail investor's site selection.",
    image: "/images/commercial.jpg",
  },
  {
    type: "Office Suite",
    location: "Frisco, TX",
    priceRange: "$500K – $1M",
    description:
      "Lease negotiation and site evaluation for a growing professional services tenant.",
    image: "/images/office-interior.jpg",
  },
  {
    type: "Industrial / Warehouse",
    location: "Grand Prairie, TX",
    priceRange: "$750K – $1.5M",
    description:
      "Acquisition due diligence and closing coordination for an industrial buyer.",
    image: "/images/city-aerial.jpg",
  },
];

export const INVESTMENT_OFFERINGS: Offering[] = [
  {
    title: "Residential Investment",
    description:
      "Single-family rental property analysis, cash flow modeling, and cap rate evaluation.",
  },
  {
    title: "Commercial Investment",
    description:
      "Retail, office, industrial, and land investment acquisitions for portfolio diversification.",
  },
  {
    title: "1031 Exchange Coordination",
    description:
      "Replacement property identification and coordination within IRS timelines.",
  },
  {
    title: "Portfolio Building",
    description:
      "Strategy and execution across multiple acquisitions for clients building a rental or commercial portfolio.",
  },
];

export const INVESTMENT_PROCESS: ProcessStep[] = [
  {
    title: "Consultation",
    description:
      "We discuss your investment goals, target returns, and existing portfolio strategy.",
  },
  {
    title: "Strategy",
    description:
      "Financial modeling, cap rate and cash flow analysis, and opportunity identification across asset types.",
  },
  {
    title: "Execution",
    description:
      "Acquisition, due diligence, and RENE-designated negotiation on every offer.",
  },
  {
    title: "Ongoing Relationship",
    description:
      "Portfolio management support and repeat-deal partnership as your holdings grow.",
  },
];

export const INVESTMENT_PAST_WORK: PastWorkItem[] = [
  {
    type: "Single-Family Rental",
    location: "McKinney, TX",
    priceRange: "$300K – $400K",
    description:
      "Cash flow modeling and cap rate analysis supporting a client's first rental property purchase.",
    image: "/images/residential.jpg",
  },
  {
    type: "Multi-Property Portfolio",
    location: "DFW Metro",
    priceRange: "$1M+",
    description:
      "Portfolio strategy across multiple acquisitions for a repeat investor client.",
    image: "/images/architecture.jpg",
  },
  {
    type: "1031 Exchange",
    location: "Dallas, TX",
    priceRange: "$500K – $1M",
    description:
      "Exchange coordination and replacement property identification within IRS timelines.",
    image: "/images/office-interior.jpg",
  },
];

/**
 * NOT RENDERED ANYWHERE — deliberately (task 3.4).
 *
 * Restyling review text as first-party content misrepresents its source, and
 * most of these lack the attribution FTC review rules require (first name, last
 * initial, city) plus written permission from the reviewer. Reviews now come
 * from live platform embeds instead, where the platform's own branding is the
 * verification. Kept only as a reference of which clients have already spoken
 * publicly; do not render without permission on file and full attribution.
 */
export const TESTIMONIALS = [
  {
    quote:
      "Raza was a great buyer's agent on my first residential investment property. He set up alerts with much more relevant results than other agents. Most importantly, Raza was able to negotiate a financially favorable transaction with a mix of purchase price discount and repair credit.",
    name: "Matt N.",
    title: "Residential Investor, DFW",
  },
  {
    quote:
      "Raza helped us sell our home the day we listed at very close to asking price. He is hardworking, knowledgeable and above all acts with great sense of urgency. We had an amazing experience with Raza and recommend him highly.",
    name: "Suhail",
    title: "Home Seller, DFW",
  },
  {
    quote:
      "We were first timers having little to no clue on how to buy a home. Glad we came across him — he stood with us every step and was patient enough to explain things no matter how silly they seemed. He took charge and proved he would act in our best interest. Closed May 3 — amazing experience.",
    name: "Aslam",
    title: "First-Time Home Buyer",
  },
  {
    quote:
      "Raza was awesome! Very professional and knowledgeable! He worked with our busy schedules, often showing us homes in the evenings and on weekends. His expertise shined when he helped us put together an offer that was accepted a few hours later. 100% recommend!",
    name: "Anna",
    title: "Home Buyer, DFW",
  },
  {
    quote:
      "Raza knows the real estate business. He is professional, well mannered, keeps you up to date and available anytime you have questions or concerns. He sold our house very quickly and negotiated on our new home. Amazing customer service!",
    name: "Hannah R.",
    title: "Buyer & Seller, DFW",
  },
  {
    quote:
      "Probably the best realtor I've yet worked with. Raza made searching a home for me and my family 10x easier. Provided everything we needed and helped us through the process. I'm happy to say that because of him, I was able to purchase two homes.",
    name: "Rafile",
    title: "Multi-Home Buyer, DFW",
  },
  {
    quote:
      "Raza was very professional and dedicated. He showed us many houses and was always available for our queries. He helped us save a lot of money with his negotiation skills when buying our house.",
    name: "Umair",
    title: "Home Buyer, DFW",
  },
  {
    quote:
      "Mr. Khan was very friendly, polite, and professional. He cares about his clients and works hard for them. Whether you are buying or selling a home, Mr. Khan needs to be your realtor!",
    name: "David C.",
    title: "Client, DFW",
  },
  {
    quote:
      "Raza Khan is an energetic and professional realtor whose immediate goal is not just to sell you real estate — he loves to educate his buyers about the property's current and future value, estimated mortgage, and other vital components that help you make that big decision.",
    name: "Shaw",
    title: "Home Buyer, DFW",
  },
];

/**
 * Homepage FAQ (task 3.5). This is pre-approved DRAFT COPY from the review doc —
 * do not reword. The FAQPage JSON-LD in components/seo/StructuredData.tsx is
 * generated from this same array so on-page text and schema can never drift.
 */
export const FAQ_ITEMS = [
  {
    question: "Do you handle both residential and commercial real estate?",
    answer:
      "Yes. The Khan Group is a full-service team covering residential, commercial, land, and investment transactions across the Dallas-Fort Worth metroplex, led by a licensed Texas broker.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "The entire DFW metroplex, with deep experience across Collin, Dallas, Denton, and Tarrant counties, including Plano, Frisco, Prosper, Allen, McKinney, The Colony, Dallas, and Fort Worth.",
  },
  {
    question: "What makes The Khan Group different?",
    answer:
      "Broker-led representation, multi-asset capability under one team, and modern tools like Ask TKG, our 24/7 AI concierge.",
  },
  {
    question: "Do you work with first-time homebuyers?",
    answer:
      "Yes. First-time buyer representation is a core residential service, from financing preparation through closing.",
  },
  {
    question: "Can you help with land or development deals?",
    answer:
      "Yes, including raw land acquisition, feasibility, and development consulting across North Texas.",
  },
  {
    question: "Do you assist real estate investors?",
    answer:
      "Yes, from single-property rentals to commercial and portfolio strategies.",
  },
  {
    question: "How do consultations work?",
    answer:
      "Every engagement starts with a complimentary 30-minute consultation, in person or virtual. Book through the site or ask Ask TKG to set it up.",
  },
  {
    question: "Is The Khan Group part of a brokerage?",
    answer:
      "Yes. The Khan Group operates under JPAR® Real Estate, with all Texas license and disclosure information in the site footer.",
  },
];

/**
 * About-page bio cards (Phase 5). Every card carries a credential, proof, and a
 * clear scope. Asset-type chips read as focus, never as limitation — do not add
 * qualifiers like "in training".
 *
 * Fields flagged `placeholder: true` are content Raza still owes (Appendix A
 * #7 and #8). They render with a visible "Awaiting content" marker so nothing
 * fabricated ships; drop the flag once the real list arrives.
 */
export interface TeamMember {
  name: string;
  title: string;
  photo: string | null;
  license: string | null;
  designations: string[];
  practiceAreas: { items: string[]; placeholder: boolean };
  additionalServices: { items: string[]; placeholder: boolean };
  assetTypes: string[];
  bio: string;
  bioPlaceholder?: boolean;
}

export const TEAM: TeamMember[] = [
  {
    name: "Raza Khan",
    title: "Broker, Team Lead",
    photo: AGENT.photo,
    license: "0705251",
    designations: [
      "CCIM Institute",
      "REALTORS Land Institute",
      "RENE",
      "PSA",
    ],
    practiceAreas: {
      // TODO (Raza owes — Appendix A #7): confirm the 3–5 lead specialties.
      placeholder: true,
      items: [
        "Commercial acquisition and leasing",
        "Land and development",
        "Investment and 1031 exchange",
        "Residential buyer and seller representation",
      ],
    },
    additionalServices: {
      // TODO (Raza owes — Appendix A #7): confirm extended capability list.
      placeholder: true,
      items: [
        "Pricing strategy and valuation",
        "Negotiation and closing coordination",
        "Portfolio and repositioning strategy",
      ],
    },
    assetTypes: ["Residential", "Commercial", "Land", "Investment"],
    bio: "Raza Khan is a licensed Texas Real Estate Broker and the team lead of The Khan Group at JPAR® Real Estate. He has spent nine years on residential, commercial, land, and investment transactions across the Dallas-Fort Worth metroplex, with more than $50M closed in North Texas. His commercial and land credentials, from the CCIM Institute and the REALTORS Land Institute, shape how he prices and negotiates residential deals too. He was a JPAR Agent of the Year finalist in 2023, top 3 of 3,700+ agents. He works with clients in English, Hindi, and Urdu.",
  },
  {
    name: "Arsalan Memon",
    // TODO (Raza owes — Appendix A #8): Arsalan's title, bio, headshot, license number.
    title: "Realtor",
    photo: null,
    license: null,
    designations: [],
    practiceAreas: { placeholder: true, items: [] },
    additionalServices: { placeholder: true, items: [] },
    assetTypes: ["Residential"],
    bio: "Arsalan Memon works alongside Raza Khan on residential buyer and seller representation across the Dallas-Fort Worth metroplex.",
    bioPlaceholder: true,
  },
];

/**
 * Featured closed transactions (task 3.3). "Every asset class" is a claim;
 * closed deals across classes are the proof.
 *
 * TODO (Raza owes — Appendix A #4): replace with the real deal list (city,
 * asset type, outcome, photo). Never invent or dramatize an outcome — the
 * strip renders an "awaiting deal list" state while this stays empty.
 */
export interface FeaturedTransaction {
  city: string;
  assetType: "Residential" | "Commercial" | "Land" | "Investment";
  outcome: string;
  image: string;
}

export const FEATURED_TRANSACTIONS: FeaturedTransaction[] = [];

/**
 * Live review sources (task 3.4). The platform's own logo is the verification —
 * we never apply our own "verified" mark, and we never restyle copied review
 * text as first-party content.
 *
 * TODO (Raza owes — Appendix A #5): profile URLs for Google Business, Zillow,
 * and Realtor.com, plus the widget embed (Elfsight / Trustindex / native).
 */
export const REVIEW_PROFILES: { platform: string; url: string | null }[] = [
  { platform: "Google Business", url: null },
  { platform: "Zillow", url: null },
  { platform: "Realtor.com", url: null },
];

/**
 * Served cities rendered as real HTML text (task 3.6) — search engines can't
 * read map pins, so the ranking value lives in this list. These become links to
 * city pages in a later phase.
 *
 * TODO (Raza owes — Appendix A #6): confirm the final city list.
 */
export const SERVED_CITIES = [
  "Plano", "Frisco", "Prosper", "Allen", "McKinney", "Celina", "The Colony",
  "Little Elm", "Wylie", "Fairview", "Lucas", "Dallas", "Fort Worth", "Southlake",
];

export const VALUES = [
  {
    title: "Broker-Level Judgment",
    description:
      "Every client receives the analytical rigor of a licensed broker — financial modeling, market data, pricing strategy — regardless of transaction size or type.",
  },
  {
    title: "Cross-Disciplinary Depth",
    description:
      "Commercial and land expertise informs every residential deal. Residential fluency sharpens every commercial opportunity. That combination is rare and valuable.",
  },
  {
    title: "Client-First Execution",
    description:
      "We act in the client's interest from first showing to final close. Read the reviews on Google, Zillow, and Realtor.com and judge for yourself.",
  },
  {
    title: "North Texas Ground Game",
    description:
      "Work across Collin, Denton, Dallas, and Tarrant counties, in every price band and through more than one market cycle.",
  },
];

export const PROPERTY_TYPES = [
  "Residential — Buying",
  "Residential — Selling",
  "Commercial Acquisition",
  "Commercial Lease",
  "Land & Development",
  "Investment Property",
  "Other",
];

export interface Listing {
  address: string;
  city: string;
  state: string;
  zip: string;
  price: string;
  priceRaw: number;
  beds: number;
  baths: number;
  sqft: number;
  type: string;
  photo: string;
  isAgentListing?: boolean;
  badge?: string;
  url: string;
}

export const RESIDENTIAL_LISTINGS: Listing[] = [
  {
    address: "1953 Timber Oaks Drive",
    city: "Garland", state: "TX", zip: "75040",
    price: "$274,900", priceRaw: 274900,
    beds: 3, baths: 2, sqft: 1467,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21151351-1.jpg",
    isAgentListing: true,
    badge: "My Listing",
    url: "https://razakhan.jpar.com/property/37-21151351-1953-timber-oaks-drive-garland-TX-75040",
  },
  {
    address: "1604 Bennington Drive",
    city: "Carrollton", state: "TX", zip: "75007",
    price: "$449,900", priceRaw: 449900,
    beds: 3, baths: 2, sqft: 2002,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21241598-1.jpg",
    isAgentListing: true,
    badge: "My Listing",
    url: "https://razakhan.jpar.com/property/37-21241598-1604-bennington-drive-carrollton-TX-75007",
  },
  {
    address: "2933 Alliance Trail",
    city: "Haslet", state: "TX", zip: "76052",
    price: "$575,000", priceRaw: 575000,
    beds: 4, baths: 2, sqft: 2681,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21200815-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21200815-2933-alliance-trail-haslet-TX-76052",
  },
  {
    address: "4422 Republic Drive",
    city: "Frisco", state: "TX", zip: "75034",
    price: "$559,000", priceRaw: 559000,
    beds: 4, baths: 2, sqft: 2319,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21193389-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21193389-4422-republic-drive-frisco-TX-75034",
  },
  {
    address: "10521 Sandpiper Lane",
    city: "Dallas", state: "TX", zip: "75230",
    price: "$505,000", priceRaw: 505000,
    beds: 3, baths: 2, sqft: 1859,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21167797-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21167797-10521-sandpiper-lane-dallas-TX-75230",
  },
  {
    address: "720 Bridget Way",
    city: "Hurst", state: "TX", zip: "76054",
    price: "$489,999", priceRaw: 489999,
    beds: 4, baths: 2, sqft: 2381,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21222904-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21222904-720-bridget-way-hurst-TX-76054",
  },
  {
    address: "1102 Fort Worth Street",
    city: "Grand Prairie", state: "TX", zip: "75050",
    price: "$475,000", priceRaw: 475000,
    beds: 4, baths: 2, sqft: 2488,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21212013-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21212013-1102-fort-worth-street-grand-prairie-TX-75050",
  },
  {
    address: "1726 Driskell Street",
    city: "Dallas", state: "TX", zip: "75215",
    price: "$400,000", priceRaw: 400000,
    beds: 5, baths: 3, sqft: 2700,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21187193-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21187193-1726-driskell-street-dallas-TX-75215",
  },
  {
    address: "10337 Lenten Rose Street",
    city: "Fort Worth", state: "TX", zip: "76036",
    price: "$389,900", priceRaw: 389900,
    beds: 4, baths: 2, sqft: 2213,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21204330-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21204330-10337-lenten-rose-street-fort-worth-TX-76036",
  },
  {
    address: "7337 Howling Coyote Lane",
    city: "Fort Worth", state: "TX", zip: "76131",
    price: "$387,000", priceRaw: 387000,
    beds: 3, baths: 2, sqft: 2003,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21128367-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21128367-7337-howling-coyote-lane-fort-worth-TX-76131",
  },
  {
    address: "1821 Montauk Way",
    city: "DeSoto", state: "TX", zip: "75115",
    price: "$385,000", priceRaw: 385000,
    beds: 4, baths: 2, sqft: 2253,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21125305-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21125305-1821-montauk-way-desoto-TX-75115",
  },
  {
    address: "641 Lemon Drive",
    city: "Arlington", state: "TX", zip: "76018",
    price: "$352,000", priceRaw: 352000,
    beds: 4, baths: 2, sqft: 2284,
    type: "Single Family",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/21226143-1.jpg",
    url: "https://razakhan.jpar.com/property/37-21226143-641-lemon-drive-arlington-TX-76018",
  },
];

export const COMMERCIAL_LISTINGS: Listing[] = [
  {
    address: "9105 C F Hawn Freeway",
    city: "Dallas", state: "TX", zip: "75217",
    price: "$1,000,000", priceRaw: 1000000,
    beds: 0, baths: 0, sqft: 0,
    type: "Commercial",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/20549869-1.jpg",
    url: "https://razakhan.jpar.com/property/37-20549869-9105-c-f-hawn-freeway-dallas-TX-75217",
  },
  {
    address: "623 W Main Street",
    city: "Arlington", state: "TX", zip: "76010",
    price: "$400/mo", priceRaw: 400,
    beds: 0, baths: 0, sqft: 0,
    type: "Commercial Lease",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/20222840-1.jpg",
    url: "https://razakhan.jpar.com/property/37-20222840-623-w-main-street-arlington-TX-76010",
  },
];

export const LAND_LISTINGS: Listing[] = [
  {
    address: "9212 E Par View Circle",
    city: "Grand Prairie", state: "TX", zip: "75104",
    price: "$187,600", priceRaw: 187600,
    beds: 0, baths: 0, sqft: 0,
    type: "Land",
    photo: "https://d36xftgacqn2p.cloudfront.net/listingphotos37/20824681-1.jpg",
    url: "https://razakhan.jpar.com/property/37-20824681-9212-e-par-view-circle-grand-prairie-TX-75104",
  },
];

export const SERVICE_AREAS = [
  "Allen", "Anna", "Argyle", "Arlington", "Aubrey", "Bartonville", "Bedford",
  "Carrollton", "Celina", "Colleyville", "Coppell", "Dallas", "Denton County",
  "Farmers Branch", "Flower Mound", "Fort Worth", "Frisco", "Grand Prairie",
  "Highland Park", "Hurst", "Irving", "Justin", "Keller", "Lantana", "Lavon",
  "Lewisville", "Little Elm", "Lucas", "McKinney", "Melissa", "Murphy",
  "Northlake", "Plano", "Prosper", "Richardson", "Rockwall", "Rowlett",
  "Sachse", "Southlake", "Sunnyvale", "Tarrant County", "The Colony",
];
