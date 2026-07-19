import { z } from "zod";

export const MAX_PROMPT_LENGTH = 2000;
export const MIN_PROMPT_LENGTH = 3;

export const promptSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(
      MIN_PROMPT_LENGTH,
      `Prompt must be at least ${MIN_PROMPT_LENGTH} characters.`,
    )
    .max(
      MAX_PROMPT_LENGTH,
      `Prompt cannot exceed ${MAX_PROMPT_LENGTH} characters.`,
    ),
});

export type PromptFormValues = z.infer<typeof promptSchema>;
