import { Brain, ExternalLink } from "lucide-react";

import Container from "./Container";
import ThemeToggle from "./ThemeToggle";

import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Brain className="h-5 w-5" />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">MultiMind AI</h1>

              {/* <p className="hidden text-sm text-muted-foreground md:block text-red-500">
                Compare Multiple AI Models
              </p> */}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <a
                href="https://github.com/VinodChoudhary12"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </Button>

            <ThemeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
