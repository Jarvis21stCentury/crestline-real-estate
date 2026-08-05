"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollTextReveal } from "@/components/ui/ScrollTextReveal";
import { type Offering } from "@/lib/constants";

interface OfferingsSectionProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  offerings: Offering[];
}

export function OfferingsSection({ eyebrow, title, description, offerings }: OfferingsSectionProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;

      const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-offering-card]");

      gsap.from(cards, {
        opacity: 0,
        y: 40,
        filter: "blur(10px)",
        stagger: { from: "center", each: 0.1 },
        duration: 1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: gridRef }
  );

  return (
    <section className="bg-bone py-32 sm:py-40">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2">
          {offerings.map((offering, i) => (
            <div
              key={offering.title}
              data-offering-card
              className="rounded-2xl border border-mercury/30 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-platinum sm:p-10"
            >
              <span className="font-bebas text-xs uppercase tracking-[0.2em] text-mercury">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-cormorant text-2xl text-oxford">{offering.title}</h3>
              <ScrollTextReveal className="mt-4 font-body text-sm leading-relaxed text-oxford/60">
                {offering.description}
              </ScrollTextReveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
