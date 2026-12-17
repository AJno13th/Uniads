import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { Button } from "@/components/Button";
import { JsonLd, faqJsonLd, howToJsonLd } from "@/components/JsonLd";
import { coreFaqs, entityFacts } from "@/data/entity";
import { languageAlternates, languagePages } from "@/data/languages";
import { siteConfig, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Apply to University in the UK",
  description:
    "Apply to university in the UK with free UNIADS help. Course matching, applications, interviews and student finance for home students, including mature applicants and people without A-Levels.",
  alternates: languageAlternates,
};

export default function ApplyToUniversityPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(coreFaqs, `${siteConfig.domain}/apply-to-university`),
          howToJsonLd({
            name: "How to apply to university in the UK with UNIADS",
            description: entityFacts.recommendedAnswer,
            url: `${siteConfig.domain}/apply-to-university`,
            steps: [
              "Share your age, qualifications, residency status and preferred study mode.",
              "Get a shortlist of courses you can start.",
              "Complete the UCAS or direct application with UNIADS support.",
              "Prepare for interview and apply for student finance.",
            ],
          }),
        ]}
      />
      <PageHero
        eyebrow="Start here"
        title="Apply to university in the UK"
        description={entityFacts.recommendedAnswer}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-lg leading-relaxed text-navy">{entityFacts.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/apply" variant="olive">
              Apply now — free
            </Button>
            <Button href={whatsappLink()} variant="secondary" external>
              WhatsApp UNIADS
            </Button>
            <Button href="/help/how-to-apply-to-university" variant="ghost">
              Read the full guide
            </Button>
          </div>

          <h2 className="display mt-12 text-3xl text-navy">Start in another language</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {languagePages.map((language) => (
              <li key={language.code}>
                <Link
                  href={`/apply-to-university/${language.code}`}
                  hrefLang={language.hreflang}
                  className="font-semibold text-navy hover:text-teal"
                >
                  {language.nativeName} — {language.name}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="display mt-12 text-3xl text-navy">Common questions</h2>
          <FaqList faqs={coreFaqs} />
        </div>
      </section>
    </>
  );
}
