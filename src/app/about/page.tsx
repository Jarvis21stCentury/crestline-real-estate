import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { TeamSection } from "@/components/about/TeamSection";
import { ValuesSection } from "@/components/about/ValuesSection";
import { CredentialsSection } from "@/components/about/CredentialsSection";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: { absolute: "The Team Behind Your Deal | The Khan Group" },
  description:
    "Meet The Khan Group: a broker-led Dallas-Fort Worth real estate team covering residential, commercial, land, and investment under JPAR Real Estate.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <TeamSection />
      <ValuesSection />
      <CredentialsSection />
      <CTASection />
    </>
  );
}
