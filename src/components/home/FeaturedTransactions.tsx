"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURED_TRANSACTIONS } from "@/lib/constants";

/**
 * Featured transactions strip (task 3.3).
 *
 * "Every asset class" is a claim; closed deals across classes are the proof.
 *
 * FEATURED_TRANSACTIONS is intentionally EMPTY until Raza supplies the real
 * deal list (Appendix A #4). Do not seed it with plausible-looking sample
 * deals to make the section look finished — inventing or dramatising an
 * outcome is exactly what this section exists to avoid. While the list is
 * empty the section renders a visible awaiting-content state so nobody ships
 * it by accident.
 */
export function FeaturedTransactions() {
  const hasDeals = FEATURED_TRANSACTIONS.length > 0;

  return (
    <section className="bg-white py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Closed Deals"
          title={
            <>
              <span className="font-cormorant">Recent </span>
              <span className="font-bebas">TRANSACTIONS</span>
            </>
          }
          description="A sample of closed work across residential, commercial, land, and investment."
        />

        {hasDeals ? (
          // Grid on desktop, swipe on mobile.
          <ul className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {FEATURED_TRANSACTIONS.map((deal, i) => (
              <li
                key={`${deal.city}-${i}`}
                className="w-[80vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-mercury/30 bg-white sm:w-auto"
              >
                <div className="relative aspect-[16/10] w-full bg-oxford">
                  <Image
                    src={deal.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-bebas text-[11px] uppercase tracking-[0.15em] text-oxford">
                    {deal.assetType}
                  </span>
                </div>
                <div className="p-6">
                  <p className="font-cormorant text-xl text-oxford">{deal.city}</p>
                  <p className="mt-1 font-body text-sm text-oxford/70">{deal.outcome}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-mercury/60 bg-bone/60 p-10 text-center">
            <p className="font-bebas text-xs uppercase tracking-[0.2em] text-oxford/50">
              Awaiting content
            </p>
            <p className="mx-auto mt-3 max-w-xl font-body text-sm leading-relaxed text-oxford/70">
              This strip is built and will render as soon as the closed-deal list
              lands: city, asset type, outcome, and a photo for each of four to
              six deals. Nothing is shown until then — placeholder deals would
              misrepresent real transactions.
            </p>
            <p className="mt-4 font-body text-xs text-oxford/50">
              Owner: Raza · Appendix A item 4 · blocks task 3.3
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
