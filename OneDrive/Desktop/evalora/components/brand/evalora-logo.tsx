import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * The Evalora mark: three stacked check strokes that cascade down and to the
 * left. Read as a whole they form an "E"; read individually they are three
 * completed evaluations. Drawn as strokes so it stays razor sharp from a 16px
 * favicon up to a print-size lockup, and inherits `currentColor` so it works on
 * any surface in either theme.
 */
export function EvaloraMark({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 22 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("h-5 w-auto", className)}
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth={4.4}
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        <path d="M4 8.4 8 12.4 18 2.4" />
        <path d="M3.7 16.4 7.7 20.4 17.7 10.4" />
        <path d="M3.4 24.4 7.4 28.4 17.4 18.4" />
      </g>
    </svg>
  );
}

/**
 * The wordmark. Set in the brand geometric sans with wide tracking; the
 * negative inline-end margin removes the trailing letter-space so the lockup
 * optically centres.
 */
export function EvaloraWordmark({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "-me-[0.24em] font-brand text-[0.95rem] leading-none font-medium tracking-[0.24em] uppercase",
        className
      )}
      {...props}
    >
      Evalora
    </span>
  );
}

/**
 * The full horizontal lockup. Renders as a single accessible unit so screen
 * readers announce "Evalora" once rather than reading the mark and the
 * wordmark separately.
 */
export function EvaloraLogo({
  className,
  markClassName,
  wordmarkClassName,
  ...props
}: React.ComponentProps<"span"> & {
  markClassName?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      {...props}
    >
      <EvaloraMark className={cn("h-[1.15em] w-auto", markClassName)} />
      <EvaloraWordmark className={wordmarkClassName} />
    </span>
  );
}

/**
 * The mark inside a filled tile - used in the sidebar header and anywhere the
 * logo needs to hold its own against a busy or low-contrast surface.
 */
export function EvaloraBadge({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground",
        className
      )}
      {...props}
    >
      <EvaloraMark className="h-4" />
    </span>
  );
}
