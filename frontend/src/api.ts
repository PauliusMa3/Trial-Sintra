export type Tone = "professional" | "friendly" | "enthusiastic" | "informative" | "casual" | "urgent";

export interface Product {
  name: string;
  description: string;
  price: number;
  category?: string;
  tone?: Tone;
}

interface GeneratePostsResponse {
  posts: Array<{
    platform: "twitter" | "instagram" | "linkedin";
    content: string;
  }>;
  generated_at: string;
  count: number;
}

interface APIError {
  code: string;
  message: string;
  details?: unknown;
  requestId?: string;
}

export class APIRequestError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public errorType: string,
    public details?: unknown,
    public requestId?: string
  ) {
    super(message);
    this.name = "APIRequestError";
  }
}

export interface FieldError {
  field: string;
  message: string;
}

export interface NormalizedError {
  message: string;
  requestId?: string;
  fieldErrors: FieldError[];
}

export function normalizeError(error: unknown): NormalizedError {
  if (error instanceof APIRequestError) {
    const fieldErrors: FieldError[] = [];
    if (error.statusCode === 400 && Array.isArray(error.details)) {
      fieldErrors.push(...(error.details as FieldError[]));
    }
    return {
      message: error.message,
      requestId: error.requestId,
      fieldErrors,
    };
  }

  return {
    message: "An unexpected error occurred. Please try again.",
    fieldErrors: [],
  };
}

export interface SSEEvent {
  type: "status" | "delta" | "done" | "error";
  data: string;
}

export async function* streamCompetitorAnalysis(
  product: Product,
  signal?: AbortSignal
): AsyncGenerator<SSEEvent> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/social-media-posts/competitor-analysis`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product }),
      signal,
    }
  );

  const requestId = response.headers.get("X-Request-ID") || undefined;  

  if (!response.ok) {
    const errorData: APIError = await response.json().catch(() => ({
      code: "unknown_error",
      message: "An unexpected error occurred",
    }));
    throw new APIRequestError(
      errorData.message,
      response.status,
      errorData.code,
      errorData.details,
      requestId
    );
  }

  const reader = response.body?.getReader();
  if (!reader) throw new APIRequestError("No response stream", 0, "stream_error", null, requestId);

  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data: ")) continue;
        try {
          const event: SSEEvent = JSON.parse(trimmed.slice(6));
          if (event.type === "error") {
            throw new APIRequestError(event.data, 0, "stream_error", null, requestId);
          }
          yield event;
        } catch (e) {
          if (e instanceof APIRequestError) throw e;
          // skip malformed JSON events
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}

export async function generatePosts(
  product: Product,
  images?: File[],
  competitorInsights?: string
): Promise<GeneratePostsResponse> {
  try {
    const formData = new FormData();
    formData.append("product", JSON.stringify(product));

    if (competitorInsights) {
      formData.append("competitorInsights", competitorInsights);
    }

    if (images && images.length > 0) {
      images.forEach((image) => {
        formData.append("images", image);
      });
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/social-media-posts`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData: APIError = await response.json().catch(() => ({
        code: "unknown_error",
        message: "An unexpected error occurred",
      }));

      const requestId = errorData.requestId || response.headers.get("X-Request-ID") || undefined;

      throw new APIRequestError(
        errorData.message,
        response.status,
        errorData.code,
        errorData.details,
        requestId
      );
    }

    return response.json();
  } catch (error) {
    if (error instanceof APIRequestError) {
      throw error;
    }

    throw new APIRequestError(
      "Network error. Please check your connection and try again.",
      0,
      "network_error"
    );
  }
}
