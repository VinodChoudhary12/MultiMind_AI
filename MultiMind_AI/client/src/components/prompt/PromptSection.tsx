import PromptForm from "./PromptForm";

interface PromptSectionProps {
  onGenerate: (prompt: string) => Promise<void>;
  loading: boolean;
}

export default function PromptSection({
  onGenerate,
  loading,
}: PromptSectionProps) {
  return (
    <section className="mx-auto w-full max-w-3xl">
      <PromptForm onGenerate={onGenerate} loading={loading} />
    </section>
  );
}
