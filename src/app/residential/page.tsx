import type { Metadata } from "next";
import { AnimatedPageHeader } from "@/components/listings/AnimatedPageHeader";
import { OfferingsSection } from "@/components/listings/OfferingsSection";
import { ProcessSection } from "@/components/listings/ProcessSection";
import { PastWorkSection } from "@/components/listings/PastWorkSection";
import { Marquee } from "@/components/ui/Marquee";
import { CTASection } from "@/components/home/CTASection";
import { RESIDENTIAL_OFFERINGS, RESIDENTIAL_PROCESS, RESIDENTIAL_PAST_WORK } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Residential Real Estate Agents in Dallas-Fort Worth | The Khan Group" },
  description:
    "Buyer and seller representation at every price point across the Dallas-Fort Worth metroplex, with pricing built on comparable sales, not estimates.",
  alternates: { canonical: "/residential" },
};

export default function ResidentialPage() {
  return (
    <>
      <AnimatedPageHeader
        eyebrow="Residential Real Estate"
        titleLine1="Residential"
        titleLine2="Real Estate"
        subtitle="Full-service buyer and seller representation across Dallas-Fort Worth, at every price point."
      />

      <Marquee
        items={["Single-Family", "Buyers", "Sellers", "DFW Metro", "PSA Certified", "Dallas", "Fort Worth"]}
        speed={35}
        dark
      />

      <OfferingsSection
        eyebrow="What We Offer"
        title={
          <>
            <span className="font-cormorant">Residential </span>
            <span className="font-bebas">SERVICES</span>
          </>
        }
        description="Broker-level analysis on every home — whether you're buying your first, selling to move up, or building a rental portfolio."
        offerings={RESIDENTIAL_OFFERINGS}
      />

      <ProcessSection
        eyebrow="How It Works"
        title={
          <>
            <span className="font-cormorant">The </span>
            <span className="font-bebas">PROCESS</span>
          </>
        }
        description="A clear, structured path from first conversation to closing."
        steps={RESIDENTIAL_PROCESS}
      />

      <PastWorkSection
        eyebrow="Representative Work"
        title={
          <>
            <span className="font-cormorant">Homes We&apos;ve </span>
            <span className="font-playfair italic">Helped Close</span>
          </>
        }
        description="A sample of the residential transactions we handle across Dallas-Fort Worth."
        items={RESIDENTIAL_PAST_WORK}
      />

      <CTASection />
    </>
  );
}
