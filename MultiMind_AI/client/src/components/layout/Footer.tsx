import { ExternalLink } from "lucide-react";

import Container from "./Container";

import { Button } from "@/components/ui/button";

const TECH_STACK = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "TanStack Query",
];

export default function Footer() {
  return (
    <footer className="border-t">
      <Container>
        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          {/* Left Section */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold tracking-tight">
              MultiMind AI
            </h2>

            <p className="max-w-md text-sm text-muted-foreground">
              Compare responses from multiple AI models and receive one
              synthesized answer powered by a self-consistency workflow.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Button variant="outline" size="sm">
              <a
                href="https://github.com/your-username/multimind-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View on GitHub
              </a>
            </Button>

            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} MultiMind AI. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
