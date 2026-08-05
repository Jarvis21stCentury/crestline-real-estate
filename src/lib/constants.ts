export const SITE = {
  name: "Raza Khan | The Khan Group",
  tagline: "Dallas-Fort Worth Real Estate. Residential. Commercial. Land.",
  description:
    "Licensed Texas Real Estate Broker serving the Dallas-Fort Worth metroplex. Residential, commercial, investment, and land transactions with broker-level judgment on every deal.",
  market: "Dallas-Fort Worth Metroplex",
  phone: "214-986-7461",
  email: "razakhan@jpar.net",
  address: "5045 Lorimar Dr, Ste 180, Plano, TX 75093",
  officePhone: "972-836-9295",
  license: "0705251",
  brokerage: "JPAR® - Dallas/Fort Worth",
};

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

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    links: [
      { label: "Commercial", href: "/commercial" },
      { label: "Residential", href: "/residential" },
      { label: "Land", href: "/land" },
      { label: "Investment", href: "/investment" },
    ],
  },
  { label: "AI Advisor", href: "/chat" },
  { label: "Tools", href: "/tools" },
  { label: "Contact", href: "/contact" },
];

export const NAV_LINKS_FLAT: NavLink[] = NAV_LINKS.flatMap((item) =>
  isNavGroup(item) ? item.links : [item]
);

export const STATS = [
  { value: "$50M+", label: "Closed in North Texas" },
  { value: "9+", label: "Years of Experience" },
  { value: "2x", label: "Circle of Excellence" },
  { value: "18+", label: "Five-Star Reviews" },
];

export const SERVICES = [
  {
    title: "Residential Sales & Buying",
    description:
      "Full-service buyer and seller representation across DFW. Broker-level pricing, negotiation, and market analysis at every price point.",
    image: "/images/residential.jpg",
  },
  {
    title: "Commercial Real Estate",
    description:
      "Retail, office, and industrial acquisitions backed by CCIM Institute credentials and deep North Texas market knowledge.",
  },
  {
    title: "Land & Development",
    description:
      "Transitional land, raw land, and subdivision development. Realtors Land Institute (RLI) credentials for rigorous site analysis.",
    image: "/images/city-aerial.jpg",
  },
  {
    title: "Investment Advisory",
    description:
      "Cap rate analysis, rental projections, and 1031 exchange coordination for investors and developers building DFW portfolios.",
  },
  {
    title: "Pricing Strategy & Valuation",
    description:
      "PSA-certified pricing using real comparable sales data. Competitive positioning and market timing on every listing.",
    image: "/images/office-interior.jpg",
  },
  {
    title: "Negotiation & Closing",
    description:
      "RENE-designated negotiator. Structured discipline from first offer to final close — protecting your interests at every step.",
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

export const FAQ_ITEMS = [
  {
    question: "What types of real estate does Raza specialize in?",
    answer:
      "Residential sales and buying, commercial real estate, land and subdivision development, and investment properties — all backed by CCIM Institute and Realtors Land Institute credentials.",
  },
  {
    question: "What areas does The Khan Group serve?",
    answer:
      "Based in Plano, Raza covers all of DFW — Collin, Denton, Dallas, and Tarrant counties. Commercial and land representation extends into Kaufman, Rockwall, and surrounding submarkets.",
  },
  {
    question: "How is a licensed broker different from a typical agent?",
    answer:
      "As a Texas Real Estate Broker (License #0705251), Raza operates at the highest licensure level in Texas — with deeper accountability, financial modeling capability, and institutional analytical frameworks applied to every deal.",
  },
  {
    question: "What credentials does Raza hold?",
    answer:
      "CCIM Institute, Realtors Land Institute (RLI), Real Estate Negotiation Expert (RENE), and Certified Pricing Strategy Advisor (PSA). JPAR Agent of the Year finalist 2023 — top 3 of 3,700+ agents. Circle of Excellence 2021 & 2022.",
  },
  {
    question: "Does Raza help with both buying and selling?",
    answer:
      "Yes. PSA-certified pricing for sellers, RENE-backed negotiation for buyers. Full-service representation from first showing to final close.",
  },
  {
    question: "How do I get started?",
    answer:
      "Call or text 214-986-7461, email razakhan@jpar.net, or use the contact form. Raza responds the same day.",
  },
];

export const TEAM = [
  {
    name: "Raza Khan",
    title: "Licensed Broker | The Khan Group",
    photo: AGENT.photo,
    bio: "Nine years of experience across residential, commercial, land, and investment transactions in the Dallas-Fort Worth metroplex. Over $50M closed in North Texas. JPAR Agent of the Year finalist 2023. Circle of Excellence 2021 & 2022. Languages: English, Hindi, Urdu.",
    specialties: [
      "Residential Sales",
      "Commercial Real Estate",
      "Land & Development",
      "Investment Advisory",
    ],
    credentials: [
      "Licensed Texas Real Estate Broker, #0705251",
      "CCIM Institute — Advanced Credentials",
      "Realtors Land Institute (RLI)",
      "RENE — Real Estate Negotiation Expert",
      "PSA — Certified Pricing Strategy Advisor",
    ],
  },
  {
    name: "Arsalan Memon",
    title: "Realtor | The Khan Group",
    photo: null,
    bio: "Realtor with The Khan Group, working alongside Raza Khan to serve buyers and sellers across the Dallas-Fort Worth metroplex.",
    specialties: [] as string[],
    credentials: [] as string[],
  },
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
      "18+ five-star reviews reflect one consistent truth: Raza acts in his clients' best interest from first showing to final close, every time.",
  },
  {
    title: "North Texas Mastery",
    description:
      "Nine years of boots-on-the-ground experience across Collin, Denton, Dallas, and Tarrant counties. Every submarket. Every cycle. Every nuance.",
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
