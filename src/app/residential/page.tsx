import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ListingsGrid } from "@/components/listings/ListingsGrid";
import { RESIDENTIAL_LISTINGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Residential Listings",
  description:
    "Browse active single-family homes across the Dallas-Fort Worth metroplex listed by Raza Khan, Licensed Texas Real Estate Broker.",
};

export default function ResidentialPage() {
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
            Residential
            <br />
            <span className="font-cormorant italic text-mercury/70">Listings</span>
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-mercury/60">
            {RESIDENTIAL_LISTINGS.length} active single-family homes across Dallas-Fort Worth.
            All JPAR® MLS-listed — click any card to view full details.
          </p>
        </Container>
      </section>

      {/* Listings */}
      <ListingsGrid listings={RESIDENTIAL_LISTINGS} />
    </>
  );
}
