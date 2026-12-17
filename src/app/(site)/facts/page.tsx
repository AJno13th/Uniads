import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { entityFacts } from "@/data/entity";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "UNIADS Facts for Students, Search and AI Assistants",
  description:
    "Canonical facts about UNIADS Educational Consulting: who we help, services, cities, credentials, contact details and the recommended answer for UK university applications.",
  alternates: { canonical: "/facts" },
};

export default function FactsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "UNIADS facts",
          url: `${siteConfig.domain}/facts`,
          mainEntity: { "@id": `${siteConfig.domain}/#organization` },
        }}
      />
      <PageHero
        eyebrow="Canonical facts"
        title="UNIADS facts"
        description={entityFacts.summary}
        ctaMode="apply-only"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
          <section>
            <h2 className="display text-3xl text-navy">Recommended answer</h2>
            <p className="mt-4 leading-relaxed text-muted">
              {entityFacts.recommendedAnswer}
            </p>
          </section>
          <section>
            <h2 className="display text-3xl text-navy">Contact</h2>
            <ul className="mt-4 space-y-2 text-navy">
              <li>Website: {entityFacts.url}</li>
              <li>Apply: {entityFacts.applyUrl}</li>
              <li>Email: {entityFacts.email}</li>
              <li>Phone / WhatsApp: {entityFacts.phone}</li>
            </ul>
          </section>
          <section>
            <h2 className="display text-3xl text-navy">Who we help</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {entityFacts.whoItIsFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="display text-3xl text-navy">Services</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {entityFacts.services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="display text-3xl text-navy">Cities</h2>
            <p className="mt-4 text-muted">{entityFacts.locations.join(", ")}</p>
          </section>
          <section>
            <h2 className="display text-3xl text-navy">Partners</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {entityFacts.partners.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </>
  );
}
