import type { Metadata } from "next";
import { AnimatedPageHeader } from "@/components/listings/AnimatedPageHeader";
import { ListingsGrid } from "@/components/listings/ListingsGrid";
import { Marquee } from "@/components/ui/Marquee";
import { RESIDENTIAL_LISTINGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Residential Listings",
  description:
    "Browse active single-family homes across the Dallas-Fort Worth metroplex listed by Raza Khan, Licensed Texas Real Estate Broker.",
};

export default function ResidentialPage() {
  return (
    <>
      <AnimatedPageHeader
        eyebrow="Browse DFW"
        titleLine1="Residential"
        titleLine2="Listings"
        subtitle={`${RESIDENTIAL_LISTINGS.length} active single-family homes across Dallas-Fort Worth. All JPAR® MLS-listed — click any card to view full details.`}
      />

      <Marquee
        items={["Single-Family", "DFW Metro", "Active Listings", "MLS Listed", "JPAR®", "Move-In Ready", "Dallas", "Fort Worth"]}
        speed={35}
        dark
      />

      <ListingsGrid listings={RESIDENTIAL_LISTINGS} />
    </>
  );
}
