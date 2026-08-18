"use client";

import { useState, useRef, useId } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ_ITEMS } from "@/lib/constants";

/**
 * Homepage FAQ accordion (task 3.5).
 *
 * Two things matter here beyond looks:
 *
 *  1. Keyboard accessibility. Each question is a real <button> carrying
 *     aria-expanded and aria-controls; each answer panel is a labelled region
 *     that is `inert` while collapsed, so Tab never enters hidden text and
 *     screen readers don't read answers to questions nobody opened.
 *  2. The copy is rendered from FAQ_ITEMS — the same array that generates the
 *     FAQPage JSON-LD in components/seo/StructuredData.tsx. On-page text and
 *     schema must match exactly, and generating both from one source is what
 *     guarantees it. Don't hard-code question text here.
 */
function FAQItem({
  question,
  answer,
  open,
  onToggle,
  id,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  id: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!contentRef.current || !iconRef.current) return;

      gsap.to(contentRef.current, {
        height: open ? "auto" : 0,
        opacity: open ? 1 : 0,
        duration: open ? 0.5 : 0.4,
        ease: "power3.inOut",
      });
      gsap.to(iconRef.current, {
        rotation: open ? 45 : 0,
        duration: 0.4,
        ease: "power3.out",
      });
    },
    { dependencies: [open] }
  );

  return (
    <div className="border-b border-mercury/30">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="flex w-full items-center justify-between gap-4 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxford"
        >
          <span className="font-cormorant text-lg text-oxford sm:text-xl">
            {question}
          </span>
          <span
            ref={iconRef}
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-mercury/50 text-oxford/70"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="7" y1="1" x2="7" y2="13" />
              <line x1="1" y1="7" x2="13" y2="7" />
            </svg>
          </span>
        </button>
      </h3>

      <div
        ref={contentRef}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        inert={!open}
        className="h-0 overflow-hidden opacity-0"
      >
        <p className="pb-6 pr-12 font-body leading-relaxed text-oxford/75">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  useGSAP(
    () => {
      if (!listRef.current) return;

      const items = listRef.current.querySelectorAll<HTMLElement>("[data-faq-item]");
      gsap.from(items, {
        x: -40,
        opacity: 0,
        filter: "blur(6px)",
        stagger: 0.07,
        duration: 0.7,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: listRef }
  );

  return (
    <section className="bg-white py-28 sm:py-36">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              <span className="font-cormorant">Questions We </span>
              <span className="font-bebas">GET OFTEN</span>
            </>
          }
        />

        <div ref={listRef}>
          {FAQ_ITEMS.map((item, i) => (
            <div key={item.question} data-faq-item>
              <FAQItem
                id={`${baseId}-faq-${i}`}
                question={item.question}
                answer={item.answer}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
