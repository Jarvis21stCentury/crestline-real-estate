import type { Metadata } from "next";
import { AnimatedPageHeader } from "@/components/listings/AnimatedPageHeader";
import { OfferingsSection } from "@/components/listings/OfferingsSection";
import { ProcessSection } from "@/components/listings/ProcessSection";
import { PastWorkSection } from "@/components/listings/PastWorkSection";
import { Marquee } from "@/components/ui/Marquee";
import { CTASection } from "@/components/home/CTASection";
import { COMMERCIAL_OFFERINGS, COMMERCIAL_PROCESS, COMMERCIAL_PAST_WORK } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Commercial Real Estate in Dallas-Fort Worth | The Khan Group" },
  description:
    "Retail, office, industrial, and commercial lease representation across Dallas-Fort Worth, backed by CCIM Institute underwriting on every deal.",
  alternates: { canonical: "/commercial" },
};

export default function CommercialPage() {
  return (
    <>
      <AnimatedPageHeader
        eyebrow="Commercial Real Estate"
        titleLine1="Commercial"
        titleLine2="Real Estate"
        subtitle="Retail, office, and industrial representation across Dallas-Fort Worth. CCIM Institute credentials on every deal."
      />

      <Marquee
        items={["Commercial", "Retail", "Office", "Industrial", "Lease", "CCIM Institute", "DFW", "Dallas", "Fort Worth"]}
        speed={35}
        dark
      />

      <OfferingsSection
        eyebrow="What We Offer"
        title={
          <>
            <span className="font-cormorant">Commercial </span>
            <span className="font-bebas">SERVICES</span>
          </>
        }
        description="Institutional-grade underwriting applied to commercial transactions of every size."
        offerings={COMMERCIAL_OFFERINGS}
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
        steps={COMMERCIAL_PROCESS}
      />

      <PastWorkSection
        eyebrow="Representative Work"
        title={
          <>
            <span className="font-cormorant">Deals We </span>
            <span className="font-playfair italic">Close</span>
          </>
        }
        description="A sample of the commercial transactions we handle across Dallas-Fort Worth."
        items={COMMERCIAL_PAST_WORK}
      />

      <CTASection />
    </>
  );
}
