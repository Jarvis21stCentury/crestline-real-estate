import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE, SERVED_CITIES } from "@/lib/constants";

/**
 * Service area (task 3.6).
 *
 * The ranking value here is the HTML text of the city names — search engines
 * can't read map pins, and a default Google Maps iframe is heavy and generic,
 * so there isn't one. Raza asked to skip the custom SVG map as well, so the
 * city grid carries the section on its own.
 *
 * Keep the city names as selectable text. They become links to city pages in a
 * later phase, which is why each one already sits in its own <li>.
 *
 * TODO (Raza owes — Appendix A #6): confirm the final city list in
 * SERVED_CITIES.
 */
export function ServiceAreaSection() {
  return (
    <section className="bg-oxford py-28 sm:py-36">
      <Container className="max-w-4xl">
        <SectionHeading
          dark
          eyebrow="Where We Work"
          title={
            <>
              <span className="font-cormorant">Across the </span>
              <span className="font-bebas">METROPLEX</span>
            </>
          }
          description="The entire Dallas-Fort Worth metroplex, with the deepest experience across four counties."
        />

        <ul className="mb-12 flex flex-wrap justify-center gap-3">
          {SITE.counties.map((county) => (
            <li
              key={county}
              className="rounded-full border border-gold/40 px-4 py-1.5 font-bebas text-xs uppercase tracking-[0.18em] text-gold"
            >
              {county}
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap justify-center gap-x-3 gap-y-3 sm:gap-x-4">
          {SERVED_CITIES.map((city) => (
            <li
              key={city}
              className="rounded-lg border border-mercury/20 bg-white/[0.04] px-4 py-2 font-body text-sm text-platinum transition-colors duration-300 hover:border-mercury/50 hover:text-white"
            >
              {city}
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center font-body text-sm text-platinum/70">
          Commercial and land representation extends into Kaufman, Rockwall, and
          other North Texas submarkets.
        </p>
      </Container>
    </section>
  );
}
