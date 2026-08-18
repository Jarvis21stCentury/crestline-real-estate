import type { Metadata } from "next";
import { VideoHero } from "@/components/home/VideoHero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeaturedTransactions } from "@/components/home/FeaturedTransactions";
import { AskTkgSection } from "@/components/home/AskTkgSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FAQ } from "@/components/home/FAQ";
import { ServiceAreaSection } from "@/components/home/ServiceAreaSection";
import { CTASection } from "@/components/home/CTASection";
import { FaqSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  // Absolute so the layout's "%s | The Khan Group" template doesn't double the
  // brand name — task 2.2 fixes these strings exactly.
  title: { absolute: "Dallas-Fort Worth Real Estate Group | The Khan Group" },
  description:
    "Broker-led real estate team covering residential, commercial, land, and investment across Dallas-Fort Worth. Complimentary 30-minute consultation.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <FaqSchema />
      <VideoHero />
      <ServicesSection />
      <FeaturedTransactions />
      <AskTkgSection />
      <ReviewsSection />
      <FAQ />
      <ServiceAreaSection />
      <CTASection />
    </>
  );
}
