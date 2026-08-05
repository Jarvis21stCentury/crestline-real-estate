"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollTextReveal } from "@/components/ui/ScrollTextReveal";
import { type ProcessStep } from "@/lib/constants";

interface ProcessSectionProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  steps: ProcessStep[];
}

export function ProcessSection({ eyebrow, title, description, steps }: ProcessSectionProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;

      const items = gridRef.current.querySelectorAll<HTMLElement>("[data-process-step]");

      gsap.from(items, {
        opacity: 0,
        y: 30,
        filter: "blur(6px)",
        stagger: 0.12,
        duration: 0.9,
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
    <section className="bg-white py-32 sm:py-40">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div ref={gridRef} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} data-process-step>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-mercury/40">
                <span className="font-bebas text-sm text-oxford/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-cormorant text-xl text-oxford">{step.title}</h3>
              <ScrollTextReveal className="mt-3 font-body text-sm leading-relaxed text-oxford/60">
                {step.description}
              </ScrollTextReveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
