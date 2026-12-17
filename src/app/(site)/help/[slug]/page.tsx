import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { Button } from "@/components/Button";
import {
  JsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
  speakableJsonLd,
} from "@/components/JsonLd";
import { getGuide, guides } from "@/data/guides";
import { siteConfig, whatsappLink } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Help" };
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: `/help/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${siteConfig.domain}/help/${guide.slug}`;
  const related = guide.related
    .map((relatedSlug) => getGuide(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(guide.faqs, url),
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Help", path: "/help" },
              { name: guide.title, path: `/help/${guide.slug}` },
            ],
            siteConfig.domain,
          ),
          speakableJsonLd(url, ["h1", ".speakable-summary"]),
          ...(guide.steps
            ? [
                howToJsonLd({
                  name: guide.h1,
                  description: guide.summary,
                  steps: guide.steps,
                  url,
                }),
              ]
            : []),
        ]}
      />
      <PageHero
        eyebrow="University application help"
        title={guide.h1}
        description={guide.summary}
      />

      <article className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="speakable-summary text-lg leading-relaxed text-navy">
            {guide.summary}
          </p>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="display text-3xl text-navy">{section.heading}</h2>
              <p className="mt-4 leading-relaxed text-muted">{section.body}</p>
            </section>
          ))}

          {guide.steps && (
            <section className="mt-10">
              <h2 className="display text-3xl text-navy">Steps</h2>
              <ol className="mt-6 space-y-3">
                {guide.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-navy">
                    <span className="font-bold text-olive">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="mt-12">
            <h2 className="display text-3xl text-navy">Questions people ask</h2>
            <FaqList faqs={guide.faqs} />
          </section>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/apply" variant="olive">
              Apply now — free
            </Button>
            <Button href={whatsappLink()} variant="secondary" external>
              WhatsApp UNIADS
            </Button>
            <Button href="/help" variant="ghost">
              All guides
            </Button>
          </div>

          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-teal">
                Related help
              </h2>
              <ul className="mt-4 space-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/help/${item.slug}`}
                      className="font-semibold text-navy hover:text-teal"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
