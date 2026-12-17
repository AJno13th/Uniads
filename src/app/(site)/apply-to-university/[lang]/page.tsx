import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { FaqList } from "@/components/FaqList";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import {
  getLanguagePage,
  languageAlternates,
  languagePages,
} from "@/data/languages";
import { siteConfig, whatsappLink } from "@/data/site";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return languagePages.map((page) => ({ lang: page.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const page = getLanguagePage(lang);
  if (!page) return { title: "Apply to university" };
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/apply-to-university/${page.code}`,
      languages: languageAlternates.languages,
    },
    openGraph: {
      locale: page.hreflang,
      title: page.title,
      description: page.description,
    },
  };
}

export default async function LanguageApplyPage({ params }: Props) {
  const { lang } = await params;
  const page = getLanguagePage(lang);
  if (!page) notFound();

  return (
    <>
      <JsonLd
        data={faqJsonLd(
          page.faqs,
          `${siteConfig.domain}/apply-to-university/${page.code}`,
        )}
      />
      <article lang={page.hreflang} dir={page.dir} className="bg-white">
        <section className="hero-atmosphere border-b border-line/60">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-teal">
              UNIADS · {page.nativeName}
            </p>
            <h1 className="display max-w-4xl text-[2.15rem] leading-[1.1] text-navy sm:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {page.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/apply" variant="olive">
                {page.ctaApply}
              </Button>
              <Button href={whatsappLink()} variant="secondary" external>
                {page.ctaWhatsapp}
              </Button>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <ul className="space-y-3 text-navy">
            {page.bullets.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-olive">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="display mt-12 text-3xl text-navy">
            {page.nativeName}
          </h2>
          <FaqList faqs={page.faqs} />

          <p className="mt-10 text-sm text-muted">
            <Link href="/apply-to-university" className="font-semibold text-navy hover:text-teal">
              English
            </Link>
            {" · "}
            <Link href="/help" className="font-semibold text-navy hover:text-teal">
              Help centre
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
