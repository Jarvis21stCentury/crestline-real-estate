import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { WhoWeServe } from "@/components/home/WhoWeServe";
import { Testimonials } from "@/components/home/Testimonials";
import { Services } from "@/components/home/Services";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";
import { AnimatedDivider } from "@/components/ui/AnimatedDivider";
import { Marquee } from "@/components/ui/Marquee";

const MARQUEE_ITEMS = [
  "$50M+ Closed in North Texas",
  "9+ Years of Experience",
  "CCIM Institute Credentials",
  "Realtors Land Institute",
  "JPAR Agent of the Year Finalist 2023",
  "Circle of Excellence 2021 & 2022",
  "Residential · Commercial · Land",
  "214-986-7461",
];

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <WhoWeServe />
      <Marquee items={MARQUEE_ITEMS} />
      <AnimatedDivider from="bone" to="white" />
      <Testimonials />
      <AnimatedDivider from="white" to="bone" />
      <Services />
      <AnimatedDivider from="bone" to="white" />
      <FAQ />
      <CTASection />
    </>
  );
}
