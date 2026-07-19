import { useState } from "react";

import HeroSection from "@/components/hero/HeroSection";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ResponseGrid from "@/components/response/ResponseGrid";
import FinalAnswerSection from "@/components/final-answer/FinalAnswerSection";

import { useGenerateAnswer } from "@/hooks/useGenerateAnswer";
import type { ModelResponse } from "@/types/ai";

export default function HomePage() {
  const generateAnswer = useGenerateAnswer();

  const [responses, setResponses] = useState<ModelResponse[]>([]);
  const [finalAnswer, setFinalAnswer] = useState("");

  const handleGenerate = async (prompt: string) => {
    const result = await generateAnswer.mutateAsync({ prompt });

    setResponses(result.data.responses);
    setFinalAnswer(result.data.finalAnswer);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <HeroSection
          onGenerate={handleGenerate}
          loading={generateAnswer.isPending}
        />

        <ResponseGrid
          responses={responses}
          loading={generateAnswer.isPending}
        />

        <FinalAnswerSection
          answer={finalAnswer}
          loading={generateAnswer.isPending}
        />
      </main>

      <Footer />
    </div>
  );
}
