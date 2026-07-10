import type { Metadata } from "next";
import { AnimatedPageHeader } from "@/components/listings/AnimatedPageHeader";
import { ListingsGrid } from "@/components/listings/ListingsGrid";
import { Marquee } from "@/components/ui/Marquee";
import { COMMERCIAL_LISTINGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Commercial & Land",
  description:
    "Commercial, land, and lease listings in Dallas-Fort Worth. Raza Khan — CCIM Institute and Realtors Land Institute credentials.",
};

export default function CommercialPage() {
  return (
    <>
      <AnimatedPageHeader
        eyebrow="Browse DFW"
        titleLine1="Commercial"
        titleLine2="& Land"
        subtitle="Retail, commercial, and land listings across Dallas-Fort Worth. CCIM Institute & Realtors Land Institute credentials on every deal."
      />

      <Marquee
        items={["Commercial", "Land", "Lease", "CCIM Institute", "Realtors Land Institute", "DFW", "Dallas", "Fort Worth"]}
        speed={35}
        dark
      />

      <ListingsGrid
        listings={COMMERCIAL_LISTINGS}
        emptyNote="Commercial & land inventory varies. Contact Raza directly for off-market opportunities — 214-986-7461."
      />
    </>
  );
}
