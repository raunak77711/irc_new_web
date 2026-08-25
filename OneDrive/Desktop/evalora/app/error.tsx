"use client";

import * as React from "react";
import { TriangleAlertIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Error boundary for the whole app.
 *
 * It shows a recoverable message and the digest, never the underlying error -
 * a database message can disclose schema, and Next.js already redacts server
 * errors in production. The full detail belongs in the server logs.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-destructive/10">
          <TriangleAlertIcon
            aria-hidden="true"
            className="size-4.5 text-destructive"
          />
        </div>

        <h1 className="mt-5 text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The page could not be loaded. Nothing you had submitted has been
          lost. Try again, and tell the conference office if it keeps happening.
        </p>

        {error.digest ? (
          <p className="numeric mt-3 font-mono text-xs text-muted-foreground/70">
            Reference: {error.digest}
          </p>
        ) : null}

        <div className="mt-6 flex items-center justify-center gap-2">
          <Button onClick={reset}>Try again</Button>
        </div>
      </div>
    </div>
  );
}
