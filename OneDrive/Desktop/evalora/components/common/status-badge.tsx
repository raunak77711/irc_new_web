import {
  CircleCheckIcon,
  CircleDashedIcon,
  LockIcon,
  PencilLineIcon,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { AssignmentStatus, EventStatus } from "@/types";

/**
 * Status is always an icon *and* a word. Colour is a third, reinforcing
 * signal - never the only one - so the badges stay readable for colour-blind
 * users and in a printed results sheet.
 */
const EVALUATION_STATUS: Record<
  AssignmentStatus,
  { label: string; icon: LucideIcon; className: string }
> = {
  pending: {
    label: "Pending",
    icon: CircleDashedIcon,
    className: "bg-pending-surface text-pending-foreground",
  },
  draft: {
    label: "Draft",
    icon: PencilLineIcon,
    className: "bg-draft-surface text-draft-foreground",
  },
  submitted: {
    label: "Submitted",
    icon: CircleCheckIcon,
    className: "bg-submitted-surface text-submitted-foreground",
  },
  locked: {
    label: "Locked",
    icon: LockIcon,
    className: "bg-locked-surface text-locked-foreground",
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: AssignmentStatus;
  className?: string;
}) {
  const config = EVALUATION_STATUS[status];
  const Icon = config.icon;

  return (
    <Badge
      className={cn(
        "h-6 gap-1.5 rounded-md border-transparent px-2 font-medium",
        config.className,
        className
      )}
    >
      <Icon aria-hidden="true" />
      {config.label}
    </Badge>
  );
}

const EVENT_STATUS: Record<EventStatus, { label: string; className: string }> =
  {
    draft: {
      label: "Not started",
      className: "bg-pending-surface text-pending-foreground",
    },
    open: {
      label: "Evaluation open",
      className: "bg-submitted-surface text-submitted-foreground",
    },
    closed: {
      label: "Evaluation closed",
      className: "bg-draft-surface text-draft-foreground",
    },
    locked: {
      label: "Results locked",
      className: "bg-locked-surface text-locked-foreground",
    },
  };

/**
 * The live/closed state of the conference itself. A pulsing dot marks an open
 * event; the word beside it carries the same meaning without the animation.
 */
export function EventStatusBadge({
  status,
  className,
}: {
  status: EventStatus;
  className?: string;
}) {
  const config = EVENT_STATUS[status];

  return (
    <Badge
      className={cn(
        "h-6 gap-1.5 rounded-md border-transparent px-2 font-medium",
        config.className,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 shrink-0 rounded-full bg-current",
          status === "open" && "motion-safe:animate-pulse"
        )}
      />
      {config.label}
    </Badge>
  );
}
