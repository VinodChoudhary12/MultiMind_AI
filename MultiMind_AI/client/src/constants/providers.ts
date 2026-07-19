/**
 * AI Provider Names
 * Centralized to avoid magic strings across the application.
 */

export const AI_PROVIDERS = {
  OPENAI: "OpenAI",
  LLAMA: "Llama",
  GEMINI: "Gemini",
} as const;

export const PROVIDER_LIST = [
  AI_PROVIDERS.OPENAI,
  AI_PROVIDERS.LLAMA,
  AI_PROVIDERS.GEMINI,
] as const;

export type AIProvider = (typeof PROVIDER_LIST)[number];
