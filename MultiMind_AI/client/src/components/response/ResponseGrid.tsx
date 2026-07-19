import Container from "@/components/layout/Container";
import ResponseCard from "./ResponseCard";
import type { ModelResponse } from "@/types/ai";

interface ResponseGridProps {
  responses: ModelResponse[];
  loading?: boolean;
}

export default function ResponseGrid({
  responses,
  loading = false,
}: ResponseGridProps) {
  if (!loading && responses.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <Container>
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold">Individual AI Responses</h2>

          <p className="mt-2 text-muted-foreground">
            Compare how each model answered your prompt.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <ResponseCard
                  key={index}
                  provider="Loading..."
                  response=""
                  loading
                />
              ))
            : responses.map((item) => (
                <ResponseCard
                  key={item.provider}
                  provider={item.provider}
                  response={item.answer ?? item.error ?? ""}
                />
              ))}
        </div>
      </Container>
    </section>
  );
}
