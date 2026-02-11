import { getClient, withOpenAIErrorHandling } from "../lib/openai";
import { Product, SocialMediaPost, SocialMediaPostResponseSchema } from "../constants/schemas";
import { config } from "../utils/config";
import { HTTPError } from "../utils/errors";
import { Platform, Tone } from "../constants/enums";
import { ChatCompletionContentPart } from "openai/resources/index";

const toneDescriptions: Record<string, string> = {
  [Tone.Professional]: 'Professional and polished - maintain a business-like, credible, and authoritative voice while remaining approachable',
  [Tone.Friendly]: 'Friendly and conversational - warm, approachable, and personable, like talking to a trusted friend',
  [Tone.Enthusiastic]: 'Enthusiastic and energetic - excited, passionate, and full of positive energy to inspire action',
  [Tone.Informative]: 'Informative and educational - focus on providing value, insights, and practical knowledge in a clear way',
  [Tone.Casual]: 'Casual and relaxed - down-to-earth, laid-back, and authentic, using everyday language. Uses common slang and abbreviations where appropriate.',
  [Tone.Urgent]: 'Urgent and action-driven - create a sense of urgency and FOMO (fear of missing out), perfect for flash sales, limited-time offers, and promotional campaigns. Use phrases like "Don\'t miss out", "Limited time", "Act now", "Last chance"'
};

export async function generateSocialMediaPosts(
  product: Product,
  images?: Express.Multer.File[],
  competitorInsights?: string
): Promise<SocialMediaPost[]> {
  const prompt = buildPrompt(product, !!(images && images.length > 0), competitorInsights);
  const messageContent = buildMessageContent(prompt, images);

  return withOpenAIErrorHandling(async () => {
    const client = getClient();

    const response = await client.chat.completions.create({
      model: config.generation.model,
      messages: [{ role: "user", content: messageContent }],
      response_format: { type: "json_object" },
      temperature: config.generation.temperature,
      max_tokens: config.generation.maxTokens,
    });

    const choice = response.choices[0];
    const content = choice?.message?.content;
    if (!content) {
      throw new HTTPError(502, "The AI could not generate a response. Please try again.", "empty_response", undefined, {
        finishReason: choice?.finish_reason,
        model: response.model,
      });
    }

    const parsedResponse = JSON.parse(content);
    return SocialMediaPostResponseSchema.parse(parsedResponse).posts;
  });
}

function buildMessageContent(prompt: string, images?: Express.Multer.File[]): ChatCompletionContentPart[] {
  const content: ChatCompletionContentPart[] = [{ type: "text", text: prompt }];

  if (images && images.length > 0) {
    for (const img of images) {
      const base64 = img.buffer.toString("base64");
      content.push({
        type: "image_url",
        image_url: {
          url: `data:${img.mimetype};base64,${base64}`,
          detail: "low",
        },
      });
    }
  }

  return content;
}

const platformInstructions = [
  { platform: Platform.Twitter, hashtagStyle: 'Mix 1 product tag + 1 community tag (e.g., #ShopSmall)', style: 'Punchy and conversational' },
  { platform: Platform.Instagram, hashtagStyle: 'Mix niche, popular, and local tags', style: 'Story-driven and visual. Use line breaks for readability' },
  { platform: Platform.LinkedIn, hashtagStyle: 'Industry-specific and professional', style: 'Thought-leadership. Focus on problem-solving and business value' },
];

function buildPlatformInstructions(): string {
  return platformInstructions.map((entry, i) => {
    const p = config.platforms[entry.platform];
    return `${i + 1}. ${p.name}
   - Max Length: ${p.maxLength} chars (Strict).
   - Hashtags: Max ${p.hashtagLimit}. ${entry.hashtagStyle}.
   - Style: ${entry.style}.`;
  }).join('\n\n');
}

function buildPrompt(product: Product, hasImages: boolean, competitorInsights?: string): string {
  const toneGuidance = toneDescriptions[product.tone];

  const name = product.name;
  const description = product.description
  const category = product.category ? product.category : null;

  const imageGuidance = hasImages
    ? '\n\nIMAGES PROVIDED: Product images are attached. Use visual details and specific features visible in the photos from the images to create more vivid and accurate descriptions in your posts.'
    : '';

  const platformList = Object.values(Platform).map(p => `"${p}"`).join(', ');

  return `You are a Social Media Marketing Expert for Small Businesses. Your goal is to generate high-performing posts that sound human, authentic, and engaging.

PRODUCT DATA:
- Name: ${name}
- Description: ${description}
- Price: $${product.price}
${category ? `- Category: ${category}` : ""}${imageGuidance}

VOICE GUIDELINES:
- Selected Tone: ${product.tone.toUpperCase()}
- Strategy: ${toneGuidance}

Generate ${config.generation.defaultPostCount} authentic posts across the following platforms:

${buildPlatformInstructions()}

${competitorInsights ? `COMPETITIVE INTELLIGENCE:
The following competitor analysis was gathered from web research. Use these insights to differentiate our product and craft more compelling, market-aware posts:

${competitorInsights}

` : ''}CRITICAL REQUIREMENTS:
- Every post MUST end with a Call to Action (CTA).
- Stay within character limits INCLUDING all hashtags and emojis.${competitorInsights ? '\n- Use competitive insights to highlight unique advantages and positioning.' : ''}
- Return ONLY valid JSON.

RESPONSE FORMAT:
Return a JSON object with the key "posts".
The value must be an array of objects.
Each object must have:
- "platform": (Must be one of: ${platformList})
- "content": (The generated post text)
`;
}
