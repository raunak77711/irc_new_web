import type { LucideIcon } from "lucide-react";

import { ProgressBar } from "@/components/common/progress-bar";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * A single headline figure. Deliberately plain: a label, a number, and at most
 * one supporting line. No sparklines, no percentage-change chips - a
 * conference dashboard has no prior period to compare against.
 */
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  progress,
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  /** 0-100. Renders a bar beneath the figure when supplied. */
  progress?: number;
  className?: string;
}) {
  return (
    <Card className={cn("gap-0", className)}>
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
              {label}
            </p>
            <p className="numeric text-2xl leading-none font-semibold sm:text-[1.75rem]">
              {value}
            </p>
          </div>
          {Icon ? (
            <Icon
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground/60"
            />
          ) : null}
        </div>

        {progress !== undefined ? (
          <ProgressBar value={progress} label={label} />
        ) : null}

        {hint ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {hint}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
