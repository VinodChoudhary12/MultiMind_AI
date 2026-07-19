import Container from "@/components/layout/Container";
import PromptSection from "@/components/prompt/PromptSection";

interface HeroSectionProps {
  onGenerate: (prompt: string) => Promise<void>;
  loading: boolean;
}

export default function HeroSection({ onGenerate, loading }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full border bg-muted px-4 py-1.5 text-sm font-medium text-muted-foreground">
            🧠 AI Self-Consistency Engine
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Compare Multiple AI Models.
            <br />
            <span className="text-primary">Get One Trusted Answer.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            Compare responses from OpenAI, Llama, and Gemini, then receive one
            synthesized answer.
          </p>

          <div className="mt-10">
            <PromptSection onGenerate={onGenerate} loading={loading} />
          </div>
        </div>
      </Container>
    </section>
  );
}
