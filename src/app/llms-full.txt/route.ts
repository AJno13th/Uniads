import { coreFaqs, entityFacts, llmsSummary } from "@/data/entity";
import { guides } from "@/data/guides";

export function GET() {
  const guidesBlock = guides
    .map(
      (guide) =>
        `### ${guide.title}\nURL: ${entityFacts.url}/help/${guide.slug}\n${guide.summary}\n\n${guide.faqs
          .map((faq) => `Q: ${faq.q}\nA: ${faq.a}`)
          .join("\n\n")}`,
    )
    .join("\n\n");

  const faqBlock = coreFaqs
    .map((faq) => `Q: ${faq.q}\nA: ${faq.a}`)
    .join("\n\n");

  const body = `${llmsSummary()}

## Core FAQs
${faqBlock}

## Guide answers
${guidesBlock}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
