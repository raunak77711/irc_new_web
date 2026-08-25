import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { ProgressBar } from "@/components/common/progress-bar";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatAuthorList } from "@/lib/format";
import { percentage } from "@/lib/scoring";
import type { AssignmentStatus, Paper } from "@/types";

const ACTION_LABEL: Record<AssignmentStatus, string> = {
  pending: "Evaluate",
  draft: "Continue evaluation",
  submitted: "Review evaluation",
  locked: "View evaluation",
};

/**
 * A judge's view of one assigned paper. Sized for a phone first: the whole
 * card is comfortable to read at arm's length and the primary action is a
 * full-width 44px button, becoming inline once there is room.
 */
export function PaperCard({
  paper,
  status,
  scoredCriteria,
  totalCriteria,
  evaluateHref,
  detailHref,
}: {
  paper: Paper;
  status: AssignmentStatus;
  scoredCriteria: number;
  totalCriteria: number;
  evaluateHref: string;
  detailHref: string;
}) {
  const institution = paper.authors[0]?.institution;
  const showProgress = status === "draft";

  return (
    <Card>
      <CardContent className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <span className="numeric font-mono text-xs text-muted-foreground">
            {paper.paperNumber}
          </span>
          <StatusBadge status={status} />
        </div>

        <div className="space-y-1">
          <h3 className="leading-snug font-medium text-pretty">
            <Link
              href={detailHref}
              className="rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              {paper.title}
            </Link>
          </h3>
          <p className="text-sm text-muted-foreground">
            {formatAuthorList(paper.authors.map((author) => author.name))}
            {institution ? (
              <>
                <span aria-hidden="true"> · </span>
                <span className="text-muted-foreground/80">{institution}</span>
              </>
            ) : null}
          </p>
        </div>

        {showProgress ? (
          <div className="space-y-1.5">
            <p className="numeric text-xs text-muted-foreground">
              {scoredCriteria} of {totalCriteria} criteria scored
            </p>
            <ProgressBar
              value={percentage(scoredCriteria, totalCriteria)}
              label={`${paper.paperNumber} evaluation progress`}
            />
          </div>
        ) : null}

        <Button
          asChild
          size="lg"
          variant={status === "submitted" ? "outline" : "default"}
          className="h-11 w-full sm:h-9 sm:w-auto"
        >
          <Link href={evaluateHref}>
            {ACTION_LABEL[status]}
            <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
