import type * as React from "react";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

/**
 * Progress with an accessible name. `Progress` on its own renders an
 * unlabelled progressbar; every use in Evalora reports what is progressing and
 * how far along it is.
 */
export function ProgressBar({
  value,
  label,
  className,
}: {
  /** 0-100. */
  value: number;
  /** Announced to assistive tech, e.g. "Overall completion". */
  label: string;
  className?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <Progress
      value={clamped}
      aria-label={label}
      aria-valuetext={`${Math.round(clamped)}% complete`}
      className={cn("h-1.5", className)}
    />
  );
}

/**
 * A labelled progress row: name on the left, "5 / 8" on the right, bar below.
 * Used for both judge progress and paper progress so the two lists read the
 * same way.
 */
export function ProgressRow({
  title,
  meta,
  completed,
  expected,
  percent,
  trailing,
  label,
  className,
}: {
  title: React.ReactNode;
  meta?: React.ReactNode;
  completed: number;
  expected: number;
  percent: number;
  trailing?: React.ReactNode;
  /** Accessible name for the bar when `title` is not a plain string. */
  label?: string;
  className?: string;
}) {
  const name = label ?? (typeof title === "string" ? title : "Progress");

  return (
    <div className={cn("space-y-2 py-3", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{title}</p>
          {meta ? (
            <p className="truncate text-xs text-muted-foreground">{meta}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-baseline gap-2">
          {trailing}
          <span className="numeric text-xs text-muted-foreground">
            {completed} / {expected}
          </span>
        </div>
      </div>
      <ProgressBar value={percent} label={`${name} completion`} />
    </div>
  );
}
