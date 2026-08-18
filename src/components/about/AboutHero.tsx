"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";

/**
 * About page header (Phase 5).
 *
 * The H1 is "The Team Behind Your Deal" — it replaces "Meet Raza Khan", which
 * read solo on what is a team brand, and it deliberately echoes the homepage
 * tagline "Your Deal. Our Expertise." Approved copy (Appendix B): don't reword.
 *
 * The opening paragraph below it is pre-approved DRAFT COPY. Paste-as-is;
 * Raza gives a final read before launch.
 */
export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!headlineRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { clipPath: "inset(0 100% 0 0)", opacity: 0 },
          { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 0.8, ease: "power2.out" },
          0.2
        );
      }

      const split = SplitText.create(headlineRef.current, { type: "chars,words" });
      tl.from(split.chars, {
        y: 80,
        opacity: 0,
        filter: "blur(12px)",
        stagger: 0.025,
        duration: 1.2,
      }, 0.4);

      if (descRef.current) {
        tl.from(descRef.current, {
          opacity: 0, filter: "blur(8px)", y: 30, duration: 1, ease: "power3.out",
        }, "-=0.6");
      }

      return () => split.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-oxford pb-28 pt-44 sm:pb-36 sm:pt-52">
      <Container>
        <p ref={eyebrowRef} className="mb-4 font-bebas text-sm uppercase tracking-[0.2em] text-mercury">
          About The Khan Group
        </p>
        <h1
          ref={headlineRef}
          className="max-w-3xl text-4xl leading-tight text-platinum sm:text-5xl md:text-6xl lg:text-7xl"
          style={{ viewTransitionName: "page-title" }}
        >
          <span className="font-cormorant">The Team Behind </span>
          <span className="font-bebas">YOUR DEAL</span>
        </h1>
        <p ref={descRef} className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-mercury">
          The Khan Group is a broker-led real estate team serving the entire
          Dallas-Fort Worth metroplex under JPAR&reg; Real Estate. From first
          homes to commercial portfolios, land, and development, we bring one
          standard to every asset class: broker-level judgment on every deal,
          backed by modern tools built for our clients.
        </p>
      </Container>
    </section>
  );
}
