import { getClient, toHTTPError } from "../lib/openai";
import { Product } from "../constants/schemas";
import { config } from "../utils/config";
import { logger } from "../utils/logger";

export interface SSEEvent {
  type: "status" | "delta" | "done" | "error";
  data: string;
}

function buildAnalysisPrompt(product: Product): string {
  const name = product.name;
  const description = product.description
  const category = product.category ? product.category : null;

  return `Research competitors for this product using web search. Be concise — bullet points only, no paragraphs.

PRODUCT: ${name} — ${description}
PRICE: $${product.price}${category ? ` | CATEGORY: ${category}` : ""}

FORMAT (use exactly these headers):

Key Competitors
- Competitor Name ($price) — one-line positioning. [Source](url)

How We Compare
- One bullet per differentiator (price, features, gaps)

Angles for Social Posts
- 2-3 specific hooks we can use in marketing copy

RULES:
- Max 3-5 competitors, include real URLs as markdown links
- No filler, no introductions, no conclusions
- Every bullet must be actionable insight`;
}

export async function* streamCompetitorAnalysis(
  product: Product,
  signal?: AbortSignal
): AsyncGenerator<SSEEvent> {
  const client = getClient();
  const prompt = buildAnalysisPrompt(product);

  try {
    yield { type: "status", data: "Searching the web for competitors..." };

    const stream = await client.responses.create(
      {
        model: config.generation.model,
        input: prompt,
        tools: [{ type: "web_search_preview" as const, search_context_size: "medium" }],
        stream: true,
      },
      { signal }
    );

    for await (const event of stream) {
      switch (event.type) {
        case "response.web_search_call.searching":
          yield { type: "status", data: "Searching the web..." };
          break;

        case "response.web_search_call.completed":
          yield { type: "status", data: "Analyzing competitor data..." };
          break;

        case "response.output_text.delta":
          yield { type: "delta", data: event.delta };
          break;

        case "response.completed":
          yield { type: "done", data: "" };
          break;

        case "response.failed":
          logger.error("Competitor analysis stream failed", { event });
          yield { type: "error", data: "The analysis failed. Please try again." };
          break;
      }
    }
  } catch (error) {
    throw toHTTPError(error);
  }
}
