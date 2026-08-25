import type { Metadata } from "next";
import Link from "next/link";
import { DownloadIcon } from "lucide-react";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDateTime, formatScore } from "@/lib/format";
import {
  getMockJudge,
  getMockPaper,
  MOCK_ASSIGNMENTS,
  MOCK_RUBRIC_TOTAL,
  type MockAssignment,
} from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Evaluations",
};

const columns: DataTableColumn<MockAssignment>[] = [
  {
    id: "paper",
    header: "Paper",
    className: "min-w-56",
    cell: (row) => {
      const paper = getMockPaper(row.paperId);
      if (!paper) return <span className="text-muted-foreground">—</span>;
      return (
        <div className="min-w-0">
          <Link
            href={`/admin/papers/${paper.id}`}
            className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            {paper.title}
          </Link>
          <p className="numeric font-mono text-xs text-muted-foreground">
            {paper.paperNumber}
          </p>
        </div>
      );
    },
  },
  {
    id: "judge",
    header: "Judge",
    className: "min-w-44",
    cell: (row) => {
      const judge = getMockJudge(row.judgeId);
      return judge ? (
        <Link
          href={`/admin/judges/${judge.id}`}
          className="rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          {judge.name}
        </Link>
      ) : (
        <span className="text-muted-foreground">—</span>
      );
    },
  },
  {
    id: "status",
    header: "Status",
    className: "w-32",
    cell: (row) => <StatusBadge status={row.status} />,
  },
  {
    id: "total",
    header: "Total",
    align: "end",
    className: "w-24",
    cell: (row) => (
      <span className="numeric font-medium">
        {row.totalScore === null
          ? "—"
          : `${formatScore(row.totalScore)} / ${MOCK_RUBRIC_TOTAL}`}
      </span>
    ),
  },
  {
    id: "updated",
    header: "Updated",
    align: "end",
    className: "w-32",
    hideBelow: "md",
    cell: (row) => (
      <span className="text-xs text-muted-foreground">
        {row.updatedAt ? formatDateTime(row.updatedAt) : "—"}
      </span>
    ),
  },
];

/**
 * Every evaluation across the panel.
 *
 * Only draft and submitted rows appear: an assignment with no evaluation yet
 * has no row in the `evaluations` table, so listing it here would invent a
 * record that does not exist. Outstanding work is tracked on Assignments.
 */
export default function AdminEvaluationsPage() {
  const started = MOCK_ASSIGNMENTS.filter((row) => row.status !== "pending");
  const submitted = started.filter((row) => row.status === "submitted");
  const drafts = started.filter((row) => row.status === "draft");

  const views = [
    { value: "all", label: "All", rows: started },
    { value: "submitted", label: "Submitted", rows: submitted },
    { value: "draft", label: "Draft", rows: drafts },
  ];

  return (
    <>
      <PageHeader
        title="Evaluations"
        description={`${started.length} evaluations started, ${submitted.length} submitted.`}
        actions={
          <Button variant="outline" size="lg" disabled>
            <DownloadIcon aria-hidden="true" />
            Export CSV
          </Button>
        }
      />

      <PreviewNotice>
        Evaluations are placeholder records. Filtering, pagination and CSV
        export arrive in Phase 8.
      </PreviewNotice>

      <Tabs defaultValue="all">
        <TabsList variant="line" className="mb-3">
          {views.map((view) => (
            <TabsTrigger key={view.value} value={view.value}>
              {view.label}
              <span className="numeric text-xs text-muted-foreground">
                {view.rows.length}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {views.map((view) => (
          <TabsContent key={view.value} value={view.value}>
            <DataTable
              columns={columns}
              rows={view.rows}
              getRowKey={(row) => row.id}
              caption={`${view.label} evaluations across the panel`}
              emptyState={
                <EmptyState
                  title={`No ${view.label.toLowerCase()} evaluations`}
                  description="Evaluations appear here as judges begin scoring."
                  compact
                />
              }
            />
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
