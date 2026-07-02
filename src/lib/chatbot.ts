export interface ChatOption {
  label: string;
  value: string;
}

export interface ChatResponse {
  text: string;
  options: ChatOption[];
}

const DEFAULT_OPTIONS: ChatOption[] = [
  { label: "Raza's Services", value: "services" },
  { label: "About Raza", value: "team" },
  { label: "DFW Market", value: "market" },
  { label: "Getting Started", value: "getting-started" },
];

const KNOWLEDGE_BASE: Record<string, ChatResponse> = {
  services: {
    text: `Raza Khan offers a full-spectrum real estate practice across the Dallas-Fort Worth metroplex:\n\n• **Residential Sales & Buying** — First-time buyers, move-up buyers, sellers. Data-driven pricing and negotiation on every deal.\n\n• **Commercial Real Estate** — Retail, office, and industrial acquisitions and leasing. CCIM Institute credentials applied to every commercial engagement.\n\n• **Land & Development** — Transitional land, raw land, subdivision development. Realtors Land Institute (RLI) credentials for rigorous site analysis.\n\n• **Investment Advisory** — Rental portfolios, cap rate analysis, 1031 exchange coordination. Cross-disciplinary insight on every opportunity.\n\n• **Pricing Strategy** — As a Certified Pricing Strategy Advisor (PSA), Raza uses comparable sales and market data to price and negotiate with precision.\n\n• **Negotiation** — Real Estate Negotiation Expert (RENE) designation. Structured negotiation discipline from first offer to final close.`,
    options: [
      { label: "Residential", value: "residential" },
      { label: "Commercial & Land", value: "commercial" },
      { label: "Investment", value: "investment" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  commercial: {
    text: `Raza's commercial practice covers retail, office, industrial, and land transactions across the Dallas-Fort Worth metroplex.\n\n**What Raza handles:**\n• Retail pad sites and commercial acquisitions\n• Office and industrial leasing\n• Land packaging and transitional parcels\n• Commercial investment properties\n• 1031 exchange identification\n\n**Credentials:**\n• CCIM Institute — financial analysis, cost estimating, land packaging\n• Realtors Land Institute (RLI) — site selection, transitional land, subdivision development\n\n**Service Area:** Collin, Denton, Dallas, and Tarrant counties — with commercial representation extending into Kaufman, Rockwall, and surrounding submarkets.\n\nRaza brings institutional-grade underwriting to commercial transactions of every size.`,
    options: [
      { label: "Land & Development", value: "land" },
      { label: "Investment Advisory", value: "investment" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  land: {
    text: `Raza Khan is one of the few DFW agents with dedicated land credentials through the Realtors Land Institute (RLI).\n\n**Land Services:**\n• Raw land acquisition and disposition\n• Transitional land parcels\n• Subdivision development consulting\n• Site selection for commercial and residential development\n• Land packaging and zoning analysis\n\n**Where Raza works on land deals:**\nCelina, Prosper, Frisco, McKinney, Anna, Melissa, and outer Collin and Denton County — among the fastest-growing land markets in North Texas.\n\nIf you're evaluating a land parcel or development opportunity, Raza can provide analysis that most residential agents simply can't.`,
    options: [
      { label: "Commercial Services", value: "commercial" },
      { label: "Contact Raza", value: "contact" },
      { label: "Getting Started", value: "getting-started" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  residential: {
    text: `Raza works with buyers and sellers at every price point across the DFW metroplex.\n\n**For Buyers:**\n• First-time home buyers — patient guidance, step-by-step\n• Move-up buyers — strategic timing and negotiation\n• Investment property buyers — cap rate analysis, rental projections\n• Relocation clients — submarket comparisons, school districts, commute patterns\n\n**For Sellers:**\n• Certified Pricing Strategy Advisor (PSA) — data-backed pricing\n• Market positioning and presentation strategy\n• Fast-close execution — Raza has sold homes the day they were listed\n\n**Languages Spoken:** English, Hindi, Urdu\n\nRaza covers all of DFW including Plano, Carrollton, Frisco, McKinney, Dallas, Fort Worth, Arlington, Irving, and surrounding communities.`,
    options: [
      { label: "Buying Process", value: "buying" },
      { label: "Selling Process", value: "selling" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  team: {
    text: `**Raza Khan — Licensed Texas Real Estate Broker**\nThe Khan Group | JPAR® Real Estate\nLicense #0705251\n\n**Experience:**\n9 years serving clients across the Dallas-Fort Worth metroplex. Over $50M closed in North Texas.\n\n**Credentials:**\n• CCIM Institute — financial analysis, cost estimating, land packaging\n• Realtors Land Institute (RLI) — site selection, transitional land, subdivision development\n• RENE — Real Estate Negotiation Expert\n• PSA — Certified Pricing Strategy Advisor\n\n**Recognition:**\n• JPAR Agent of the Year Finalist 2023 — Top 3 of 3,700+ agents\n• Circle of Excellence 2021 & 2022\n\n**Languages:** English, Hindi, Urdu\n\n**Office:** 5045 Lorimar Dr, Ste 180, Plano, TX 75093\n**Phone:** 214-986-7461\n**Email:** razakhan@jpar.net`,
    options: [
      { label: "Raza's Services", value: "services" },
      { label: "Credentials", value: "credentials" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  credentials: {
    text: `Raza Khan holds an exceptional set of credentials for a DFW real estate broker:\n\n**Designations:**\n• **CCIM Institute** — Advanced credentials in financial analysis, cost estimating, and land packaging. One of the most rigorous designations in commercial real estate.\n• **RLI (Realtors Land Institute)** — Specialization in site selection, transitional land, and subdivision development.\n• **RENE** — Real Estate Negotiation Expert. Structured negotiation discipline on every transaction.\n• **PSA** — Certified Pricing Strategy Advisor. Data-driven pricing methodology.\n\n**License:**\n• Licensed Texas Real Estate Broker, #0705251 — the highest level of licensure in Texas.\n\n**Recognition:**\n• JPAR Agent of the Year Finalist 2023 (Top 3 of 3,700+ agents)\n• JPAR Circle of Excellence 2021 and 2022\n\n**By the Numbers:**\n• $50M+ closed in North Texas\n• 9+ years of experience\n• 18+ five-star client reviews`,
    options: [
      { label: "About Raza", value: "team" },
      { label: "Raza's Services", value: "services" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  market: {
    text: `Here's a snapshot of the Dallas-Fort Worth real estate market:\n\n**Residential Trends:**\n• DFW remains one of the top-growth metro areas in the US, driven by corporate relocations and population growth\n• Suburban communities like Frisco, McKinney, Prosper, and Celina continue to see strong demand\n• Entry-level inventory is tight; move-up and luxury segments have more options\n• Interest rate sensitivity has moderated — buyers are adapting with buydowns and adjustable-rate options\n\n**Commercial Trends:**\n• DFW's industrial and logistics market remains one of the strongest nationally\n• Suburban office sees continued absorption as companies plant flags in Collin and Denton counties\n• Retail strip centers and pad sites in growth corridors (Frisco, Prosper, Allen) are highly competitive\n\n**Land Trends:**\n• Outer Collin and Denton counties (Celina, Anna, Melissa, Northlake) are among the most active transitional land markets in Texas\n• Developer demand for shovel-ready lots is strong\n\nWant specifics on a submarket? Contact Raza directly.`,
    options: [
      { label: "DFW Residential", value: "residential-outlook" },
      { label: "DFW Commercial", value: "commercial-outlook" },
      { label: "Investment Opportunities", value: "investment" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  "commercial-outlook": {
    text: `**DFW Commercial Market Outlook:**\n\n**Industrial & Logistics:**\nDFW is a top-tier industrial market nationally. Demand remains strong across all size ranges — from last-mile urban facilities to large-format distribution. Raza has commercial credentials to evaluate these assets properly.\n\n**Office:**\nSuburban office in Collin and Denton counties is outperforming urban Dallas. Companies are establishing campuses in Frisco, Plano, and Allen. Smaller suites for professional services see steady leasing activity.\n\n**Retail:**\nGrowth corridor retail (Frisco, Prosper, Celina, McKinney) is in high demand. Pad sites near major intersections are competitive. Neighborhood anchored centers continue to perform well.\n\n**Land:**\nOuter DFW land — especially transitional parcels in Celina, Anna, and Northlake — continues to attract developer attention. Raza's RLI credentials are directly applicable to these opportunities.\n\nRaza has current commercial and land listings and can identify off-market opportunities.`,
    options: [
      { label: "DFW Residential", value: "residential-outlook" },
      { label: "Investment Advisory", value: "investment" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  "residential-outlook": {
    text: `**DFW Residential Market Outlook:**\n\n**Pricing:**\nDFW home prices have proven resilient. Entry-level and mid-range ($200K–$450K) remains competitive. The $450K–$700K range has seen more balance between buyers and sellers.\n\n**Inventory:**\nInventory has improved from historic lows but remains below long-run averages in most DFW submarkets. Well-priced homes in good condition still move quickly — Raza has sold homes the day they were listed.\n\n**Hot Submarkets:**\nFrisco, McKinney, Prosper, and Celina continue to attract buyers from across the country. South DFW markets — DeSoto, Duncanville, Lancaster — offer value for investors and first-time buyers.\n\n**Buyers:**\nWith rate sensitivity higher, Raza helps buyers evaluate buydown strategies, adjustable-rate options, and timing to maximize purchasing power.\n\n**Sellers:**\nAs a PSA-designated advisor, Raza uses real comparable data — not guesswork — to price your home for maximum return in minimum time.`,
    options: [
      { label: "Buying Process", value: "buying" },
      { label: "Selling Process", value: "selling" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  "getting-started": {
    text: `Here's how working with Raza Khan typically begins:\n\n**1. First Conversation**\nCall, text, or email Raza. He'll discuss your goals, timeline, and what you're trying to accomplish — no pressure, no obligation.\n\n**2. Strategy**\nFor buyers: a targeted property search with market analysis on every home. For sellers: a Certified Pricing Strategy Advisor-backed CMA. For investors/commercial: financial modeling and opportunity identification.\n\n**3. Execution**\nRaza handles showings, negotiations, due diligence, and closing coordination — keeping you informed at every step.\n\n**4. Ongoing Relationship**\nRaza's 18+ five-star reviews reflect long-term client relationships, not one-time transactions. Many clients have worked with him on multiple deals.\n\n**Contact Raza:**\n📞 214-986-7461\n✉️ razakhan@jpar.net\n🗣️ English, Hindi, Urdu`,
    options: [
      { label: "Residential", value: "residential" },
      { label: "Commercial & Land", value: "commercial" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  investment: {
    text: `Raza Khan works with investors building residential and commercial portfolios across DFW.\n\n**Residential Investment:**\n• Single-family rental property analysis\n• Cash flow modeling and cap rate evaluation\n• Neighborhood selection for rental demand\n• Foundation and condition assessment on investment properties\n• Multiple-property portfolio building\n\n**Commercial Investment:**\n• Retail and office acquisitions\n• Industrial and land investment\n• 1031 exchange identification and coordination\n\n**What Raza's investor clients say:**\n*"Raza was a great buyer's agent on my first residential investment property. He set up alerts with much more relevant results, walked through properties pointing out benefits and concerns, and negotiated a purchase price discount plus repair credit."* — Matt N.\n\nRaza has helped clients purchase multiple investment properties and has the commercial credentials to evaluate both residential and non-residential assets.`,
    options: [
      { label: "Commercial & Land", value: "commercial" },
      { label: "DFW Market", value: "market" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  buying: {
    text: `**Home Buying with Raza Khan:**\n\n**Step 1: Consultation**\nRaza discusses your priorities — location, size, budget, timeline. He's patient and thorough, especially with first-time buyers.\n\n**Step 2: Targeted Search**\nRaza sets up alerts calibrated to what you actually need — clients consistently note his search results are more relevant than other agents'.\n\n**Step 3: Property Tours**\nRaza tours with you and gives honest assessments — including potential issues like foundation concerns. No sugarcoating.\n\n**Step 4: Offer & Negotiation**\nAs a RENE-designated negotiator, Raza builds offers strategically. He's gotten offers accepted within hours in competitive situations.\n\n**Step 5: Closing**\nRaza manages the process end-to-end — inspections, appraisals, paperwork — and stays available for questions throughout.\n\n**Languages:** English, Hindi, Urdu\n**Available:** evenings and weekends`,
    options: [
      { label: "Residential Services", value: "residential" },
      { label: "Financial Tools", value: "tools" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  selling: {
    text: `**Selling Your Home with Raza Khan:**\n\n**Step 1: Pricing Strategy**\nAs a Certified Pricing Strategy Advisor (PSA), Raza uses real comparable sales data — not inflated estimates — to price your home for maximum return and minimum time on market.\n\n**Step 2: Preparation**\nRaza advises on which improvements deliver the best ROI and coordinates presentation to attract serious buyers.\n\n**Step 3: Marketing**\nProfessional marketing across MLS and digital channels to maximize exposure to qualified buyers.\n\n**Step 4: Negotiation**\nRaza has sold homes the day they listed at or near asking price. His RENE designation means structured, assertive negotiation on every offer.\n\n**Step 5: Closing**\nSmooth coordination of inspections, appraisals, and paperwork from contract to close.\n\n**What clients say:**\n*"He sold our house very quickly and negotiated on our new home. Amazing customer service!"* — Hannah R.`,
    options: [
      { label: "Residential Services", value: "residential" },
      { label: "DFW Market", value: "residential-outlook" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  tools: {
    text: `This site includes free financial tools to help you make informed decisions:\n\n**Mortgage Calculator** — Estimate your monthly payment based on home price, down payment, interest rate, and loan term.\n\n**Affordability Calculator** — Find out how much home you can afford based on income, debts, and down payment using standard qualifying ratios.\n\n**Rent vs. Buy Calculator** — Compare the long-term financial impact of renting versus buying, factoring in appreciation, rent increases, and equity buildup.\n\nAccess all tools from the Tools page — no sign-up required, updates in real-time.\n\nFor a deeper conversation about your numbers, Raza is happy to walk through them with you directly.`,
    options: [
      { label: "Buying Process", value: "buying" },
      { label: "Getting Started", value: "getting-started" },
      { label: "Contact Raza", value: "contact" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  contact: {
    text: `**Contact Raza Khan:**\n\n📞 **Phone/Text:** 214-986-7461\n✉️ **Email:** razakhan@jpar.net\n\n**Office:**\n5045 Lorimar Dr, Ste 180\nPlano, TX 75093\n(JPAR® — Dallas/Fort Worth)\n\n**Social:**\n• Facebook: facebook.com/razakhanre\n• Instagram: @razakhanre\n• LinkedIn: linkedin.com/in/razakhanre\n\n**Languages:** English, Hindi, Urdu\n\nYou can also fill out the contact form on the Contact page. Raza typically responds the same day.`,
    options: [
      { label: "Raza's Services", value: "services" },
      { label: "About Raza", value: "team" },
      { label: "Getting Started", value: "getting-started" },
      { label: "Back to Menu", value: "menu" },
    ],
  },
  menu: {
    text: `What would you like to know about? Choose a topic below, or type your question.`,
    options: DEFAULT_OPTIONS,
  },
};

const KEYWORD_MAP: [string[], string][] = [
  [["service", "offer", "what do you do", "help with"], "services"],
  [["commercial", "office", "retail", "industrial", "warehouse"], "commercial"],
  [["land", "lot", "acres", "subdivision", "development", "transitional"], "land"],
  [["residential", "home", "house", "condo", "townhome"], "residential"],
  [["raza", "khan", "broker", "agent", "who", "about"], "team"],
  [["credential", "certification", "license", "designation", "qualified", "ccim", "rli", "rene", "psa"], "credentials"],
  [["market", "trend", "outlook", "forecast", "dfw", "dallas", "fort worth"], "market"],
  [["invest", "portfolio", "roi", "cap rate", "return", "rental"], "investment"],
  [["lease", "leasing", "com lease", "tenant", "landlord"], "commercial"],
  [["buy", "buying", "purchase", "first home", "how to buy"], "buying"],
  [["sell", "selling", "list my home", "how to sell"], "selling"],
  [["start", "begin", "process", "how does it work", "next step"], "getting-started"],
  [["calculator", "tool", "mortgage", "afford", "rent vs"], "tools"],
  [["contact", "reach", "phone", "email", "address", "schedule", "consult", "message"], "contact"],
];

export function getResponse(input: string): ChatResponse {
  const key = input.toLowerCase().trim();

  if (KNOWLEDGE_BASE[key]) {
    return KNOWLEDGE_BASE[key];
  }

  for (const [keywords, topicKey] of KEYWORD_MAP) {
    if (keywords.some((kw) => key.includes(kw))) {
      return KNOWLEDGE_BASE[topicKey];
    }
  }

  return {
    text: `Thanks for your question! I can help you with information about Raza's services, credentials, the DFW market, the buying or selling process, and more.\n\nTry selecting one of the topics below, or ask about something specific like "commercial leasing" or "first time home buyer."`,
    options: DEFAULT_OPTIONS,
  };
}

export function getWelcomeOptions(): ChatOption[] {
  return DEFAULT_OPTIONS;
}
