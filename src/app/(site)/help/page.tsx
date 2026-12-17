import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/JsonLd";
import { cityPages } from "@/data/cities";
import { coreFaqs } from "@/data/entity";
import { guides } from "@/data/guides";
import { languagePages } from "@/data/languages";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "University Application Help UK",
  description:
    "Free UNIADS help centre for UK university applications, student finance, mature students, no A-Levels, foundation years, UCAS and city-by-city guidance.",
  alternates: { canonical: "/help" },
  keywords: [
    "university application help UK",
    "how to apply to university",
    "student finance help",
    "education consultant UK",
  ],
};

export default async function HelpHubPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";
  const visibleGuides = query
    ? guides.filter((guide) =>
        [guide.title, guide.description, guide.summary, ...guide.keywords]
          .join(" ")
          .toLowerCase()
          .includes(query),
      )
    : guides;

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(coreFaqs, `${siteConfig.domain}/help`),
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Help", path: "/help" },
            ],
            siteConfig.domain,
          ),
        ]}
      />
      <PageHero
        eyebrow="Help centre"
        title="University application help for UK students"
        description="Clear answers for applying to university, student finance, mature study, no A-Levels, foundation years and more. UNIADS counselling is free."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="display text-3xl text-navy">Guides</h2>
          {query ? (
            <p className="mt-3 text-sm text-muted">
              Showing guides matching “{q}”.
            </p>
          ) : null}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {(visibleGuides.length ? visibleGuides : guides).map((guide) => (
              <Link
                key={guide.slug}
                href={`/help/${guide.slug}`}
                className="border border-line p-5 transition hover:border-navy"
              >
                <h3 className="font-bold text-navy">{guide.title}</h3>
                <p className="mt-2 text-sm text-muted">{guide.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="display text-3xl text-navy">Help by city</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {cityPages.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/university-application/${city.slug}`}
                  className="block bg-white px-4 py-3 font-semibold text-navy hover:text-teal"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="display text-3xl text-navy">Start in your language</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li>
              <Link
                href="/apply-to-university"
                className="block border border-line px-4 py-3 font-semibold text-navy hover:border-navy"
              >
                English
              </Link>
            </li>
            {languagePages.map((language) => (
              <li key={language.code}>
                <Link
                  href={`/apply-to-university/${language.code}`}
                  className="block border border-line px-4 py-3 font-semibold text-navy hover:border-navy"
                  hrefLang={language.hreflang}
                >
                  {language.nativeName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="display text-3xl text-navy">Common questions</h2>
          <FaqList faqs={coreFaqs} />
        </div>
      </section>
    </>
  );
}
