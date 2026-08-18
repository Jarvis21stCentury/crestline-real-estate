/**
 * GA4 conversion tracking (Phase 6).
 *
 * These four events are the conversions Raza cares about. Mark each one as a
 * key event in the GA4 UI after the first test fires — GA4 can't be told from
 * here. Verify in GA4 DebugView before launch.
 */
export const CONVERSIONS = {
  /** Contact form submitted successfully. */
  contactFormSubmit: "contact_form_submit",
  /** Any tel: link clicked, anywhere on the site. */
  phoneClick: "phone_click",
  /** A "Book a Consultation" / "Schedule Your Consultation" CTA clicked. */
  consultationBooked: "consultation_booked",
  /** Ask TKG captured a name/phone/email from a visitor. */
  askTkgLead: "ask_tkg_lead_captured",
} as const;

export type ConversionName = (typeof CONVERSIONS)[keyof typeof CONVERSIONS];

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

/**
 * Fire a GA4 event. Safe to call before (or without) GA4 loading — if the
 * measurement ID isn't configured, gtag is simply absent and this no-ops.
 */
export function trackEvent(
  name: ConversionName | string,
  params: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, params);
}
