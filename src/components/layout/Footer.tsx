"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";
import { Container } from "@/components/ui/Container";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { SITE, NAV_LINKS_FLAT, SERVICES, AGENT } from "@/lib/constants";

const serviceLinks = SERVICES.slice(0, 4).map((s) => s.title);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!footerRef.current) return;

      const cols = footerRef.current.querySelectorAll<HTMLElement>("[data-footer-col]");
      const copyright = footerRef.current.querySelector("[data-footer-copyright]");

      gsap.from(cols, {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });

      if (borderRef.current) {
        gsap.from(borderRef.current, {
          scaleX: 0,
          duration: 1.2,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: borderRef.current,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        });
      }

      if (copyright) {
        gsap.from(copyright, {
          opacity: 0,
          y: 10,
          duration: 0.6,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: copyright,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        });
      }
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="bg-oxford">
      <Container className="py-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div data-footer-col className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="font-cormorant text-xl font-bold text-platinum">
              {SITE.name}
            </Link>
            <p className="mt-4 font-body text-sm leading-relaxed text-platinum/60">
              {SITE.description}
            </p>
            {/* Social links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={AGENT.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-mercury/20 text-platinum/50 transition-all duration-300 hover:border-mercury/60 hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href={AGENT.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-mercury/20 text-platinum/50 transition-all duration-300 hover:border-mercury/60 hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>
              <a
                href={AGENT.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-mercury/20 text-platinum/50 transition-all duration-300 hover:border-mercury/60 hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          <div data-footer-col>
            <h4 className="mb-4 font-bebas text-sm uppercase tracking-[0.2em] text-mercury">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS_FLAT.map((link) => (
                <li key={link.href}>
                  <MagneticElement strength={0.15} radius={60}>
                    <Link
                      href={link.href}
                      className="relative font-body text-sm text-platinum/60 transition-colors duration-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-[width] after:duration-300 hover:after:w-full"
                    >
                      {link.label}
                    </Link>
                  </MagneticElement>
                </li>
              ))}
            </ul>
          </div>

          <div data-footer-col>
            <h4 className="mb-4 font-bebas text-sm uppercase tracking-[0.2em] text-mercury">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <span className="font-body text-sm text-platinum/60">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-footer-col>
            <h4 className="mb-4 font-bebas text-sm uppercase tracking-[0.2em] text-mercury">
              Contact
            </h4>
            <ul className="space-y-3 font-body text-sm text-platinum/60">
              <li>{SITE.address}</li>
              <li>
                <a
                  href={`tel:${SITE.phone}`}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="pt-1 font-body text-xs text-platinum/30">
                License #{SITE.license}
              </li>
            </ul>
          </div>
        </div>

        <div ref={borderRef} className="mt-16 origin-center border-t border-mercury/20 pt-8 text-center">
          <p data-footer-copyright className="font-body text-xs text-platinum/40">
            &copy; {new Date().getFullYear()} {SITE.name} | {SITE.brokerage}.
            All rights reserved. Licensed Texas Real Estate Broker #{SITE.license}.
            Data deemed reliable but not guaranteed.
          </p>
        </div>
      </Container>
    </footer>
  );
}
