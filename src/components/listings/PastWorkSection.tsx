"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { PastWorkCard } from "@/components/listings/PastWorkCard";
import { type PastWorkItem } from "@/lib/constants";

interface PastWorkSectionProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  items: PastWorkItem[];
}

export function PastWorkSection({ eyebrow, title, description, items }: PastWorkSectionProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-past-work-card]");
      if (!cards.length) return;

      gsap.from(cards, {
        y: 40,
        opacity: 0,
        filter: "blur(8px)",
        scale: 0.96,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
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

        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <PastWorkCard key={`${item.type}-${item.location}`} item={item} />
          ))}
        </div>

        <ScrollFadeIn className="mt-12 flex justify-center">
          <Button variant="primary" href="/contact">
            Discuss Your Deal
          </Button>
        </ScrollFadeIn>
      </Container>
    </section>
  );
}
