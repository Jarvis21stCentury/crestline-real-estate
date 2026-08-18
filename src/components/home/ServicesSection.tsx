"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";

/**
 * The single services section (task 2.4).
 *
 * The homepage used to say this twice — once as "Who We Serve" and again as
 * "Services", both inside the hero's scroll panels, with near-identical copy.
 * Both are gone; this is the one place the four asset classes are listed, and
 * the titles match the Services nav group and the H1 exactly.
 *
 * These are real links, which the hero panels never were. That's most of the
 * SEO value: four crawlable paths into the service pages.
 */
export function ServicesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-service-card]");

      gsap.from(cards, {
        y: 40,
        opacity: 0,
        filter: "blur(6px)",
        stagger: 0.1,
        duration: 0.8,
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
    <section className="bg-bone py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              <span className="font-cormorant">Every Asset Class, </span>
              <span className="font-bebas">ONE TEAM</span>
            </>
          }
          description="Residential, commercial, land, and investment work under one roof, with broker-level judgment on each."
        />

        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              data-service-card
              data-cursor="pointer"
              className="group flex flex-col overflow-hidden rounded-2xl border border-mercury/30 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-platinum hover:shadow-[0_16px_40px_rgba(12,30,46,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxford"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-oxford">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-cormorant text-2xl text-oxford">{service.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-oxford/70">
                  {service.description}
                </p>

                {/* The proof point — one concrete claim per card, not a slogan. */}
                <p className="mt-4 border-t border-mercury/30 pt-4 font-body text-xs leading-relaxed text-oxford/60">
                  {service.proof}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 font-bebas text-xs uppercase tracking-[0.18em] text-oxford/70 transition-colors duration-300 group-hover:text-oxford">
                  Explore
                  <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M0 4h12M9 1l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
