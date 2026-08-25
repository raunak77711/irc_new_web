import type { Metadata } from "next";
import Link from "next/link";
import {
  CircleCheckIcon,
  CircleDashedIcon,
  LockIcon,
  PencilLineIcon,
  Share2Icon,
  type LucideIcon,
} from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { Button } from "@/components/ui/button";
import { initials } from "@/lib/format";
import {
  MOCK_ASSIGNMENTS,
  MOCK_JUDGES,
  MOCK_PAPERS,
} from "@/lib/mock/data";
import { cn } from "@/lib/utils";
import type { AssignmentStatus } from "@/types";

export const metadata: Metadata = {
  title: "Assignments",
};

const CELL: Record<
  AssignmentStatus,
  { icon: LucideIcon; label: string; className: string }
> = {
  pending: {
    icon: CircleDashedIcon,
    label: "Pending",
    className: "text-muted-foreground/50",
  },
  draft: {
    icon: PencilLineIcon,
    label: "In draft",
    className: "text-draft",
  },
  submitted: {
    icon: CircleCheckIcon,
    label: "Submitted",
    className: "text-submitted",
  },
  locked: { icon: LockIcon, label: "Locked", className: "text-locked" },
};

/**
 * The assignment matrix: papers down, judges across.
 *
 * A grid rather than a list because the question an organiser asks here is
 * "where are the gaps", which is a two-dimensional question. Every cell
 * carries an icon and a text label for assistive tech, so the grid is
 * readable without relying on the colours.
 */
export default function AdminAssignmentsPage() {
  const lookup = new Map(
    MOCK_ASSIGNMENTS.map((assignment) => [
      `${assignment.paperId}:${assignment.judgeId}`,
      assignment,
    ])
  );

  return (
    <>
      <PageHeader
        title="Assignments"
        description={`${MOCK_PAPERS.length} papers × ${MOCK_JUDGES.length} judges. Every judge evaluates every paper in this event.`}
        actions={
          <Button size="lg" disabled>
            <Share2Icon aria-hidden="true" />
            Edit assignments
          </Button>
        }
      />

      <PreviewNotice>
        The matrix reflects placeholder evaluations. Assigning judges, and
        marking a conflict of interest, arrive in Phase 4.
      </PreviewNotice>

      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        {(Object.keys(CELL) as AssignmentStatus[])
          .filter((status) => status !== "locked")
          .map((status) => {
            const Icon = CELL[status].icon;
            return (
              <span
                key={status}
                className="flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <Icon
                  aria-hidden="true"
                  className={cn("size-3.5", CELL[status].className)}
                />
                {CELL[status].label}
              </span>
            );
          })}
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            Assignment matrix: each row is a paper, each column a judge, and
            each cell the state of that judge&apos;s evaluation.
          </caption>
          <thead>
            <tr className="border-b bg-muted">
              <th
                scope="col"
                className="sticky left-0 z-10 min-w-56 bg-muted px-3 py-2 text-left text-xs font-medium text-muted-foreground"
              >
                Paper
              </th>
              {MOCK_JUDGES.map((judge) => (
                <th
                  key={judge.id}
                  scope="col"
                  className="px-2 py-2 text-center text-xs font-medium text-muted-foreground"
                >
                  <abbr
                    title={judge.name}
                    aria-label={judge.name}
                    className="no-underline"
                  >
                    {initials(judge.name)}
                  </abbr>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {MOCK_PAPERS.map((paper) => (
              <tr key={paper.id} className="border-b last:border-0">
                <th
                  scope="row"
                  className="sticky left-0 z-10 max-w-64 bg-background px-3 py-2 text-left font-normal"
                >
                  <Link
                    href={`/admin/papers/${paper.id}`}
                    className="block truncate rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
                  >
                    <span className="numeric font-mono text-xs text-muted-foreground">
                      {paper.paperNumber}
                    </span>{" "}
                    {paper.title}
                  </Link>
                </th>

                {MOCK_JUDGES.map((judge) => {
                  const assignment = lookup.get(`${paper.id}:${judge.id}`);
                  const status: AssignmentStatus =
                    assignment?.status ?? "pending";
                  const config = CELL[status];
                  const Icon = config.icon;

                  return (
                    <td key={judge.id} className="px-2 py-2 text-center">
                      <span className="sr-only">
                        {judge.name}: {config.label}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className={cn("mx-auto size-4", config.className)}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
