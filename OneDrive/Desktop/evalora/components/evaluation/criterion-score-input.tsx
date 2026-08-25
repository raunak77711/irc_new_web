"use client";

import type * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { Criterion } from "@/types";

/**
 * One criterion on the evaluation form.
 *
 * Laid out as description on the left and inputs on the right at `md` and up,
 * stacking on phones where judges actually work. The score field is a wide,
 * 44px-tall numeric target with the maximum shown beside it, so the judge can
 * see the ceiling without reading the label again.
 */
export function CriterionScoreInput({
  criterion,
  index,
  scoreField,
  commentField,
  error,
  disabled,
}: {
  criterion: Criterion;
  index: number;
  scoreField: React.ComponentProps<typeof Input>;
  commentField: React.ComponentProps<typeof Textarea>;
  error?: string;
  disabled?: boolean;
}) {
  const scoreId = `criterion-${criterion.id}-score`;
  const commentId = `criterion-${criterion.id}-comment`;
  const errorId = `criterion-${criterion.id}-error`;
  const describedBy = `criterion-${criterion.id}-description`;

  return (
    <div className="grid gap-4 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
      <div className="min-w-0 space-y-1.5">
        <div className="flex items-baseline gap-2">
          <span
            aria-hidden="true"
            className="numeric text-xs font-medium text-muted-foreground/70"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <Label htmlFor={scoreId} className="text-sm font-medium">
            {criterion.name}
          </Label>
        </div>

        {criterion.description ? (
          <p
            id={describedBy}
            className="max-w-prose text-sm leading-relaxed text-muted-foreground"
          >
            {criterion.description}
          </p>
        ) : null}
      </div>

      <div className="space-y-3 md:w-64">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Input
              {...scoreField}
              id={scoreId}
              type="number"
              inputMode="numeric"
              min={0}
              max={criterion.maxScore}
              step={1}
              disabled={disabled}
              aria-invalid={error ? true : undefined}
              aria-describedby={
                [
                  criterion.description ? describedBy : null,
                  error ? errorId : null,
                ]
                  .filter(Boolean)
                  .join(" ") || undefined
              }
              placeholder="—"
              className={cn(
                "numeric h-11 w-20 text-center text-base sm:h-9 sm:text-sm",
                scoreField.className
              )}
            />
            <span className="numeric text-sm text-muted-foreground">
              / {criterion.maxScore}
            </span>
          </div>

          {error ? (
            <p id={errorId} role="alert" className="text-xs text-destructive">
              {error}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor={commentId}
            className="text-xs font-normal text-muted-foreground"
          >
            Comment{" "}
            <span className="text-muted-foreground/70">(optional)</span>
          </Label>
          <Textarea
            {...commentField}
            id={commentId}
            rows={2}
            disabled={disabled}
            placeholder="Notes for the conference record"
            className={cn("min-h-16 resize-y text-sm", commentField.className)}
          />
        </div>
      </div>
    </div>
  );
}
