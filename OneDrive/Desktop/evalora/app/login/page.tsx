import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, InfoIcon } from "lucide-react";

import { EvaloraMark, EvaloraWordmark } from "@/components/brand/evalora-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Sign in",
};

/**
 * Sign-in screen.
 *
 * PHASE 1 SCOPE: layout only. The form is intentionally inert - there is no
 * client-side credential check, no fabricated session and no redirect that
 * pretends someone signed in. Phase 3 replaces the disabled button with a
 * Server Action calling Supabase Auth.
 */
export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-14 items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <ArrowLeftIcon aria-hidden="true" className="size-4" />
          Back
        </Link>
        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center text-center">
            <EvaloraMark className="h-9 text-primary" />
            <EvaloraWordmark className="mt-4 text-base" />
            <p className="mt-2 text-sm text-muted-foreground">
              Research Evaluation Platform
            </p>
          </div>

          <form className="mt-9 space-y-4" aria-describedby="login-status">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@university.edu"
                disabled
                className="h-11 sm:h-10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                disabled
                className="h-11 sm:h-10"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled
              className="h-11 w-full sm:h-10"
            >
              Sign in
            </Button>
          </form>

          <div
            id="login-status"
            role="note"
            className="mt-5 flex items-start gap-2.5 rounded-lg border border-dashed bg-muted/40 px-3.5 py-3 text-xs leading-relaxed text-muted-foreground"
          >
            <InfoIcon
              aria-hidden="true"
              className="mt-px size-3.5 shrink-0 text-muted-foreground/70"
            />
            <p>
              <span className="font-medium text-foreground">
                Sign-in is not connected yet.
              </span>{" "}
              Supabase Auth arrives in Phase 3. Until then you can open the{" "}
              <Link
                href="/admin"
                className="rounded-sm underline underline-offset-2 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                admin
              </Link>{" "}
              or{" "}
              <Link
                href="/judge"
                className="rounded-sm underline underline-offset-2 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                judge
              </Link>{" "}
              interface directly.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Trouble signing in? Contact the conference office.
          </p>
        </div>
      </main>
    </div>
  );
}
