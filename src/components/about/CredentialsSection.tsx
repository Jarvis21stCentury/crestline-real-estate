"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CREDENTIALS = [
  { label: "CCIM Institute", type: "Advanced Credentials", detail: "Financial analysis, cost estimating, land packaging" },
  { label: "Realtors Land Institute (RLI)", type: "Land Specialist", detail: "Site selection, transitional land, subdivision development" },
  { label: "RENE", type: "Designation", detail: "Real Estate Negotiation Expert" },
  { label: "PSA", type: "Designation", detail: "Certified Pricing Strategy Advisor" },
  { label: "JPAR Agent of the Year Finalist", type: "Award — 2023", detail: "Top 3 of 3,700+ agents" },
  { label: "Texas Real Estate Broker", type: "License #0705251", detail: "Circle of Excellence 2021 & 2022" },
];

export function CredentialsSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;

      const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-cred-card]");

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
    <section className="bg-oxford py-32 sm:py-40">
      <Container>
        <SectionHeading
          eyebrow="Credentials & Affiliations"
          title={
            <>
              <span className="font-cormorant">Recognized </span>
              <span className="font-bebas">EXPERTISE</span>
            </>
          }
          description="Raza Khan holds the industry's most rigorous designations — applied to every transaction, residential or commercial."
          dark
        />

        <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.label}
              data-cred-card
              className="rounded-2xl border border-mercury/10 bg-oxford-light p-6 transition-all duration-300 hover:border-mercury/30"
            >
              <p className="font-bebas text-xs uppercase tracking-[0.15em] text-platinum/65">
                {cred.type}
              </p>
              <p className="mt-2 font-body font-bold text-platinum">
                {cred.label}
              </p>
              <p className="mt-1 font-body text-xs text-platinum/65">{cred.detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
