import { SITE, AGENT, TEAM, FAQ_ITEMS } from "@/lib/constants";

/**
 * JSON-LD structured data (task 2.3).
 *
 * Everything here is derived from src/lib/constants.ts rather than retyped, so
 * the schema can never drift from what the pages actually render — which is the
 * whole point of the FAQ block in particular: validators compare the two.
 *
 * Verify with validator.schema.org AND Google's Rich Results Test on staging
 * before launch.
 */

const ORG_ID = `${SITE.url}/#organization`;

function jsonLd(data: unknown) {
  // JSON.stringify escapes nothing that matters for JSON-LD except `<`, which
  // could otherwise close the script tag early.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function OrganizationSchema() {
  const people = TEAM.map((member) => {
    const person: Record<string, unknown> = {
      "@type": "Person",
      name: member.name,
      jobTitle: member.title,
      worksFor: { "@id": ORG_ID },
    };
    // TODO (Raza owes — Appendix A #8): Arsalan's license number. Omitted
    // rather than guessed; an invented license number is a TREC problem.
    if (member.license) {
      person.identifier = {
        "@type": "PropertyValue",
        name: "Texas Real Estate License",
        value: member.license,
      };
    }
    if (member.photo) person.image = `${SITE.url}${member.photo}`;
    return person;
  });

  const graph = [
    {
      "@type": "RealEstateAgent",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      telephone: SITE.phone,
      email: SITE.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.addressParts.street,
        addressLocality: SITE.addressParts.city,
        addressRegion: SITE.addressParts.region,
        postalCode: SITE.addressParts.postalCode,
        addressCountry: SITE.addressParts.country,
      },
      areaServed: [
        { "@type": "Place", name: "Dallas-Fort Worth Metroplex" },
        ...SITE.counties.map((county) => ({
          "@type": "AdministrativeArea",
          name: `${county}, Texas`,
        })),
      ],
      parentOrganization: {
        "@type": "Organization",
        name: SITE.parentOrganization,
      },
      sameAs: [
        AGENT.social.facebook,
        AGENT.social.instagram,
        AGENT.social.linkedin,
      ],
      employee: people,
    },
    ...people,
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLd({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}

/**
 * Homepage FAQPage block (task 2.3 step 2). Built from FAQ_ITEMS, the same
 * array the accordion renders — so the "schema matches on-page text" acceptance
 * test holds by construction.
 */
export function FaqSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }),
      }}
    />
  );
}
