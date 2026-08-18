"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM, type TeamMember } from "@/lib/constants";

/**
 * Team bio cards (Phase 5).
 *
 * Each card carries a credential, a proof, and a clear scope: headshot, name,
 * title, individual license number, designations, then three labelled blocks —
 * Practice Areas, Additional Services, and Asset Types Served.
 *
 * Two rules that are easy to break by accident:
 *
 *  1. Asset-type chips read as FOCUS, never as limitation. Arsalan's single
 *     "Residential" chip means residential is what he does — never annotate a
 *     chip with "in training", "learning", "limited to", or similar.
 *  2. No puffery in bios. "Expert" and "best" are out; state what someone has
 *     done and let it stand.
 *
 * Content Raza still owes renders as a visible placeholder rather than invented
 * filler — see the `placeholder` flags in TEAM.
 */

const LABELS = {
  practiceAreas: "Practice Areas",
  additionalServices: "Additional Services",
  assetTypes: "Asset Types Served",
} as const;

function Placeholder({ owner }: { owner: string }) {
  return (
    <p className="mt-2 rounded-lg border border-dashed border-mercury/60 bg-bone/70 px-3 py-2 font-body text-xs leading-relaxed text-oxford/60">
      Awaiting content from Raza — {owner}
    </p>
  );
}

function ListBlock({
  label,
  items,
  placeholder,
  owner,
}: {
  label: string;
  items: string[];
  placeholder: boolean;
  owner: string;
}) {
  return (
    <div>
      <p className="font-bebas text-[11px] uppercase tracking-[0.2em] text-oxford/45">
        {label}
      </p>
      {items.length > 0 ? (
        <ul className="mt-2 space-y-1.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 font-body text-sm text-oxford/70">
              <span className="mt-[9px] block h-1 w-1 shrink-0 rounded-full bg-mercury" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {placeholder && <Placeholder owner={owner} />}
    </div>
  );
}

function BioCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <article
      data-team-card
      className="flex flex-col overflow-hidden rounded-2xl border border-mercury/30 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-platinum sm:flex-row"
    >
      {/* Headshot — bleeds to the card edge on desktop */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-oxford sm:aspect-auto sm:w-72 sm:self-stretch md:w-80">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`${member.name}, ${member.title} at The Khan Group`}
            fill
            sizes="(min-width: 768px) 20rem, (min-width: 640px) 18rem, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="font-cormorant text-6xl font-bold text-white">{initials}</span>
            {/* TODO (Raza owes — Appendix A #8): Arsalan's headshot. */}
            <span className="font-body text-[11px] leading-relaxed text-platinum/70">
              Headshot to come
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 p-8 sm:p-10">
        <h3 className="font-cormorant text-2xl text-oxford">{member.name}</h3>
        <p className="mt-1 font-bebas text-sm uppercase tracking-[0.15em] text-oxford/65">
          {member.title}
        </p>

        {/* Individual license number — required per agent, never the team's. */}
        <p className="mt-2 font-body text-xs text-oxford/60">
          {member.license ? (
            <>Texas Real Estate License #{member.license}</>
          ) : (
            <span className="rounded border border-dashed border-mercury/60 px-2 py-0.5">
              License number to come
            </span>
          )}
        </p>

        {member.designations.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {member.designations.map((designation) => (
              <span
                key={designation}
                className="rounded-full border border-gold/40 bg-gold/[0.07] px-3 py-1 font-body text-xs text-oxford/75"
              >
                {designation}
              </span>
            ))}
          </div>
        )}

        <p className="mt-5 font-body text-sm leading-relaxed text-oxford/70">
          {member.bio}
        </p>
        {member.bioPlaceholder && <Placeholder owner="full bio, Appendix A item 8" />}

        <div className="mt-6 grid gap-6 border-t border-mercury/30 pt-6 sm:grid-cols-2">
          <ListBlock
            label={LABELS.practiceAreas}
            items={member.practiceAreas.items}
            placeholder={member.practiceAreas.placeholder}
            owner="confirm lead specialties, Appendix A item 7"
          />
          <ListBlock
            label={LABELS.additionalServices}
            items={member.additionalServices.items}
            placeholder={member.additionalServices.placeholder}
            owner="confirm extended services, Appendix A item 7"
          />
        </div>

        <div className="mt-6">
          <p className="font-bebas text-[11px] uppercase tracking-[0.2em] text-oxford/45">
            {LABELS.assetTypes}
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {member.assetTypes.map((type) => (
              <li
                key={type}
                className="rounded-full border border-oxford/15 bg-oxford/[0.04] px-3 py-1 font-body text-xs text-oxford/75"
              >
                {type}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function TeamSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;

      const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-team-card]");

      gsap.from(cards, {
        y: 40,
        opacity: 0,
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
    <section className="bg-bone py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="The Team"
          title={
            <>
              <span className="font-cormorant">Who You&rsquo;ll </span>
              <span className="font-playfair italic">Work With</span>
            </>
          }
        />

        <div ref={gridRef} className="flex max-w-5xl flex-col gap-8">
          {TEAM.map((member) => (
            <BioCard key={member.name} member={member} />
          ))}
        </div>
      </Container>
    </section>
  );
}
