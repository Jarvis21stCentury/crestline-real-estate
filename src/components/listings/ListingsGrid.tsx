"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { type Listing } from "@/lib/constants";
import { ListingCard } from "@/components/listings/ListingCard";

interface ListingsGridProps {
  listings: Listing[];
  emptyNote?: string;
}

export function ListingsGrid({ listings, emptyNote }: ListingsGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-listing-card]");
    gsap.from(cards, {
      y: 40,
      opacity: 0,
      scale: 0.96,
      stagger: 0.06,
      duration: 0.6,
      ease: "power3.out",
      immediateRender: false,
      scrollTrigger: {
        trigger: gridRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: gridRef });

  return (
    <section className="bg-bone py-24 sm:py-32">
      <Container>
        <div
          ref={gridRef}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {listings.map((listing) => (
            <ListingCard key={listing.address + listing.city} listing={listing} />
          ))}
        </div>

        {emptyNote && (
          <p className="mt-8 text-center font-body text-sm text-oxford/40">
            {emptyNote}
          </p>
        )}

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="https://razakhan.jpar.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-oxford/20 bg-white px-7 py-3
              font-bebas text-sm uppercase tracking-[0.1em] text-oxford transition-all duration-300
              hover:border-oxford hover:bg-oxford hover:text-white"
          >
            View All on JPAR
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-oxford px-7 py-3
              font-bebas text-sm uppercase tracking-[0.1em] text-white transition-all duration-300
              hover:bg-oxford/80"
          >
            Message Raza
          </a>
        </div>
      </Container>
    </section>
  );
}
