import { Sparkles, Loader2 } from "lucide-react";

import Container from "@/components/layout/Container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FinalAnswerSectionProps {
  answer: string;
  loading?: boolean;
}

export default function FinalAnswerSection({
  answer,
  loading = false,
}: FinalAnswerSectionProps) {
  if (!loading && !answer) {
    return null;
  }

  return (
    <section className="pb-20 pt-8">
      <Container>
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              Final Synthesized Answer
            </CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <div className="flex min-h-[200px] items-center justify-center">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : (
              <div className="prose prose-neutral dark:prose-invert max-w-none whitespace-pre-wrap leading-8">
                {answer}
              </div>
            )}
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
