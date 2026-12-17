import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { Button } from "@/components/Button";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/JsonLd";
import { cityPages, getCityPage, partnersForCity } from "@/data/cities";
import { siteConfig, whatsappLink } from "@/data/site";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cityPages.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const page = getCityPage(city);
  if (!page) return { title: "University application" };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/university-application/${page.slug}` },
  };
}

export default async function CityApplicationPage({ params }: Props) {
  const { city } = await params;
  const page = getCityPage(city);
  if (!page) notFound();

  const partners = partnersForCity(page.name);
  const faqs = [
    {
      q: `How do I apply to university in ${page.name}?`,
      a: `Contact UNIADS, share your age, qualifications, residency status and preferred study mode, then we help you choose a course, apply and complete student finance. Support is free.`,
    },
    {
      q: `Can I study in ${page.name} with no A-Levels?`,
      a: `Often yes, especially if you are 21 or over. UNIADS checks the entry rule for each partner course serving ${page.name} or nearby campuses.`,
    },
    {
      q: `Is UNIADS help in ${page.name} free?`,
      a: "Yes. Counselling, application support and student finance guidance are free to the student.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(faqs, `${siteConfig.domain}/university-application/${page.slug}`),
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Help", path: "/help" },
              {
                name: page.title,
                path: `/university-application/${page.slug}`,
              },
            ],
            siteConfig.domain,
          ),
        ]}
      />
      <PageHero
        eyebrow={page.name}
        title={page.h1}
        description={page.intro}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-lg leading-relaxed text-navy">{page.localNote}</p>
          <ul className="mt-8 space-y-2 text-navy">
            {[
              "Free course matching and application support",
              "Student finance and childcare grant guidance",
              "Options for mature students and applicants without A-Levels",
              "Weekday, evening, weekend and 2-days-a-week timetables where available",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-olive">✓</span>
                {item}
              </li>
            ))}
          </ul>

          {partners.length > 0 && (
            <>
              <h2 className="display mt-12 text-3xl text-navy">
                Partner options linked to {page.name}
              </h2>
              <ul className="mt-6 space-y-2">
                {partners.map((partner) => (
                  <li key={partner.slug}>
                    <Link
                      href={`/courses/${partner.slug}`}
                      className="font-semibold text-navy hover:text-teal"
                    >
                      {partner.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="display mt-12 text-3xl text-navy">Questions</h2>
          <FaqList faqs={faqs} />

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/apply" variant="olive">
              Apply from {page.name}
            </Button>
            <Button href={whatsappLink()} variant="secondary" external>
              WhatsApp UNIADS
            </Button>
            <Button href="/help" variant="ghost">
              All help guides
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
