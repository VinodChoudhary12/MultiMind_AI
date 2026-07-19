import type { Control } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  MAX_PROMPT_LENGTH,
  type PromptFormValues,
} from "@/schemas/prompt.schema";

interface PromptInputProps {
  control: Control<PromptFormValues>;
  characterCount: number;
  disabled?: boolean;
}

export default function PromptInput({
  control,
  characterCount,
  disabled = false,
}: PromptInputProps) {
  return (
    <FormField
      control={control}
      name="prompt"
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <div className="relative">
              <Textarea
                {...field}
                disabled={disabled}
                placeholder="Ask anything... Compare answers from OpenAI, Llama, and Gemini."
                rows={6}
                maxLength={MAX_PROMPT_LENGTH}
                className="resize-none rounded-xl pr-24 text-base"
              />

              <div className="pointer-events-none absolute bottom-3 right-3 text-xs text-muted-foreground">
                {characterCount}/{MAX_PROMPT_LENGTH}
              </div>
            </div>
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
