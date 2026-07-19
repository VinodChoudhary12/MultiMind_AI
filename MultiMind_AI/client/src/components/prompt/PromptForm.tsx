import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Form } from "@/components/ui/form";
import { promptSchema, type PromptFormValues } from "@/schemas/prompt.schema";

import PromptInput from "./PromptInput";
import SubmitButton from "./SubmitButton";
import { useGenerateAnswer } from "@/hooks/useGenerateAnswer";
interface PromptFormProps {
  onGenerate: (prompt: string) => Promise<void>;
  loading: boolean;
}
export default function PromptForm({ onGenerate, loading }: PromptFormProps) {
  const form = useForm<PromptFormValues>({
    resolver: zodResolver(promptSchema),
    defaultValues: {
      prompt: "",
    },
    mode: "onSubmit",
  });

  const { handleSubmit, watch } = form;

  const prompt = watch("prompt") ?? "";
  const generateAnswer = useGenerateAnswer();
  const onSubmit = async (values: PromptFormValues) => {
    await onGenerate(values.prompt);
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <PromptInput
          control={form.control}
          characterCount={prompt.length}
          //   disabled={generateAnswer.isPending}
          disabled={loading}
        />

        <SubmitButton loading={generateAnswer.isPending} />
      </form>
    </Form>
  );
}
