"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM } from "@/lib/constants";

export function TeamSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;

      const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-team-card]");

      gsap.from(cards, {
        scale: 0.9,
        y: 40,
        rotation: "random(-3, 3)",
        opacity: 0,
        stagger: { from: "center", each: 0.12 },
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        immediateRender: false,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: gridRef }
  );

  return (
    <section className="bg-bone py-32 sm:py-40">
      <Container>
        <SectionHeading
          eyebrow="The Team"
          title={
            <>
              <span className="font-cormorant">Experience You Can </span>
              <span className="font-playfair italic">Trust</span>
            </>
          }
          description="Nine years. $50M+ closed. A team that treats every client with institutional-grade analysis and care."
        />

        <div ref={gridRef} className="flex flex-col gap-8 max-w-5xl">
          {TEAM.map((member) => {
            const initials = member.name
              .split(" ")
              .map((part) => part[0])
              .join("");

            return (
              <div
                key={member.name}
                data-team-card
                className="flex flex-col overflow-hidden rounded-2xl border border-mercury/30 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-platinum sm:flex-row"
              >
                {/* Photo — large, off to the side on desktop, bleeding to the card edge */}
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-oxford sm:aspect-auto sm:w-72 sm:self-stretch md:w-80">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-cormorant text-6xl font-bold text-white">{initials}</span>
                    </div>
                  )}
                </div>

                {/* Bio */}
                <div className="flex-1 p-8 sm:p-10">
                  <h3 className="font-cormorant text-2xl text-oxford">{member.name}</h3>
                  <p className="mt-1 font-bebas text-sm uppercase tracking-[0.15em] text-oxford/60">
                    {member.title}
                  </p>
                  <p className="mt-4 font-body text-sm leading-relaxed text-oxford/60">
                    {member.bio}
                  </p>

                  {member.specialties.length > 0 && (
                    <div className="mt-5">
                      <p className="font-bebas text-[11px] uppercase tracking-[0.2em] text-oxford/35">
                        Specialties
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {member.specialties.map((specialty) => (
                          <span
                            key={specialty}
                            className="rounded-full border border-oxford/15 bg-oxford/5 px-3 py-1 font-body text-xs text-oxford/70"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {member.credentials.length > 0 && (
                    <div className="mt-6 border-t border-mercury/30 pt-6">
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {member.credentials.map((cred) => (
                          <li key={cred} className="flex items-start gap-2 font-body text-xs text-oxford/50">
                            <span className="mt-1 block h-1 w-1 shrink-0 rounded-full bg-mercury" />
                            {cred}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
