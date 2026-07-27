import type { Metadata } from "next";
import { AnimatedPageHeader } from "@/components/listings/AnimatedPageHeader";
import { ListingsGrid } from "@/components/listings/ListingsGrid";
import { Marquee } from "@/components/ui/Marquee";
import { LAND_LISTINGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Land Listings",
  description:
    "Raw land, transitional land, and subdivision-ready parcels across Dallas-Fort Worth. Raza Khan — Realtors Land Institute (RLI) credentials.",
};

export default function LandPage() {
  return (
    <>
      <AnimatedPageHeader
        eyebrow="Browse DFW"
        titleLine1="Land"
        titleLine2="Listings"
        subtitle="Raw land, transitional parcels, and subdivision development sites across Dallas-Fort Worth. Realtors Land Institute (RLI) credentials on every deal."
      />

      <Marquee
        items={["Raw Land", "Transitional Land", "Subdivision Development", "Realtors Land Institute", "Site Selection", "DFW", "Dallas", "Fort Worth"]}
        speed={35}
        dark
      />

      <ListingsGrid
        listings={LAND_LISTINGS}
        emptyNote="Land inventory varies and moves fast off-market. Contact Raza directly for current parcels — 214-986-7461."
      />
    </>
  );
}
