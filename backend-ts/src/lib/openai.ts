import OpenAI from "openai";
import { ZodError } from "zod";
import { env, config } from "../utils/config";
import { HTTPError } from "../utils/errors";

let client: OpenAI | null = null;

export function getClient(): OpenAI {
  if (!client) {
    client = new OpenAI({
      apiKey: env.OPENAI_API_KEY,
      timeout: config.api.timeout,
      maxRetries: config.api.retries,
    });
  }
  return client;
}

/**
 * Converts any OpenAI-related error into a user-friendly HTTPError.
 */
export function toHTTPError(error: unknown): HTTPError {
  if (error instanceof HTTPError) return error;

  const apiCause = (err: InstanceType<typeof OpenAI.APIError>) => ({
    status: err.status,
    message: err.message,
    type: err.type,
    code: err.code,
    requestId: err.requestID,
    stack: err.stack,
  });

  if (error instanceof OpenAI.APIConnectionTimeoutError) {
    return new HTTPError(504, "The AI took too long to respond. Please try again.", "gateway_timeout", undefined, apiCause(error));
  }

  if (error instanceof OpenAI.APIError) {
    const cause = apiCause(error);
    if (error.status === 401) {
      return new HTTPError(500, "Something went wrong on our end. Please try again later.", "config_error", undefined, cause);
    }
    if (error.status === 429) {
      return new HTTPError(429, "Rate limit exceeded. Try again in a moment.", "rate_limit", undefined, cause);
    }
    return new HTTPError(error.status || 502, "The AI service is temporarily unavailable. Please try again.", "upstream_error", undefined, cause);
  }

  if (error instanceof SyntaxError) {
    return new HTTPError(502, "The AI returned an invalid response. Please try again.", "parse_error", undefined, {
      message: error.message,
      stack: error.stack,
    });
  }

  if (error instanceof ZodError) {
    return new HTTPError(502, "The AI returned an unexpected response. Please try again.", "schema_validation_error", undefined, {
      issues: error.issues,
    });
  }

  return new HTTPError(500, "Something went wrong. Please try again later.", "internal_error", undefined, {
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
  });
}

/**
 * Wraps an async operation with OpenAI error handling.
 * Catches any error, converts it to an HTTPError, and re-throws.
 */
export async function withOpenAIErrorHandling<T>(
  operation: () => Promise<T>
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    throw toHTTPError(error);
  }
}
