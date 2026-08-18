import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DISCLAIMER } from "@/lib/chatbot";

/**
 * Ask TKG feature section (task 4.3).
 *
 * Presents Ask TKG as team-built tooling and — just as importantly — states
 * plainly what it does NOT do. Consumer research shows the trust gap is around
 * bare "AI" framing; the fix is a branded name, confident plain-language
 * disclosure, and visible scope limits rather than hiding them.
 *
 * The two columns must stay in sync with the guardrails in src/lib/chatbot.ts.
 * If you change what Ask TKG refuses, change this list too.
 */
const ANSWERS = [
  "Which cities and counties the team covers",
  "How the process works, from consultation to closing",
  "General market and real estate basics",
  "Booking your complimentary consultation",
];

const HANDS_OFF = [
  "What a specific property is worth",
  "Offer and negotiation strategy",
  "Contract and legal questions",
  "Anything about a deal already in motion",
];

export function AskTkgSection() {
  return (
    <section className="bg-bone py-28 sm:py-36">
      <Container className="max-w-5xl">
        <SectionHeading
          eyebrow="Ask TKG"
          title={
            <>
              <span className="font-cormorant">A Concierge That&rsquo;s </span>
              <span className="font-bebas">ALWAYS UP</span>
            </>
          }
          description="Ask TKG is our own assistant, available on every page at any hour. It answers the groundwork questions and hands the rest to the team."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-mercury/30 bg-white p-8">
            <p className="font-bebas text-xs uppercase tracking-[0.2em] text-oxford/50">
              What it answers
            </p>
            <ul className="mt-5 space-y-3">
              {ANSWERS.map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-sm text-oxford/75">
                  <span className="mt-[7px] block h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-mercury/30 bg-white p-8">
            <p className="font-bebas text-xs uppercase tracking-[0.2em] text-oxford/50">
              What it hands to a person
            </p>
            <ul className="mt-5 space-y-3">
              {HANDS_OFF.map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-sm text-oxford/75">
                  <span className="mt-[7px] block h-1.5 w-1.5 shrink-0 rounded-full bg-oxford/25" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-mercury/30 pt-5 font-body text-sm italic leading-relaxed text-oxford/65">
              &ldquo;That&rsquo;s a conversation for the team. Want me to set up
              your complimentary consultation?&rdquo;
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2.5 rounded-full bg-oxford px-7 py-3.5 font-bebas text-sm uppercase tracking-[0.15em] text-white transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxford"
            data-cursor="pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            Open Ask TKG
          </Link>
          {/* Same disclaimer string the chat UI shows — one source, one wording. */}
          <p className="max-w-xl font-body text-xs leading-relaxed text-oxford/60">
            {DISCLAIMER}
          </p>
        </div>
      </Container>
    </section>
  );
}
