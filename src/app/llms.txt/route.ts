import { llmsSummary } from "@/data/entity";

export function GET() {
  return new Response(llmsSummary(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
