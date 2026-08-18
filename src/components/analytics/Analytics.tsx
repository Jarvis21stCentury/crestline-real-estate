"use client";

import { useEffect } from "react";
import Script from "next/script";
import { CONVERSIONS, trackEvent } from "@/lib/analytics";

/**
 * GA4 loader + global tel: click tracking (Phase 6).
 *
 * Set NEXT_PUBLIC_GA_ID (the G-XXXXXXXXXX measurement ID) in Vercel before
 * launch. Without it this renders nothing at all, so local dev and preview
 * builds don't pollute the property with junk events.
 *
 * TODO (before launch): create the GA4 property, add the ID in Vercel >
 * Settings > Environment Variables, then confirm all four CONVERSIONS appear in
 * GA4 DebugView and mark them as key events.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  // One delegated listener beats hanging an onClick on every phone number —
  // tel: links appear in the footer, contact page, and Ask TKG replies.
  useEffect(() => {
    if (!GA_ID) return;

    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a[href^='tel:']");
      if (!link) return;
      trackEvent(CONVERSIONS.phoneClick, {
        phone_number: link.getAttribute("href")?.replace("tel:", ""),
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
