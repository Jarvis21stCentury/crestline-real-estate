"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap-init";
import { Button } from "@/components/ui/Button";

// ── Color stops — derived from Mediterranean coastal villa video ───────────

type Stop = { p: number; r: number; g: number; b: number; a?: number };

// Deep ocean navy overlay — bumped initial opacity for title legibility
const OVERLAY_STOPS: Stop[] = [
  { p: 0,    r: 12,  g: 30,  b: 46,  a: 0.35 },
  { p: 0.35, r: 10,  g: 25,  b: 38,  a: 0.45 },
  { p: 0.70, r: 8,   g: 20,  b: 32,  a: 0.58 },
  { p: 1,    r: 6,   g: 16,  b: 26,  a: 0.72 },
];
// Crisp coastal white → cool sea-foam
const TEXT_STOPS: Stop[] = [
  { p: 0,   r: 244, g: 248, b: 252 },
  { p: 0.5, r: 226, g: 237, b: 245 },
  { p: 1,   r: 210, g: 225, b: 238 },
];
// Bright sand gold → deep warm gold
const ACCENT_STOPS: Stop[] = [
  { p: 0,    r: 210, g: 165, b: 50  },
  { p: 0.4,  r: 200, g: 155, b: 42  },
  { p: 0.75, r: 192, g: 148, b: 40  },
  { p: 1,    r: 180, g: 136, b: 32  },
];

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

function sample(stops: Stop[], p: number): Stop {
  const c = Math.max(0, Math.min(1, p));
  let lo = stops[0], hi = stops[stops.length - 1];
  for (let i = 0; i < stops.length - 1; i++) {
    if (c >= stops[i].p && c <= stops[i + 1].p) { lo = stops[i]; hi = stops[i + 1]; break; }
  }
  const t = hi.p === lo.p ? 0 : (c - lo.p) / (hi.p - lo.p);
  return {
    p: c,
    r: Math.round(lerp(lo.r, hi.r, t)),
    g: Math.round(lerp(lo.g, hi.g, t)),
    b: Math.round(lerp(lo.b, hi.b, t)),
    a: lo.a !== undefined ? lerp(lo.a, hi.a!, t) : undefined,
  };
}

// ─────────────────────────────────────────────────────────────────────────────

export function VideoHero() {
  const outerRef      = useRef<HTMLElement>(null);
  const videoRef      = useRef<HTMLVideoElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const panel1Ref     = useRef<HTMLDivElement>(null);
  const panel2Ref     = useRef<HTMLDivElement>(null);
  const panel3Ref     = useRef<HTMLDivElement>(null);
  const panel3LRef    = useRef<HTMLDivElement>(null);
  const panel3RRef    = useRef<HTMLDivElement>(null);
  const panel4Ref     = useRef<HTMLDivElement>(null);
  const panel5Ref     = useRef<HTMLDivElement>(null);
  const panel6Ref     = useRef<HTMLDivElement>(null);
  const panel7Ref     = useRef<HTMLDivElement>(null);
  // holds SplitText instance for cleanup
  const splitRef      = useRef<{ revert: () => void } | null>(null);

  // Clean up SplitText DOM changes on unmount
  useEffect(() => {
    return () => { splitRef.current?.revert(); };
  }, []);

  useGSAP(() => {
    const outer = outerRef.current;
    if (!outer) return;

    // ── Initial states ──────────────────────────────────────────────────────

    // Panel 1 has its own immediate entrance — keep it separate from scroll set
    gsap.set(panel1Ref.current, { opacity: 0, y: 30, filter: "blur(16px)" });

    // All other panels start hidden (controlled by scroll)
    gsap.set(
      [panel2Ref.current, panel3Ref.current,
       panel4Ref.current, panel5Ref.current, panel6Ref.current,
       panel7Ref.current],
      { opacity: 0 }
    );

    // Panel 3 columns: clip-path will reveal them
    gsap.set(panel3LRef.current, { clipPath: "inset(0 100% 0 0)" });
    gsap.set(panel3RRef.current, { clipPath: "inset(0 0 0 100%)" });

    // Child element initial states (scroll-driven panels)
    const p2Stats = panel2Ref.current?.querySelectorAll("[data-stat]");
    if (p2Stats?.length) gsap.set(p2Stats, { y: 50, opacity: 0 });

    const p4Items = panel4Ref.current?.querySelectorAll("[data-service]");
    if (p4Items?.length) gsap.set(p4Items, { scale: 0.8, filter: "blur(8px)", opacity: 0 });

    const p5Words = panel5Ref.current?.querySelectorAll("[data-word]");
    if (p5Words?.length) gsap.set(p5Words, { y: 15, opacity: 0 });

    const p7Btn = panel7Ref.current?.querySelector("[data-btn]");
    if (p7Btn) gsap.set(p7Btn, { scale: 0.85 });

    // ── Panel 1 ENTRANCE: plays immediately on mount, NOT scroll-driven ─────
    // Split the headline into individual characters for a cinematic stagger.
    const h1El  = panel1Ref.current?.querySelector<HTMLElement>("[data-p1-title]") ?? null;
    const eyeEl = panel1Ref.current?.querySelector<HTMLElement>("[data-p1-eyebrow]") ?? null;
    const subEl = panel1Ref.current?.querySelector<HTMLElement>("[data-p1-subtitle]") ?? null;

    let p1Chars: Element[] = [];
    if (h1El) {
      const split = SplitText.create(h1El, { type: "chars" });
      splitRef.current = split;
      p1Chars = split.chars;
      // Start chars hidden beneath with blur
      gsap.set(p1Chars, { opacity: 0, y: 35, filter: "blur(10px)" });
    }

    // Scroll hint starts hidden — fades in after title
    gsap.set(scrollHintRef.current, { opacity: 0, y: 8 });

    const enterTl = gsap.timeline({ delay: 0.08 });
    // 1. Container lifts into view
    enterTl.to(panel1Ref.current,
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out" });
    // 2. Eyebrow clip-path wipe (matches research pattern)
    enterTl.fromTo(eyeEl,
      { clipPath: "inset(0 100% 0 0)", opacity: 0 },
      { clipPath: "inset(0 0% 0 0)", opacity: 0.65, duration: 0.75, ease: "power2.out" },
      0.1);
    // 3. Title chars stagger up + blur away (core Awwwards SplitText pattern)
    if (p1Chars.length) {
      enterTl.to(p1Chars,
        { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.022, duration: 1.0, ease: "power4.out" },
        0.15);
    }
    // 4. Subtitle fades in
    enterTl.from(subEl,
      { opacity: 0, y: 10, filter: "blur(4px)", duration: 0.7, ease: "power3.out" },
      0.7);
    // 5. Scroll hint appears last
    enterTl.to(scrollHintRef.current,
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      1.1);

    // ── Main timeline — scrub:2 for tape-like inertia ────────────────────────
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: outer,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
      },
    });

    // Scroll hint fades on first scroll movement
    tl.to(scrollHintRef.current, { opacity: 0, duration: 0.5 }, 0);

    // ── Panel 1 (0–1.4): entrance via mount — scroll only drives drift + exit ──
    tl.to(panel1Ref.current, { y: -8, ease: "sine.in", duration: 0.3 }, 0.7);
    tl.to(panel1Ref.current,
      { opacity: 0, y: -50, duration: 0.4, ease: "power2.in" }, 1.0);

    // ── Panel 2 (1.0–2.9): stats cascade → drift → dissolve exit ────────────
    tl.to(panel2Ref.current, { opacity: 1, duration: 0.05 }, 1.0);
    if (p2Stats?.length) {
      tl.to(p2Stats,
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power3.out" }, 1.0);
    }
    tl.to(panel2Ref.current, { y: -8, ease: "sine.in", duration: 0.7 }, 1.8);
    tl.to(panel2Ref.current, { opacity: 0, duration: 0.4 }, 2.5);

    // ── Panel 3 (2.5–4.1): column wipes → drift → dissolve exit ─────────────
    tl.to(panel3Ref.current, { opacity: 1, duration: 0.05 }, 2.5);
    tl.to(panel3LRef.current,
      { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "power2.out" }, 2.5);
    tl.to(panel3RRef.current,
      { clipPath: "inset(0 0 0 0%)", duration: 0.6, ease: "power2.out" }, 2.6);
    tl.to(panel3Ref.current, { y: -8, ease: "sine.in", duration: 0.5 }, 3.2);
    tl.to(panel3Ref.current, { opacity: 0, duration: 0.4 }, 3.7);

    // ── Panel 4 (3.7–5.4): service items pop in → drift → dissolve exit ──────
    tl.to(panel4Ref.current, { opacity: 1, duration: 0.05 }, 3.7);
    if (p4Items?.length) {
      tl.to(p4Items,
        { scale: 1, opacity: 1, filter: "blur(0px)", stagger: 0.1, duration: 0.5, ease: "back.out(1.4)" },
        3.7);
    }
    tl.to(panel4Ref.current, { y: -8, ease: "sine.in", duration: 0.6 }, 4.4);
    tl.to(panel4Ref.current, { opacity: 0, duration: 0.4 }, 5.0);

    // ── Panel 5 (5.0–6.6): credential words stagger → drift → dissolve exit ──
    tl.to(panel5Ref.current, { opacity: 1, duration: 0.05 }, 5.0);
    if (p5Words?.length) {
      tl.to(p5Words,
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.3, ease: "power3.out" }, 5.0);
    }
    tl.to(panel5Ref.current, { y: -8, ease: "sine.in", duration: 0.45 }, 5.75);
    tl.to(panel5Ref.current, { opacity: 0, duration: 0.4 }, 6.2);

    // ── Panel 6 (6.2–8.2): elastic scale-in → drift → dissolve exit ──────────
    tl.fromTo(panel6Ref.current,
      { scale: 0.82, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.9, ease: "elastic.out(1, 0.7)" },
      6.2);
    tl.to(panel6Ref.current, { y: -8, ease: "sine.in", duration: 0.7 }, 7.1);
    tl.to(panel6Ref.current, { opacity: 0, duration: 0.4 }, 7.8);

    // ── Panel 7 (7.8–10): CTA slide + elastic button → stays visible ─────────
    tl.fromTo(panel7Ref.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      7.8);
    if (p7Btn) {
      tl.fromTo(p7Btn,
        { scale: 0.85 },
        { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.75)" },
        8.0);
    }

    // ── Video scrub + color interpolation ────────────────────────────────────
    ScrollTrigger.create({
      trigger: outer,
      start: "top top",
      end: "bottom bottom",
      onUpdate(self) {
        const p = self.progress;
        const vid = videoRef.current;
        if (vid && vid.readyState >= 4 && vid.duration > 0) {
          const target = p * vid.duration;
          if (Math.abs(vid.currentTime - target) > 0.04) {
            vid.currentTime = target;
          }
        }
        const ov = sample(OVERLAY_STOPS, p);
        const tx = sample(TEXT_STOPS, p);
        const ac = sample(ACCENT_STOPS, p);
        outer.style.setProperty("--hero-overlay", `rgba(${ov.r},${ov.g},${ov.b},${ov.a!.toFixed(3)})`);
        outer.style.setProperty("--hero-text",    `rgb(${tx.r},${tx.g},${tx.b})`);
        outer.style.setProperty("--hero-accent",  `rgb(${ac.r},${ac.g},${ac.b})`);
      },
    });

  }, { scope: outerRef });

  return (
    <section
      ref={outerRef}
      className="relative w-full"
      style={{ height: "700vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ background: "#0C1E2E" }}>

        {/* Video — scrubbed frame-by-frame via currentTime */}
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            transform: "scale(1.15) translateZ(0)",
            WebkitBackfaceVisibility: "hidden",
            filter: "contrast(1.06) saturate(1.12)",
          }}
          src="/video.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* Scroll-driven color overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: "var(--hero-overlay, rgba(12,30,46,0.35))" }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.45) 100%)" }}
        />

        {/* ── Panel 1: Headline ──────────────────────────────────────────────── */}
        <div
          ref={panel1Ref}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center pointer-events-none"
        >
          <p
            data-p1-eyebrow
            className="mb-5 font-bebas text-[10px] tracking-[0.38em]"
            style={{ color: "var(--hero-text, rgb(255,255,255))", opacity: 0.65 }}
          >
            Dallas · Fort Worth Metroplex
          </p>
          <h1
            data-p1-title
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] leading-[0.88] tracking-tighter"
            style={{
              color: "var(--hero-text, rgb(255,255,255))",
              textShadow: "0 2px 30px rgba(0,0,0,0.55), 0 8px 60px rgba(0,0,0,0.25)",
            }}
          >
            <span className="block font-cormorant">Your Deal.</span>
            <span className="block font-bebas">OUR EXPERTISE.</span>
          </h1>
          <p
            data-p1-subtitle
            className="mt-8 font-body text-[13px] tracking-[0.12em] opacity-60 max-w-xs"
            style={{ color: "var(--hero-text, rgb(255,255,255))" }}
          >
            Full-service real estate across the DFW Metroplex
          </p>
        </div>

        {/* ── Panel 2: Stats ─────────────────────────────────────────────────── */}
        <div
          ref={panel2Ref}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 text-center px-8">
            {[
              { value: "$50M+", label: "Closed in North Texas" },
              { value: "9+",    label: "Years of Experience" },
              { value: "2×",    label: "Circle of Excellence" },
              { value: "18+",   label: "Verified Reviews" },
            ].map(({ value, label }) => (
              <div key={label} data-stat className="flex flex-col items-center gap-2">
                <span
                  className="font-bebas text-5xl md:text-6xl leading-none tracking-tight"
                  style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
                >
                  {value}
                </span>
                <span
                  className="font-body text-[10px] uppercase tracking-[0.22em] opacity-60"
                  style={{ color: "var(--hero-text, rgb(255,255,255))" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Panel 3: Who We Serve ──────────────────────────────────────────── */}
        <div
          ref={panel3Ref}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
        >
          <div className="flex gap-12 md:gap-20 max-w-[700px] w-full px-8 md:px-0">
            <div ref={panel3LRef} className="flex-1">
              <p
                className="font-bebas text-[10px] tracking-[0.3em] mb-4"
                style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
              >
                RESIDENTIAL
              </p>
              <p
                className="font-cormorant text-[2.2rem] leading-[1.05] mb-4"
                style={{ color: "var(--hero-text, rgb(255,255,255))" }}
              >
                Buyers &amp;<br />Sellers
              </p>
              <ul className="space-y-1.5">
                {["First-time buyers", "Luxury homes", "Investment properties", "Relocation services"].map((item) => (
                  <li
                    key={item}
                    className="font-body text-[11px] tracking-[0.12em] opacity-60"
                    style={{ color: "var(--hero-text, rgb(255,255,255))" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div ref={panel3RRef} className="flex-1">
              <p
                className="font-bebas text-[10px] tracking-[0.3em] mb-4"
                style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
              >
                COMMERCIAL & LAND
              </p>
              <p
                className="font-cormorant text-[2.2rem] leading-[1.05] mb-4"
                style={{ color: "var(--hero-text, rgb(255,255,255))" }}
              >
                Investors &amp;<br />Developers
              </p>
              <ul className="space-y-1.5">
                {["Office & retail", "Industrial", "Raw land acquisition", "Development consulting"].map((item) => (
                  <li
                    key={item}
                    className="font-body text-[11px] tracking-[0.12em] opacity-60"
                    style={{ color: "var(--hero-text, rgb(255,255,255))" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Panel 4: Services ──────────────────────────────────────────────── */}
        <div
          ref={panel4Ref}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
        >
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 max-w-3xl w-full px-8 md:px-0">
            {[
              { title: "Residential", desc: "Luxury homes, first-time buyers, and investment properties across DFW" },
              { title: "Commercial",  desc: "Office, retail, and industrial spaces for businesses and investors" },
              { title: "Land & Dev",  desc: "Raw land acquisition and development consulting across North Texas" },
            ].map(({ title, desc }) => (
              <div key={title} data-service className="flex-1 text-center md:text-left">
                <div
                  className="w-8 h-[1.5px] mb-4 mx-auto md:mx-0"
                  style={{ background: "var(--hero-accent, rgb(192,152,64))" }}
                />
                <p
                  className="font-bebas text-[1.5rem] tracking-wide mb-2"
                  style={{ color: "var(--hero-text, rgb(255,255,255))" }}
                >
                  {title}
                </p>
                <p
                  className="font-body text-[11px] leading-relaxed opacity-60"
                  style={{ color: "var(--hero-text, rgb(255,255,255))" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Panel 5: Credentials ───────────────────────────────────────────── */}
        <div
          ref={panel5Ref}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
        >
          <div className="text-center px-8 max-w-lg">
            <p
              className="font-bebas text-[10px] tracking-[0.3em] mb-6 opacity-70"
              style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
            >
              CREDENTIALS & DESIGNATIONS
            </p>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mb-8">
              {["CCIM", "INSTITUTE", "·", "REALTORS", "LAND", "INSTITUTE", "·", "RENE", "·", "PSA"].map((word, i) => (
                <span
                  key={i}
                  data-word
                  className="font-cormorant text-[1.9rem] leading-snug"
                  style={{ color: "var(--hero-text, rgb(255,255,255))" }}
                >
                  {word}
                </span>
              ))}
            </div>
            <div className="space-y-2">
              <p
                className="font-body text-[11px] tracking-[0.2em] uppercase opacity-60"
                style={{ color: "var(--hero-text, rgb(255,255,255))" }}
              >
                JPAR Agent of the Year Finalist 2023 · Top 3 of 3,700+ Agents
              </p>
              <p
                className="font-body text-[11px] tracking-[0.2em] uppercase opacity-60"
                style={{ color: "var(--hero-text, rgb(255,255,255))" }}
              >
                Circle of Excellence 2021 & 2022
              </p>
            </div>
          </div>
        </div>

        {/* ── Panel 6: Testimonial ───────────────────────────────────────────── */}
        <div
          ref={panel6Ref}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
        >
          <div className="text-center max-w-[560px] px-8">
            <p
              className="font-cormorant text-[2.2rem] md:text-[2.6rem] leading-[1.2] italic mb-6"
              style={{ color: "var(--hero-text, rgb(255,255,255))" }}
            >
              &ldquo;Raza helped us close on our dream home in under 30 days. His expertise and dedication made all the difference.&rdquo;
            </p>
            <div
              className="w-8 h-px mx-auto mb-4"
              style={{ background: "var(--hero-accent, rgb(192,152,64))" }}
            />
            <p
              className="font-bebas text-[10px] tracking-[0.3em] opacity-60"
              style={{ color: "var(--hero-text, rgb(255,255,255))" }}
            >
              VERIFIED CLIENT · DFW METRO
            </p>
          </div>
        </div>

        {/* ── Panel 7: CTA ───────────────────────────────────────────────────── */}
        <div
          ref={panel7Ref}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center pointer-events-auto"
        >
          <p
            className="font-bebas text-[10px] tracking-[0.3em] mb-6 opacity-60"
            style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
          >
            Licensed Texas Broker · #0705251
          </p>
          <h2
            className="font-cormorant text-[3rem] md:text-[4rem] leading-tight mb-8"
            style={{ color: "var(--hero-text, rgb(255,255,255))" }}
          >
            Ready to make<br />your move?
          </h2>
          <div data-btn>
            <Button variant="cta" href="/contact" transitionType="circle-wipe">
              Message Raza
            </Button>
          </div>
        </div>

        {/* ── Scroll hint ─────────────────────────────────────────────────────── */}
        <div
          ref={scrollHintRef}
          className="absolute z-30 bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 pointer-events-none"
        >
          <p
            className="font-bebas text-[9px] tracking-[0.42em]"
            style={{ color: "var(--hero-text, rgb(255,255,255))", opacity: 0.65 }}
          >
            SCROLL DOWN
          </p>
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-px h-7"
              style={{ background: "var(--hero-text, rgb(255,255,255))", opacity: 0.35 }}
            />
            {/* Bouncing chevron */}
            <svg
              className="animate-bounce"
              width="12" height="7" viewBox="0 0 12 7" fill="none"
              style={{ animationDuration: "1.5s" }}
            >
              <path
                d="M1 1L6 6L11 1"
                stroke="var(--hero-text, rgb(255,255,255))"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.55"
              />
            </svg>
          </div>
        </div>

        {/* Bottom fade into Footer */}
        <div
          className="absolute bottom-0 inset-x-0 h-32 z-40 pointer-events-none"
          style={{ background: "linear-gradient(to top, #0C1E2E 10%, transparent)" }}
        />
      </div>
    </section>
  );
}
