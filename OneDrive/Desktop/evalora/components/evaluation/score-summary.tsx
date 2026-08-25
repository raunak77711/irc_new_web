import type * as React from "react";

import { ProgressBar } from "@/components/common/progress-bar";
import { percentage } from "@/lib/scoring";
import { cn } from "@/lib/utils";

/**
 * The running total, pinned to the bottom of the evaluation form.
 *
 * It stays in view for the whole form so a judge can see the effect of a score
 * change without scrolling, and it puts Save Draft and Submit within thumb
 * reach on a phone. The total is derived from the criterion inputs on every
 * keystroke - it is never something the judge types.
 */
export function ScoreSummary({
  total,
  maxScore,
  scoredCount,
  criteriaCount,
  actions,
  note,
  className,
}: {
  total: number;
  maxScore: number;
  scoredCount: number;
  criteriaCount: number;
  actions?: React.ReactNode;
  note?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "sticky bottom-0 z-20 -mx-4 mt-2 border-t bg-background/95 px-4 py-3 supports-backdrop-filter:bg-background/85 supports-backdrop-filter:backdrop-blur sm:-mx-6 sm:px-6",
        className
      )}
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
              Total score
            </p>
            <p className="numeric text-2xl leading-tight font-semibold">
              {total}
              <span className="text-base font-normal text-muted-foreground">
                {" "}
                / {maxScore}
              </span>
            </p>
          </div>

          <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
            <p
              aria-live="polite"
              className="numeric text-xs text-muted-foreground"
            >
              {scoredCount} of {criteriaCount} criteria scored
            </p>
            {actions ? (
              <div className="flex items-center gap-2">{actions}</div>
            ) : null}
          </div>
        </div>

        <ProgressBar
          value={percentage(scoredCount, criteriaCount)}
          label="Criteria completed"
          className="h-1"
        />

        {note ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
