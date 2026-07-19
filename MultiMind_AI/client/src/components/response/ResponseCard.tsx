import { Brain, Loader2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ResponseCardProps {
  provider: string;
  response: string;
  loading?: boolean;
}

export default function ResponseCard({
  provider,
  response,
  loading = false,
}: ResponseCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Brain className="h-5 w-5 text-primary" />
          {provider}
        </CardTitle>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="flex min-h-[180px] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
            {response || "No response available."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
