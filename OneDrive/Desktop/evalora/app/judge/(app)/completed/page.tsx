import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheckIcon } from "lucide-react";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/format";
import {
  getMockJudgeTasks,
  MOCK_RUBRIC_TOTAL,
  type MockJudgeTask,
} from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Completed",
};

const columns: DataTableColumn<MockJudgeTask>[] = [
  {
    id: "paper",
    header: "Paper",
    className: "min-w-56",
    cell: (task) => (
      <div className="min-w-0">
        <Link
          href={`/judge/papers/${task.paper.id}`}
          className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          {task.paper.title}
        </Link>
        <p className="numeric font-mono text-xs text-muted-foreground">
          {task.paper.paperNumber}
        </p>
      </div>
    ),
  },
  {
    id: "status",
    header: "Status",
    className: "w-32",
    cell: (task) => <StatusBadge status={task.assignment.status} />,
  },
  {
    id: "total",
    header: "Your score",
    align: "end",
    className: "w-28",
    cell: (task) => (
      <span className="numeric font-medium">
        {task.assignment.totalScore === null
          ? "—"
          : `${task.assignment.totalScore} / ${MOCK_RUBRIC_TOTAL}`}
      </span>
    ),
  },
  {
    id: "submitted",
    header: "Submitted",
    align: "end",
    className: "w-32",
    hideBelow: "md",
    cell: (task) => (
      <span className="text-xs text-muted-foreground">
        {task.assignment.submittedAt
          ? formatDateTime(task.assignment.submittedAt)
          : "—"}
      </span>
    ),
  },
  {
    id: "action",
    header: <span className="sr-only">Actions</span>,
    align: "end",
    className: "w-24",
    cell: (task) => (
      <Button asChild variant="ghost" size="sm">
        <Link href={`/judge/evaluate/${task.paper.id}`}>Review</Link>
      </Button>
    ),
  },
];

export default function JudgeCompletedPage() {
  const submitted = getMockJudgeTasks().filter(
    (task) => task.assignment.status === "submitted"
  );

  return (
    <>
      <PageHeader
        title="Completed"
        description="Evaluations you have submitted. You can revise them while the event is open."
      />

      <PreviewNotice />

      <DataTable
        columns={columns}
        rows={submitted}
        getRowKey={(task) => task.assignment.id}
        caption="Your submitted evaluations"
        emptyState={
          <EmptyState
            icon={ClipboardCheckIcon}
            title="No submitted evaluations yet"
            description="Evaluations appear here once you submit them. Drafts stay under My Papers."
            action={
              <Button asChild variant="outline">
                <Link href="/judge/papers">Go to my papers</Link>
              </Button>
            }
          />
        }
      />
    </>
  );
}
