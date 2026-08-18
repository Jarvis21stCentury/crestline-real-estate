import type { Metadata } from "next";
import { AnimatedPageHeader } from "@/components/listings/AnimatedPageHeader";
import { ListingsGrid } from "@/components/listings/ListingsGrid";
import { Marquee } from "@/components/ui/Marquee";
import { LAND_LISTINGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Land & Development in Dallas-Fort Worth | The Khan Group" },
  description:
    "Raw land, transitional parcels, and subdivision-ready sites across North Texas, backed by REALTORS Land Institute credentials for site analysis.",
  alternates: { canonical: "/land" },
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
        emptyNote="Land inventory varies and moves fast off-market. Contact the team directly for current parcels — 214-986-7461."
      />
    </>
  );
}
