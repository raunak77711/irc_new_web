import {
  CircleCheckIcon,
  DownloadIcon,
  FileTextIcon,
  LockIcon,
  PencilLineIcon,
  Share2Icon,
  UserRoundPlusIcon,
  type LucideIcon,
} from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { formatRelativeTime } from "@/lib/format";
import type { AuditAction, AuditLogEntry } from "@/types";

const ACTION: Record<AuditAction, { label: string; icon: LucideIcon }> = {
  "paper.created": { label: "added a paper", icon: FileTextIcon },
  "paper.updated": { label: "updated a paper", icon: PencilLineIcon },
  "judge.created": { label: "added a judge", icon: UserRoundPlusIcon },
  "assignment.created": { label: "created an assignment", icon: Share2Icon },
  "evaluation.started": { label: "started an evaluation", icon: PencilLineIcon },
  "evaluation.submitted": {
    label: "submitted an evaluation",
    icon: CircleCheckIcon,
  },
  "evaluation.edited": { label: "edited an evaluation", icon: PencilLineIcon },
  "score.changed": { label: "changed a score", icon: PencilLineIcon },
  "evaluation.locked": { label: "locked an evaluation", icon: LockIcon },
  "event.closed": { label: "closed the event", icon: LockIcon },
  "admin.override": { label: "overrode a locked evaluation", icon: LockIcon },
  "result.exported": { label: "exported results", icon: DownloadIcon },
};

/**
 * Recent activity, read from the audit log rather than from a second event
 * stream. Anything worth showing here is already something worth recording,
 * so there is only ever one source of truth for what happened.
 */
export function ActivityFeed({
  entries,
  now,
}: {
  entries: AuditLogEntry[];
  /** Passed in so server and client render the same relative timestamps. */
  now: string;
}) {
  if (entries.length === 0) {
    return (
      <EmptyState
        title="No activity yet"
        description="Submissions, edits and administrative changes will appear here as they happen."
        compact
      />
    );
  }

  return (
    <ol className="divide-y">
      {entries.map((entry) => {
        const config = ACTION[entry.action];
        const Icon = config.icon;

        return (
          <li key={entry.id} className="flex gap-3 py-3">
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted">
              <Icon
                aria-hidden="true"
                className="size-3.5 text-muted-foreground"
              />
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-sm leading-snug">
                <span className="font-medium">{entry.actorName}</span>{" "}
                <span className="text-muted-foreground">{config.label}</span>
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {entry.entityLabel}
              </p>
              {entry.oldValue && entry.newValue ? (
                <p className="numeric mt-0.5 text-xs text-muted-foreground/80">
                  {entry.oldValue} → {entry.newValue}
                </p>
              ) : null}
            </div>

            <time
              dateTime={entry.createdAt}
              className="shrink-0 text-xs text-muted-foreground"
            >
              {formatRelativeTime(entry.createdAt, now)}
            </time>
          </li>
        );
      })}
    </ol>
  );
}
