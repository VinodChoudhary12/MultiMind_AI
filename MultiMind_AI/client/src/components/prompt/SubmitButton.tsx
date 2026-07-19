import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  loading?: boolean;
}

export default function SubmitButton({ loading = false }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      size="lg"
      disabled={loading}
      className="w-full gap-2 rounded-xl"
    >
      {loading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="h-5 w-5" />
          Generate Answer
        </>
      )}
    </Button>
  );
}
