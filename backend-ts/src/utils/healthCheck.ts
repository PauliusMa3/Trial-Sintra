import { getClient } from "../lib/openai";

interface OpenAIStatus {
  operational: boolean;
  error?: string;
}

/**
 * Check OpenAI API connectivity
 * Makes a lightweight API call to verify the service is reachable
 */
export async function checkOpenAIHealth(): Promise<OpenAIStatus> {
  try {
    const client = getClient();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    await client.models.list({
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    return { operational: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    return {
      operational: false,
      error: errorMessage,
    };
  }
}
