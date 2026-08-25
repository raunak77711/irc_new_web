import Link from "next/link";
import { ArrowRightIcon, GavelIcon, ShieldCheckIcon } from "lucide-react";

import { EvaloraLogo, EvaloraMark } from "@/components/brand/evalora-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

/**
 * The entry point. Deliberately not a marketing page - it is the front door of
 * an internal tool, so it says what Evalora is, offers a way in, and stops.
 */
const ENTRY_POINTS = [
  {
    href: "/admin",
    icon: ShieldCheckIcon,
    title: "Administration",
    description:
      "Manage papers, judges, rubrics and assignments. Monitor evaluation progress and publish final results.",
  },
  {
    href: "/judge",
    icon: GavelIcon,
    title: "Judging",
    description:
      "Review your assigned papers, score them against the conference rubric, and submit your evaluations.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-14 items-center justify-between px-4 sm:px-6">
        <EvaloraLogo className="text-foreground" />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </header>

      <main className="flex flex-1 items-center px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-2xl">
          <EvaloraMark className="h-11 text-primary" />

          <h1 className="mt-7 text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-4xl">
            Research Evaluation Platform
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Evalora replaces paper scoring sheets at academic conferences.
            Judges evaluate their assigned papers against a configurable rubric;
            organisers watch progress, rankings and results update as the
            scores come in.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-10">
              <Link href="/login">
                Sign in
                <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground">
              Accounts are created by the conference office.
            </p>
          </div>

          <Separator className="my-10" />

          <h2 className="text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase">
            Interface preview
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Authentication is not connected yet. These links open the two
            experiences with placeholder data so the design can be reviewed.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {ENTRY_POINTS.map((entry) => {
              const Icon = entry.icon;
              return (
                <Link
                  key={entry.href}
                  href={entry.href}
                  className="group rounded-lg border p-4 transition-colors outline-none hover:border-foreground/20 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring/60"
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    <span className="text-sm font-medium">{entry.title}</span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="ms-auto size-4 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="px-4 py-6 sm:px-6">
        <p className="mx-auto max-w-2xl text-xs text-muted-foreground">
          Evalora · Research evaluation for academic conferences
        </p>
      </footer>
    </div>
  );
}
