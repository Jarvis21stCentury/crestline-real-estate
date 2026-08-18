import type { Metadata } from "next";
import { AnimatedPageHeader } from "@/components/listings/AnimatedPageHeader";
import { OfferingsSection } from "@/components/listings/OfferingsSection";
import { ProcessSection } from "@/components/listings/ProcessSection";
import { PastWorkSection } from "@/components/listings/PastWorkSection";
import { Marquee } from "@/components/ui/Marquee";
import { CTASection } from "@/components/home/CTASection";
import { INVESTMENT_OFFERINGS, INVESTMENT_PROCESS, INVESTMENT_PAST_WORK } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Real Estate Investment Advisory, DFW | The Khan Group" },
  description:
    "Rental portfolios, commercial holdings, and 1031 exchange coordination across Dallas-Fort Worth, with cap rate and cash flow modeling done up front.",
  alternates: { canonical: "/investment" },
};

export default function InvestmentPage() {
  return (
    <>
      <AnimatedPageHeader
        eyebrow="Investment Advisory"
        titleLine1="Investment"
        titleLine2="Advisory"
        subtitle="Cap rate analysis, rental projections, and 1031 exchange coordination for investors building DFW portfolios."
      />

      <Marquee
        items={["Cap Rate Analysis", "Cash Flow", "1031 Exchange", "Portfolio Building", "DFW", "Dallas", "Fort Worth"]}
        speed={35}
        dark
      />

      <OfferingsSection
        eyebrow="What We Offer"
        title={
          <>
            <span className="font-cormorant">Investment </span>
            <span className="font-bebas">SERVICES</span>
          </>
        }
        description="Cross-disciplinary insight across residential and commercial assets for investors building DFW portfolios."
        offerings={INVESTMENT_OFFERINGS}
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
        steps={INVESTMENT_PROCESS}
      />

      <PastWorkSection
        eyebrow="Representative Work"
        title={
          <>
            <span className="font-cormorant">Portfolios We&apos;ve </span>
            <span className="font-playfair italic">Helped Build</span>
          </>
        }
        description="A sample of the investment transactions we handle across Dallas-Fort Worth."
        items={INVESTMENT_PAST_WORK}
      />

      <CTASection />
    </>
  );
}
