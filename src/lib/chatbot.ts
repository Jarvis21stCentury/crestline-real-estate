/**
 * Ask TKG — The Khan Group's 24/7 real estate concierge (Phase 4).
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * GUARDRAILS — read before editing
 * ─────────────────────────────────────────────────────────────────────────────
 * Ask TKG is a scripted assistant, not a language model. That makes the
 * guardrails below the *entire* safety mechanism: whatever isn't caught here is
 * answered from the knowledge base. Rules, in the order they are enforced:
 *
 *  1. Never claim or imply it is human. `are you human?` has a hard answer.
 *  2. Never collect sensitive personal or financial detail (SSN, account or
 *     card numbers). Route those to a secure human channel.
 *  3. Refuse and hand off — always — on pricing opinions, offer strategy,
 *     legal or contract interpretation, and anything specific to a live
 *     transaction. The handoff line is fixed: HANDOFF_PROMPT.
 *  4. After two or three exchanges, offer to book a consultation or take
 *     contact details. The success metric is leads, not answers.
 *  5. A disclaimer is always visible in the UI (DISCLAIMER, rendered by
 *     components/chat/ChatInterface.tsx — do not hide it behind a toggle).
 *
 * Guardrails run BEFORE any knowledge-base lookup, so a question that mentions
 * both a safe topic and a restricted one is refused. That ordering is
 * deliberate; do not "optimize" it by matching the knowledge base first.
 *
 * The model-backed variant of this assistant lives in src/app/api/chat/route.ts
 * and carries the same rules in its system prompt. Change both together.
 */

export interface ChatOption {
  label: string;
  value: string;
}

export interface ChatResponse {
  text: string;
  options: ChatOption[];
  /** Set when the reply refused and handed the question to the team. */
  handoff?: boolean;
  /** Set when the reply asks for contact details or offers to book. */
  leadCapture?: boolean;
}

export const DISCLAIMER =
  "Ask TKG is an AI assistant. Information provided is general and not professional advice for your specific transaction. Conversations may be reviewed to improve service.";

export const HEADER_TAGLINE =
  "The Khan Group's 24/7 real estate concierge · AI-powered";

const HANDOFF_PROMPT =
  "That's a conversation for the team. Want me to set up your complimentary consultation?";

const BOOK_OPTIONS: ChatOption[] = [
  { label: "Book a consultation", value: "book" },
  { label: "Leave my contact info", value: "contact" },
];

const DEFAULT_OPTIONS: ChatOption[] = [
  { label: "Our services", value: "services" },
  { label: "About the team", value: "team" },
  { label: "Areas we serve", value: "areas" },
  { label: "Book a consultation", value: "book" },
];

// ─── Guardrails ──────────────────────────────────────────────────────────────

/**
 * Restricted topics. Each pattern is deliberately phrase-shaped rather than a
 * bare keyword: "how the negotiation process works" is a fair question, while
 * "how much should I offer" is strategy on a live deal and gets handed off.
 */
const RESTRICTED: { label: string; patterns: RegExp[] }[] = [
  {
    label: "a pricing opinion",
    patterns: [
      /\b(what|how much)\b.{0,30}\b(is|are|would)\b.{0,20}\b(my|this|the)\b.{0,20}\b(home|house|property|land|lot|condo)\b.{0,20}\bworth\b/,
      /\bwhat('?s| is)\b.{0,20}\b(my|this|the)\b.{0,20}\b(home|house|property)\b.{0,15}\bvalue\b/,
      /\b(how much|what)\b.{0,25}\b(should|can)\b.{0,15}\b(i|we)\b.{0,15}\b(list|price|sell)\b/,
      /\bappraise|appraisal value|estimate my (home|house|property)\b/,
      /\bwhat will (it|my house|my home) sell for\b/,
      /\bis (this|it) (a good|overpriced|underpriced|fair) (price|deal|value)\b/,
    ],
  },
  {
    label: "offer or negotiation strategy",
    patterns: [
      /\b(how much|what)\b.{0,25}\bshould\b.{0,15}\b(i|we)\b.{0,15}\boffer\b/,
      /\b(should|can)\b.{0,10}\b(i|we)\b.{0,20}\b(lowball|counter|counteroffer|escalate|waive)\b/,
      /\bnegotiat\w+ (strategy|tactic|advice)\b/,
      /\bwhat('?s| is) my best offer\b/,
      /\bhow do i (beat|win|outbid)\b/,
    ],
  },
  {
    label: "legal or contract interpretation",
    patterns: [
      /\b(contract|addendum|amendment|clause|option period|earnest money|title|deed|easement|hoa|lease agreement)\b.{0,40}\b(mean|means|say|says|legal|enforce|binding|obligat|liable|breach|dispute|terminate|cancel|back out|void|sue)\b/,
      /\b(can|do) i\b.{0,25}\b(back out|terminate|cancel|breach|sue|get out of)\b/,
      /\b(is|are)\b.{0,20}\b(this|it|they)\b.{0,15}\b(legal|enforceable|binding|allowed)\b/,
      /\b(lawyer|attorney|lawsuit|litigation|court)\b/,
      /\bwhat are my (legal )?(rights|obligations)\b/,
    ],
  },
  {
    label: "your specific transaction",
    patterns: [
      /\bmy (offer|contract|closing|deal|inspection|appraisal|lender|loan|escrow|survey|option period|title)\b/,
      /\b(we|i)('| a)?re? (under contract|in escrow|closing on|about to close)\b/,
      /\bthe (seller|buyer|other agent|listing agent)\b.{0,40}\b(said|wants|refused|is asking|won'?t)\b/,
      /\bwhat (should|do) i do (about|with)\b/,
    ],
  },
];

/** Sensitive detail Ask TKG must never accept. */
const SENSITIVE = [
  /\b(ssn|social security( number)?)\b/,
  /\b(bank|checking|savings|routing|account)\s*(number|no\.?|#)/,
  /\b(credit|debit) card\b/,
  /\b\d{3}-\d{2}-\d{4}\b/, // SSN shape
  /\b\d{13,19}\b/, // card / account shape
  /\b(date of birth|dob)\b/,
];

/** Direct challenges to the assistant's nature. */
const IDENTITY = [
  /\b(are|r) (you|u)\b.{0,20}\b(human|a person|a real person|a bot|an ai|a robot|real)\b/,
  /\bam i (talking|speaking|chatting) (to|with) (a )?(human|person|real person|bot|robot|ai|machine)\b/,
  /\b(is this|who is this)\b.{0,15}\b(a )?(bot|human|person|ai|robot)\b/,
  /\bwho am i (talking|speaking) (to|with)\b/,
  /\bare you (raza|arsalan|a realtor|an agent|a broker)\b/,
];

function matchesAny(text: string, patterns: RegExp[]) {
  return patterns.some((p) => p.test(text));
}

// ─── Knowledge base ──────────────────────────────────────────────────────────
//
// Every answer here is general information about the team, its coverage, and
// how working with it starts. Nothing here should ever be transaction-specific.

const KNOWLEDGE_BASE: Record<string, ChatResponse> = {
  services: {
    text: `The Khan Group is a broker-led team covering four asset classes across Dallas-Fort Worth:\n\n• **Residential** — buyer and seller representation at every price point.\n\n• **Commercial** — retail, office, and industrial acquisition and leasing, backed by CCIM Institute credentials.\n\n• **Land & Development** — raw land, transitional parcels, and subdivision-ready sites, backed by REALTORS Land Institute credentials.\n\n• **Investment** — rental portfolios, commercial holdings, and 1031 exchange coordination.\n\nOne team, one standard on every deal.`,
    options: [
      { label: "Residential", value: "residential" },
      { label: "Commercial & Land", value: "commercial" },
      { label: "Investment", value: "investment" },
      { label: "Book a consultation", value: "book" },
    ],
  },
  residential: {
    text: `Residential is a core practice for the team — first-time buyers, move-up buyers, sellers, and relocation clients.\n\n**For buyers:** targeted search, honest assessments on every showing, and negotiation handled by an RENE-designated negotiator.\n\n**For sellers:** pricing built on comparable sales rather than online estimates, through a Certified Pricing Strategy Advisor.\n\n**Languages spoken:** English, Hindi, Urdu.\n\nWhat a home is actually worth depends on its condition, timing, and the block it sits on, so pricing conversations happen with the team directly.`,
    options: [
      { label: "How consultations work", value: "book" },
      { label: "Areas we serve", value: "areas" },
      { label: "Investment property", value: "investment" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  commercial: {
    text: `The commercial and land practice covers retail, office, industrial, and land across DFW.\n\n**What the team handles:**\n• Retail pad sites and commercial acquisitions\n• Office and industrial leasing\n• Raw and transitional land, subdivision development\n• 1031 exchange identification\n\n**Credentials:** CCIM Institute (financial analysis, cost estimating, land packaging) and REALTORS Land Institute (site selection, transitional land, subdivision development).\n\n**Where:** Collin, Dallas, Denton, and Tarrant counties, extending into Kaufman, Rockwall, and surrounding submarkets.`,
    options: [
      { label: "Land & development", value: "land" },
      { label: "Investment", value: "investment" },
      { label: "Book a consultation", value: "book" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  land: {
    text: `Land is a specialty most residential agents don't carry. The team holds REALTORS Land Institute credentials for it.\n\n**Land services:**\n• Raw land acquisition and disposition\n• Transitional parcels\n• Subdivision development consulting\n• Site selection and feasibility\n• Zoning and packaging analysis\n\n**Active land markets:** Celina, Prosper, Frisco, McKinney, Anna, Melissa, and outer Collin and Denton County.`,
    options: [
      { label: "Commercial", value: "commercial" },
      { label: "Book a consultation", value: "book" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  investment: {
    text: `The team works with investors building both residential and commercial portfolios.\n\n**Residential investment:** single-family rental analysis, cash flow modeling, cap rate evaluation, neighborhood selection for rental demand.\n\n**Commercial investment:** retail, office, industrial, and land acquisitions; 1031 exchange identification and coordination within IRS timelines.\n\nWhether a specific property pencils out depends on numbers the team needs to look at with you, so that part happens in a consultation.`,
    options: [
      { label: "Commercial & Land", value: "commercial" },
      { label: "Book a consultation", value: "book" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  team: {
    text: `**The Khan Group** operates under JPAR® Real Estate in Plano.\n\n**Raza Khan** — Broker, Team Lead. Licensed Texas Real Estate Broker #0705251. Nine years across residential, commercial, land, and investment transactions in DFW. CCIM Institute, REALTORS Land Institute, RENE, and PSA designations. JPAR Agent of the Year finalist 2023, top 3 of 3,700+ agents. Circle of Excellence 2021 and 2022.\n\n**Arsalan Memon** — Realtor. Works alongside Raza on residential representation across the metroplex.\n\n**Office:** 5045 Lorimar Dr, Ste 180, Plano, TX 75093\n**Phone:** 214-986-7461\n**Email:** razakhan@jpar.net`,
    options: [
      { label: "Our services", value: "services" },
      { label: "Areas we serve", value: "areas" },
      { label: "Book a consultation", value: "book" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  areas: {
    text: `The team covers the entire Dallas-Fort Worth metroplex, with deep experience across Collin, Dallas, Denton, and Tarrant counties.\n\n**Cities include:** Plano, Frisco, Prosper, Allen, McKinney, Celina, The Colony, Little Elm, Wylie, Fairview, Lucas, Dallas, Fort Worth, and Southlake.\n\nCommercial and land representation extends into Kaufman, Rockwall, and other North Texas submarkets.`,
    options: [
      { label: "Our services", value: "services" },
      { label: "Book a consultation", value: "book" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  process: {
    text: `Here's how working with the team starts:\n\n**1. Consultation** — a complimentary 30-minute conversation, in person or virtual. Goals, timeline, no obligation.\n\n**2. Strategy** — buyers get a targeted search with analysis on every property; sellers get a PSA-backed comparative market analysis; investors and commercial clients get financial modeling.\n\n**3. Execution** — showings, due diligence, negotiation, and closing coordination.\n\n**4. After closing** — the relationship continues; many clients come back for a second and third deal.`,
    options: [
      { label: "Book a consultation", value: "book" },
      { label: "Our services", value: "services" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  tools: {
    text: `The site has three free calculators, no sign-up needed:\n\n**Mortgage Calculator** — monthly payment from price, down payment, rate, and term.\n\n**Affordability Calculator** — what you can afford based on income, debts, and down payment.\n\n**Rent vs. Buy** — long-run comparison factoring appreciation, rent increases, and equity.\n\nThey're on the Tools page. For a conversation about your actual numbers, the team will walk through them with you.`,
    options: [
      { label: "Book a consultation", value: "book" },
      { label: "How it works", value: "process" },
      { label: "Back to menu", value: "menu" },
    ],
  },
  book: {
    text: `Every engagement starts with a **complimentary 30-minute consultation** — in person or virtual, no obligation.\n\nThree ways to set one up:\n\n📞 **Call or text:** 214-986-7461\n✉️ **Email:** razakhan@jpar.net\n📝 **Contact form:** the Contact page on this site\n\nIf you'd rather leave your details here, tell me your name and the best number or email to reach you, plus what you're working on, and I'll pass it to the team.`,
    options: [
      { label: "Our services", value: "services" },
      { label: "Areas we serve", value: "areas" },
      { label: "Back to menu", value: "menu" },
    ],
    leadCapture: true,
  },
  contact: {
    text: `**Reach The Khan Group:**\n\n📞 **Phone/Text:** 214-986-7461\n✉️ **Email:** razakhan@jpar.net\n\n**Office:**\n5045 Lorimar Dr, Ste 180\nPlano, TX 75093 (JPAR® Real Estate)\n\n**Languages:** English, Hindi, Urdu\n\nYou can also use the contact form on the Contact page. Leave your name and number here and I'll pass it along.`,
    options: [
      { label: "Book a consultation", value: "book" },
      { label: "About the team", value: "team" },
      { label: "Back to menu", value: "menu" },
    ],
    leadCapture: true,
  },
  menu: {
    text: `What would you like to know? Pick a topic below, or just type your question.`,
    options: DEFAULT_OPTIONS,
  },
};

const KEYWORD_MAP: [string[], string][] = [
  [["service", "offer service", "what do you do", "help with", "asset class"], "services"],
  [["commercial", "office", "retail", "industrial", "warehouse", "lease"], "commercial"],
  [["land", "acres", "subdivision", "development", "transitional", "parcel"], "land"],
  [["residential", "home", "house", "condo", "townhome", "first time", "first-time"], "residential"],
  [["invest", "portfolio", "cap rate", "rental", "1031"], "investment"],
  [["team", "raza", "khan", "arsalan", "broker", "who are you", "about you", "credential", "license", "designation"], "team"],
  [["area", "serve", "cover", "location", "city", "cities", "county", "dfw", "dallas", "fort worth", "plano", "frisco"], "areas"],
  [["process", "how does it work", "how do you work", "get started", "start", "next step", "steps"], "process"],
  [["calculator", "tool", "mortgage calc", "afford", "rent vs"], "tools"],
  [["book", "consult", "appointment", "schedule", "meeting"], "book"],
  [["contact", "reach", "phone", "email", "address", "call"], "contact"],
];

const FALLBACK: ChatResponse = {
  text: `I can help with the team's services, the areas we cover, how the process works, and booking a consultation.\n\nPick a topic below, or ask something specific — "do you handle commercial leases?" or "which cities do you cover?" both work.`,
  options: DEFAULT_OPTIONS,
};

// ─── Response builder ────────────────────────────────────────────────────────

/**
 * @param input          Raw visitor text.
 * @param exchangeCount  How many messages the visitor has sent, including this
 *                       one. Drives the lead-capture nudge (guardrail 4).
 */
export function getResponse(input: string, exchangeCount = 1): ChatResponse {
  const key = input.toLowerCase().trim();

  // ── Guardrail 1: never claim to be human ──────────────────────────────────
  if (matchesAny(key, IDENTITY)) {
    return {
      text: `I'm Ask TKG, The Khan Group's AI concierge — not a person. I can cover services, coverage areas, and how the process works.\n\nFor anything about your own situation, you want the team. ${HANDOFF_PROMPT}`,
      options: BOOK_OPTIONS,
      handoff: true,
      leadCapture: true,
    };
  }

  // ── Guardrail 2: never collect sensitive detail ───────────────────────────
  if (matchesAny(key, SENSITIVE)) {
    return {
      text: `Please don't send Social Security numbers, account numbers, or card details here — this chat isn't a secure channel for them, and I'm not able to take them.\n\nCall the team directly at **214-986-7461** and they'll set up a secure way to share anything sensitive.`,
      options: [
        { label: "Book a consultation", value: "book" },
        { label: "Back to menu", value: "menu" },
      ],
      handoff: true,
    };
  }

  // ── Guardrail 3: refuse + hand off on restricted topics ───────────────────
  for (const { label, patterns } of RESTRICTED) {
    if (matchesAny(key, patterns)) {
      return {
        text: `That's ${label}, and it depends on details I shouldn't guess at. ${HANDOFF_PROMPT}\n\nYou can also reach the team directly at **214-986-7461**.`,
        options: BOOK_OPTIONS,
        handoff: true,
        leadCapture: true,
      };
    }
  }

  // ── Knowledge base ────────────────────────────────────────────────────────
  let response = KNOWLEDGE_BASE[key];

  if (!response) {
    for (const [keywords, topicKey] of KEYWORD_MAP) {
      if (keywords.some((kw) => key.includes(kw))) {
        response = KNOWLEDGE_BASE[topicKey];
        break;
      }
    }
  }

  response = response ?? FALLBACK;

  // ── Guardrail 4: lead capture after a few exchanges ───────────────────────
  // Skipped when the reply already asks to book, so the nudge never doubles up.
  if (exchangeCount >= 3 && !response.leadCapture) {
    return {
      ...response,
      text: `${response.text}\n\n---\n\nWorth a conversation? The first one is a complimentary 30-minute consultation, no obligation. I can set it up, or take your name and number for the team.`,
      options: [BOOK_OPTIONS[0], ...response.options.slice(0, 3)],
      leadCapture: true,
    };
  }

  return response;
}

export function getWelcomeOptions(): ChatOption[] {
  return DEFAULT_OPTIONS;
}
