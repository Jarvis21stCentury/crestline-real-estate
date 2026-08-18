"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";

interface AnimatedPageHeaderProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine2Italic?: boolean;
  subtitle: string;
}

export function AnimatedPageHeader({
  eyebrow,
  titleLine1,
  titleLine2,
  titleLine2Italic = true,
  subtitle,
}: AnimatedPageHeaderProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const eyebrowEl = sectionRef.current.querySelector<HTMLElement>("[data-ph-eyebrow]");
      const line1El = sectionRef.current.querySelector<HTMLElement>("[data-ph-line1]");
      const line2El = sectionRef.current.querySelector<HTMLElement>("[data-ph-line2]");
      const subtitleEl = sectionRef.current.querySelector<HTMLElement>("[data-ph-subtitle]");
      const dividerEl = sectionRef.current.querySelector<HTMLElement>("[data-ph-divider]");

      if (!eyebrowEl || !line1El || !line2El || !subtitleEl || !dividerEl) return;

      const split1 = SplitText.create(line1El, { type: "chars,words" });
      const split2 = SplitText.create(line2El, { type: "chars,words" });
      const splitSub = SplitText.create(subtitleEl, { type: "words" });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Eyebrow: clip-path wipe left → right
      tl.fromTo(
        eyebrowEl,
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 0.9, ease: "power2.out" },
        0
      );

      // Title line 1: char-by-char blur-lift
      tl.from(
        split1.chars,
        { y: 80, opacity: 0, filter: "blur(10px)", stagger: 0.03, duration: 1 },
        0.2
      );

      // Title line 2: char-by-char blur-lift, offset slightly
      tl.from(
        split2.chars,
        { y: 80, opacity: 0, filter: "blur(10px)", stagger: 0.03, duration: 1 },
        0.38
      );

      // Divider: scale in from left
      tl.from(dividerEl, { scaleX: 0, duration: 0.9, ease: "power2.out" }, 0.7);

      // Subtitle: word-by-word blur-lift
      tl.from(
        splitSub.words,
        { y: 20, opacity: 0, filter: "blur(4px)", stagger: 0.04, duration: 0.7, ease: "power3.out" },
        0.85
      );

      return () => {
        split1.revert();
        split2.revert();
        splitSub.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-oxford pb-20 pt-44 sm:pb-24 sm:pt-52 overflow-hidden">
      <Container>
        <p
          data-ph-eyebrow
          className="mb-4 font-bebas text-sm uppercase tracking-[0.2em] text-platinum/55"
        >
          {eyebrow}
        </p>
        <h1
          className="max-w-2xl font-bebas text-5xl leading-none text-platinum sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ viewTransitionName: "page-title" }}
        >
          {/*
            The `{" "}` between these two block spans is load-bearing (task 2.1).
            Block elements concatenate with no whitespace in textContent, so
            without it the H1 reads "CommercialReal Estate" to crawlers and
            screen readers while looking correct on screen.
          */}
          <span data-ph-line1 className="block">{titleLine1}</span>{" "}
          <span
            data-ph-line2
            className={`block text-platinum/65${titleLine2Italic ? " font-cormorant italic" : ""}`}
          >
            {titleLine2}
          </span>
        </h1>
        <div
          data-ph-divider
          className="mt-8 h-px w-16 origin-left bg-gold/60"
        />
        <p
          data-ph-subtitle
          className="mt-6 max-w-md font-body text-base leading-relaxed text-platinum/70"
        >
          {subtitle}
        </p>
      </Container>
    </section>
  );
}
