"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { type Listing } from "@/lib/constants";
import { ListingCard } from "@/components/listings/ListingCard";
import { AnimatedDivider } from "@/components/ui/AnimatedDivider";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { Button } from "@/components/ui/Button";

interface ListingsGridProps {
  listings: Listing[];
  emptyNote?: string;
}

export function ListingsGrid({ listings, emptyNote }: ListingsGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-listing-card]");
    if (!cards.length) return;

    // Single ScrollTrigger — function-based x/y drives directional column convergence:
    // left column slides from -60px, center from below 60px, right from +60px
    gsap.from(cards, {
      x: (_i: number, el: HTMLElement) => {
        const col = Array.from(cards).indexOf(el) % 3;
        return col === 0 ? -60 : col === 2 ? 60 : 0;
      },
      y: (_i: number, el: HTMLElement) => {
        const col = Array.from(cards).indexOf(el) % 3;
        return col === 1 ? 60 : 30;
      },
      opacity: 0,
      filter: "blur(8px)",
      scale: 0.94,
      stagger: 0.07,
      duration: 0.9,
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
        {/* Count header + divider */}
        <div className="mb-10 flex items-center justify-between">
          <p className="font-bebas text-xs uppercase tracking-[0.2em] text-oxford/40">
            {listings.length} {listings.length === 1 ? "Property" : "Properties"}
          </p>
          <div className="ml-6 flex-1">
            <AnimatedDivider />
          </div>
        </div>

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
        <ScrollFadeIn className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <Button
            variant="secondary"
            href="https://razakhan.jpar.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            View All on JPAR
          </Button>
          <Button variant="primary" href="/contact">
            Book a Consultation
          </Button>
        </ScrollFadeIn>
      </Container>
    </section>
  );
}
