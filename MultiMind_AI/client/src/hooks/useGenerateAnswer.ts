import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { aiService } from "@/services/api/ai.service";
import type { GenerateAnswerRequest } from "@/types/ai";

export function useGenerateAnswer() {
  return useMutation({
    mutationFn: (payload: GenerateAnswerRequest) =>
      aiService.generateAnswer(payload),

    onSuccess: (response) => {
      console.log("AI Response:", response);
    },

    onError: (error: Error) => {
      console.error("Generate Answer Error:", error);

      toast.error(
        error.message || "Something went wrong while generating the answer.",
      );
    },
  });
}
