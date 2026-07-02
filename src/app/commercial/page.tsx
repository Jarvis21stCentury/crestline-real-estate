import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ListingsGrid } from "@/components/listings/ListingsGrid";
import { COMMERCIAL_LISTINGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Commercial & Land",
  description:
    "Commercial, land, and lease listings in Dallas-Fort Worth. Raza Khan — CCIM Institute and Realtors Land Institute credentials.",
};

export default function CommercialPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-oxford pb-20 pt-44 sm:pb-24 sm:pt-52">
        <Container>
          <p className="mb-4 font-bebas text-sm uppercase tracking-[0.2em] text-mercury/60">
            Browse DFW
          </p>
          <h1
            className="max-w-2xl font-bebas text-5xl leading-none text-platinum sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ viewTransitionName: "page-title" }}
          >
            Commercial
            <br />
            <span className="font-cormorant italic text-mercury/70">&amp; Land</span>
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-mercury/60">
            Retail, commercial, and land listings across Dallas-Fort Worth.
            CCIM Institute &amp; Realtors Land Institute credentials on every deal.
          </p>
        </Container>
      </section>

      {/* Listings */}
      <ListingsGrid
        listings={COMMERCIAL_LISTINGS}
        emptyNote="Commercial & land inventory varies. Contact Raza directly for off-market opportunities — 214-986-7461."
      />
    </>
  );
}
