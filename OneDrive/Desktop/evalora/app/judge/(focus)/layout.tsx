import type * as React from "react";
import Link from "next/link";
import { XIcon } from "lucide-react";

import { EvaloraBadge } from "@/components/brand/evalora-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { MOCK_EVENT } from "@/lib/mock/data";

/**
 * Focused shell for the evaluation form.
 *
 * Scoring a paper is a single sustained task, so this route drops the sidebar
 * and the bottom tab bar: there is nothing to mis-tap, and the form's sticky
 * total and action bar own the bottom of the viewport. The only way out is an
 * explicit Close, which gives the unsaved-changes guard a chance to fire.
 */
export default function JudgeEvaluateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-background/95 px-3 supports-backdrop-filter:bg-background/75 supports-backdrop-filter:backdrop-blur-sm sm:px-4 lg:px-6">
        <Link
          href="/judge"
          className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <EvaloraBadge />
          <span className="sr-only">Evalora</span>
        </Link>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm leading-tight font-medium">
            Evaluation
          </p>
          <p className="truncate text-xs leading-tight text-muted-foreground">
            {MOCK_EVENT.name}
          </p>
        </div>

        <ThemeToggle />
        <Button asChild variant="ghost" size="icon" className="size-9">
          <Link href="/judge/papers" aria-label="Close evaluation">
            <XIcon />
          </Link>
        </Button>
      </header>

      <main
        id="main-content"
        className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <div className="mx-auto w-full max-w-3xl">{children}</div>
      </main>
    </div>
  );
}
