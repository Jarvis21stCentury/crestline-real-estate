"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap-init";
import { Button } from "@/components/ui/Button";
import { SITE, STATS, CTA } from "@/lib/constants";
import { CONVERSIONS, trackEvent } from "@/lib/analytics";

const POSTER = "/images/hero-poster.webp";

// ── Color stops — derived from the hero video ──────────────────────────────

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

const CREDENTIAL_WORDS = [
  "CCIM", "INSTITUTE", "·", "REALTORS", "LAND", "INSTITUTE", "·", "RENE", "·", "PSA",
];

/** Hero stat wall v2 (task 3.1). Same markup in both motion modes. */
function StatWall() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-10 px-8 text-center md:grid-cols-4 md:gap-x-12">
      {STATS.map(({ value, label, sublabel }) => (
        <div key={label} data-stat className="flex flex-col items-center gap-2">
          <span
            className="font-bebas text-3xl leading-none tracking-tight sm:text-4xl md:text-5xl"
            style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
          >
            {value}
          </span>
          <span
            className="font-body text-[10px] uppercase leading-snug tracking-[0.18em]"
            style={{ color: "var(--hero-text, rgb(255,255,255))", opacity: 0.75 }}
          >
            {label}
          </span>
          {/*
            Task 3.1: the sub-labels are the accuracy mechanism. Two of these
            stats belong to Raza individually, not the team, and dropping the
            sub-label turns an individual award into a group claim. Contrast is
            deliberately kept at 0.6 rather than lower — see the Phase 6
            accessibility pass.
          */}
          {sublabel && (
            <span
              className="max-w-[16rem] font-body text-[10px] leading-snug tracking-[0.08em]"
              style={{ color: "var(--hero-text, rgb(255,255,255))", opacity: 0.6 }}
            >
              {sublabel}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function VideoHero() {
  const outerRef      = useRef<HTMLElement>(null);
  const videoRef      = useRef<HTMLVideoElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const panel1Ref     = useRef<HTMLDivElement>(null);
  const panel2Ref     = useRef<HTMLDivElement>(null);
  const panel3Ref     = useRef<HTMLDivElement>(null);
  const panel4Ref     = useRef<HTMLDivElement>(null);
  // holds SplitText instance for cleanup
  const splitRef      = useRef<{ revert: () => void } | null>(null);

  // Clean up SplitText DOM changes on unmount
  useEffect(() => {
    return () => { splitRef.current?.revert(); };
  }, []);

  useGSAP(() => {
    const outer = outerRef.current;
    if (!outer) return;

    // Reduced motion (task 3.2): bail before touching anything. The markup is
    // identical either way — the `motion-reduce:` classes below lay the panels
    // out in normal flow and swap the video for the poster — so skipping the
    // timeline is all that's needed. Crucially this keeps the H1 in the
    // server-rendered HTML: a JS-gated hero variant would ship a homepage with
    // no H1 at all to crawlers, which is exactly what task 2.1 is about.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // ── Initial states ──────────────────────────────────────────────────────

    // Panel 1 has its own immediate entrance — keep it separate from scroll set
    gsap.set(panel1Ref.current, { opacity: 0, y: 30, filter: "blur(16px)" });

    // All other panels start hidden (controlled by scroll)
    gsap.set(
      [panel2Ref.current, panel3Ref.current, panel4Ref.current],
      { opacity: 0 }
    );

    // Child element initial states (scroll-driven panels)
    const p2Stats = panel2Ref.current?.querySelectorAll("[data-stat]");
    if (p2Stats?.length) gsap.set(p2Stats, { y: 50, opacity: 0 });

    const p3Words = panel3Ref.current?.querySelectorAll("[data-word]");
    if (p3Words?.length) gsap.set(p3Words, { y: 15, opacity: 0 });

    const p4Btn = panel4Ref.current?.querySelector("[data-btn]");
    if (p4Btn) gsap.set(p4Btn, { scale: 0.85 });

    // ── Panel 1 ENTRANCE: plays immediately on mount, NOT scroll-driven ─────
    // Split the tagline into individual characters for a cinematic stagger.
    const taglineEl = panel1Ref.current?.querySelector<HTMLElement>("[data-p1-title]") ?? null;
    const eyeEl     = panel1Ref.current?.querySelector<HTMLElement>("[data-p1-eyebrow]") ?? null;
    const subEl     = panel1Ref.current?.querySelector<HTMLElement>("[data-p1-subtitle]") ?? null;

    let p1Chars: Element[] = [];
    if (taglineEl) {
      const split = SplitText.create(taglineEl, { type: "chars" });
      splitRef.current = split;
      p1Chars = split.chars;
      // Start chars hidden beneath with blur
      gsap.set(p1Chars, { opacity: 0, y: 35, filter: "blur(10px)" });
    }

    // Scroll hint starts hidden — fades in after title
    gsap.set(scrollHintRef.current, { opacity: 0, y: 8 });

    const enterTl = gsap.timeline({ delay: 0.08 });
    enterTl.to(panel1Ref.current,
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out" });
    enterTl.fromTo(eyeEl,
      { clipPath: "inset(0 100% 0 0)", opacity: 0 },
      { clipPath: "inset(0 0% 0 0)", opacity: 0.65, duration: 0.75, ease: "power2.out" },
      0.1);
    if (p1Chars.length) {
      enterTl.to(p1Chars,
        { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.022, duration: 1.0, ease: "power4.out" },
        0.15);
    }
    enterTl.from(subEl,
      { opacity: 0, y: 10, filter: "blur(4px)", duration: 0.7, ease: "power3.out" },
      0.7);
    enterTl.to(scrollHintRef.current,
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      1.1);

    // ── Main timeline ────────────────────────────────────────────────────────
    //
    // Four panels, down from seven. The old "Who We Serve" and "Services"
    // panels said the same thing twice (task 2.4) and now live in one linked
    // section below the hero; the anonymous "VERIFIED CLIENT" testimonial was
    // removed outright (task 3.4). Section height dropped 700vh → 400vh to
    // match — if you add a panel back, extend the height too or the panels
    // will race past each other.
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

    // ── Panel 2 (1.0–2.9): stat wall cascade → drift → dissolve exit ────────
    tl.to(panel2Ref.current, { opacity: 1, duration: 0.05 }, 1.0);
    if (p2Stats?.length) {
      tl.to(p2Stats,
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power3.out" }, 1.0);
    }
    tl.to(panel2Ref.current, { y: -8, ease: "sine.in", duration: 0.7 }, 1.8);
    tl.to(panel2Ref.current, { opacity: 0, duration: 0.4 }, 2.5);

    // ── Panel 3 (2.5–4.1): credential words stagger → drift → dissolve exit ──
    tl.to(panel3Ref.current, { opacity: 1, duration: 0.05 }, 2.5);
    if (p3Words?.length) {
      tl.to(p3Words,
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.3, ease: "power3.out" }, 2.5);
    }
    tl.to(panel3Ref.current, { y: -8, ease: "sine.in", duration: 0.45 }, 3.3);
    tl.to(panel3Ref.current, { opacity: 0, duration: 0.4 }, 3.7);

    // ── Panel 4 (3.7–end): CTA slide + elastic button → stays visible ────────
    tl.fromTo(panel4Ref.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      3.7);
    if (p4Btn) {
      tl.fromTo(p4Btn,
        { scale: 0.85 },
        { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.75)" },
        3.9);
    }

    // ── Video buffering + iOS unlock ─────────────────────────────────────────
    //
    // preload="metadata" protects LCP but leaves the browser holding only the
    // header. Promote it to full buffering once, off the critical path, so the
    // scrub has frames to land on.
    //
    // iOS Safari additionally refuses to fetch media data without a user
    // gesture, and ignores programmatic currentTime until it has some. The
    // play()/pause() pair is the standard unlock; before a gesture it rejects,
    // which is expected and harmless.
    let primed = false;
    const primeVideo = () => {
      const vid = videoRef.current;
      if (primed || !vid) return;
      primed = true;
      vid.preload = "auto";
      vid.load();
      vid.play().then(() => vid.pause()).catch(() => {});
    };

    const primeEvents = ["scroll", "pointerdown", "touchstart"] as const;
    primeEvents.forEach((evt) =>
      window.addEventListener(evt, primeVideo, { once: true, passive: true })
    );
    // Desktop visitors who haven't interacted yet still get a buffered video.
    const primeTimer = window.setTimeout(primeVideo, 1200);

    // ── Video scrub + color interpolation + CTA focusability ─────────────────
    ScrollTrigger.create({
      trigger: outer,
      start: "top top",
      end: "bottom bottom",
      onUpdate(self) {
        const p = self.progress;
        const vid = videoRef.current;
        // HAVE_METADATA (1) is all a seek needs — duration is known and the
        // browser will fetch the requested range. Requiring HAVE_ENOUGH_DATA (4)
        // here deadlocks against preload="metadata": the browser stops after the
        // header, readyState never climbs on its own, and the video sits frozen
        // on its first frame forever. Skipping while `seeking` stops us queueing
        // seeks faster than they can resolve.
        if (
          vid &&
          !vid.seeking &&
          vid.readyState >= 1 &&
          Number.isFinite(vid.duration) &&
          vid.duration > 0
        ) {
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

        // The CTA panel holds the hero's only focusable control. While it's
        // faded out it must stay out of the tab order, or Tab lands on an
        // invisible button (task 2.4 — clean Tab order). Toggling the DOM
        // property directly avoids a React state update on every scroll frame.
        const cta = panel4Ref.current;
        if (cta) cta.inert = p < 0.78;
      },
    });

    return () => {
      window.clearTimeout(primeTimer);
      primeEvents.forEach((evt) => window.removeEventListener(evt, primeVideo));
    };
  }, { scope: outerRef });

  return (
    <section
      ref={outerRef}
      // h-[400vh] drives the scroll-scrub; motion-reduce collapses it to a
      // normal-flow section so there is no scroll hijack at all.
      className="relative w-full h-[400vh] motion-reduce:h-auto"
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:space-y-20 motion-reduce:overflow-visible motion-reduce:py-32"
        style={{ background: "#0C1E2E" }}
      >

        {/*
          Task 3.2 — video hygiene.

          muted + playsInline are what let iOS Safari render it inline at all.
          There is deliberately no `autoplay` or `loop`: playback position is
          driven frame-by-frame from scroll progress above, and autoplay would
          fight the scrub. Raza signed off on that deviation.

          preload="metadata" keeps the 9 MB file off the critical path so it
          can't wreck LCP; the poster paints immediately in its place.

          ⚠️ TODO before launch: compress public/video.mp4 (currently ~9 MB) to
          under ~4 MB. Needs ffmpeg, which isn't available in this environment:
            ffmpeg -i public/video.mp4 -vcodec libx264 -crf 30 -preset slow \
                   -an -movflags +faststart public/video-compressed.mp4
        */}
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          style={{
            transform: "scale(1.15) translateZ(0)",
            WebkitBackfaceVisibility: "hidden",
            filter: "contrast(1.06) saturate(1.12)",
          }}
          src="/video.mp4"
          poster={POSTER}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />

        {/*
          Reduced-motion stand-in for the video: the same poster frame, static.
          Hidden from AT either way — it is decoration, and the panels carry the
          meaning.
        */}
        {/*
          Plain <img>, not next/image: this is the same already-optimised WebP
          the <video> uses as its poster, and it is shown/hidden purely by the
          `motion-reduce:` media query. next/image would generate a second set
          of variants for a file the browser has usually already fetched.
        */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={POSTER}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 hidden h-full w-full object-cover opacity-40 motion-reduce:block"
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

        {/* ── Panel 1: Tagline + semantic H1 ─────────────────────────────────── */}
        <div
          ref={panel1Ref}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center pointer-events-none motion-reduce:static motion-reduce:opacity-100 motion-reduce:py-8"
        >
          <p
            data-p1-eyebrow
            className="mb-5 font-bebas text-[10px] tracking-[0.38em]"
            style={{ color: "var(--hero-text, rgb(255,255,255))", opacity: 0.65 }}
          >
            Dallas · Fort Worth Metroplex
          </p>

          {/*
            Task 2.1 — the visual tagline is a <p>, not the H1.

            The `{" "}` between the two spans is load-bearing: they're block
            elements, so without it the DOM text reads "Your Deal.Our
            Expertise." The second line is written in sentence case and
            uppercased in CSS, so the text a crawler or screen reader sees is
            exactly the approved copy: "Your Deal. Our Expertise."
          */}
          <p
            data-p1-title
            className="text-5xl leading-[0.88] tracking-tighter sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]"
            style={{
              color: "var(--hero-text, rgb(255,255,255))",
              textShadow: "0 2px 30px rgba(0,0,0,0.55), 0 8px 60px rgba(0,0,0,0.25)",
            }}
          >
            <span className="block font-cormorant">Your Deal.</span>{" "}
            <span className="block font-bebas uppercase">Our Expertise.</span>
          </p>

          {/*
            The one H1 on the homepage. Visually secondary, semantically
            primary — this is the string search engines read as "what is this
            page". Approved copy, Appendix B: do not reword.
          */}
          <h1
            data-p1-subtitle
            className="mt-8 max-w-2xl font-body text-[13px] leading-relaxed tracking-[0.08em]"
            style={{ color: "var(--hero-text, rgb(255,255,255))", opacity: 0.72 }}
          >
            {SITE.h1}
          </h1>
        </div>

        {/* ── Panel 2: Stat wall v2 ──────────────────────────────────────────── */}
        <div
          ref={panel2Ref}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none motion-reduce:static motion-reduce:opacity-100 motion-reduce:py-8"
        >
          <StatWall />
        </div>

        {/* ── Panel 3: Credentials ───────────────────────────────────────────── */}
        <div
          ref={panel3Ref}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none motion-reduce:static motion-reduce:opacity-100 motion-reduce:py-8"
        >
          <div className="max-w-lg px-8 text-center">
            <p
              className="mb-6 font-bebas text-[10px] tracking-[0.3em] opacity-80"
              style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
            >
              CREDENTIALS &amp; DESIGNATIONS
            </p>
            <div className="mb-8 flex flex-wrap justify-center gap-x-3 gap-y-1">
              {CREDENTIAL_WORDS.map((word, i) => (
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
            <p
              className="font-body text-[11px] uppercase leading-relaxed tracking-[0.2em] opacity-70"
              style={{ color: "var(--hero-text, rgb(255,255,255))" }}
            >
              Held by Raza Khan, Broker and Team Lead
            </p>
          </div>
        </div>

        {/* ── Panel 4: CTA ───────────────────────────────────────────────────── */}
        <div
          ref={panel4Ref}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center pointer-events-auto motion-reduce:static motion-reduce:opacity-100 motion-reduce:py-8"
        >
          <p
            className="mb-6 font-bebas text-[10px] tracking-[0.3em] opacity-70"
            style={{ color: "var(--hero-accent, rgb(192,152,64))" }}
          >
            Licensed Texas Broker · #{SITE.license}
          </p>
          <h2
            className="mb-8 font-cormorant text-[3rem] leading-tight md:text-[4rem]"
            style={{ color: "var(--hero-text, rgb(255,255,255))" }}
          >
            Ready to make<br />your move?
          </h2>
          <div data-btn>
            <Button
              variant="cta"
              href="/contact"
              transitionType="circle-wipe"
              onClick={() => trackEvent(CONVERSIONS.consultationBooked, { source: "hero" })}
            >
              {CTA.nav}
            </Button>
          </div>
          <p
            className="mt-5 font-body text-[11px] tracking-[0.08em] opacity-70"
            style={{ color: "var(--hero-text, rgb(255,255,255))" }}
          >
            {CTA.navTooltip}
          </p>
        </div>

        {/* ── Scroll hint ─────────────────────────────────────────────────────── */}
        <div
          ref={scrollHintRef}
          className="absolute z-30 bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 pointer-events-none motion-reduce:hidden"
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
              aria-hidden="true"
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

        {/* Bottom fade into the next section */}
        <div
          className="absolute bottom-0 inset-x-0 h-32 z-40 pointer-events-none"
          style={{ background: "linear-gradient(to top, #0C1E2E 10%, transparent)" }}
        />
      </div>
    </section>
  );
}
