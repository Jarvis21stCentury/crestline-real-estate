"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REVIEW_PROFILES } from "@/lib/constants";

/**
 * Reviews (task 3.4) — the compliant way.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * Rules, before you touch this file:
 *
 *  • Reviews render from a LIVE third-party embed (Elfsight / Trustindex / the
 *    platforms' own widgets), pulling from The Khan Group's real profiles. The
 *    platform's own logo IS the verification, and every review stays one click
 *    from its source.
 *  • Never copy review text into the site and style it as first-party content,
 *    and never draw our own "verified" badge next to it. Both misrepresent
 *    verification under FTC review rules and TREC advertising rules.
 *  • The anonymous "VERIFIED CLIENT · DFW METRO" testimonial that used to sit
 *    in the hero is gone. Any review kept as styled text needs real attribution
 *    (first name, last initial, city) and written permission on file.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * The widget mounts only once this section scrolls into view (task 3.4 step 3)
 * so a third-party script never competes with hero LCP.
 *
 * TODO (Raza owes — Appendix A #5): profile URLs for Google Business, Zillow,
 * and Realtor.com, plus the chosen widget's embed snippet. Drop the snippet
 * into `mountWidget` below and remove the awaiting-content block.
 */
export function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  const configured = REVIEW_PROFILES.some((p) => p.url);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return (
    <section className="bg-bone py-28 sm:py-36">
      <Container className="max-w-4xl">
        <SectionHeading
          eyebrow="Client Reviews"
          title={
            <>
              <span className="font-cormorant">Read Them Where </span>
              <span className="font-bebas">THEY LIVE</span>
            </>
          }
          description="Reviews come straight from Google, Zillow, and Realtor.com — not retyped here. Click any one to see it on the platform."
        />

        <div ref={sectionRef}>
          {configured && inView ? (
            // Widget mount point. Replace with the chosen provider's embed.
            <div id="tkg-reviews-widget" />
          ) : (
            <div className="rounded-2xl border border-dashed border-mercury/60 bg-white/70 p-10 text-center">
              <p className="font-bebas text-xs uppercase tracking-[0.2em] text-oxford/50">
                Awaiting content
              </p>
              <p className="mx-auto mt-3 max-w-xl font-body text-sm leading-relaxed text-oxford/70">
                The live review embed drops in here once the profile URLs arrive.
                Reviews are deliberately not copied into the page: pulling them
                live keeps the platform&rsquo;s own branding attached, which is
                what actually verifies them.
              </p>
              <p className="mt-4 font-body text-xs text-oxford/50">
                Owner: Raza · Appendix A item 5 · blocks task 3.4
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
