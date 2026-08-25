import type * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Shown when a list is legitimately empty. Says what would be here and offers
 * the action that would fill it, rather than leaving a blank panel that reads
 * as a loading failure.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  compact = false,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed px-6 text-center",
        compact ? "py-8" : "py-14",
        className
      )}
    >
      {Icon ? (
        <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
          <Icon aria-hidden="true" className="size-4.5 text-muted-foreground" />
        </div>
      ) : null}

      <p className="text-sm font-medium">{title}</p>

      {description ? (
        <p className="mt-1 max-w-sm text-sm leading-relaxed text-balance text-muted-foreground">
          {description}
        </p>
      ) : null}

      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
