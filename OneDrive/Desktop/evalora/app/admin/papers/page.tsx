import type { Metadata } from "next";
import Link from "next/link";
import { FileUpIcon, PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { ProgressBar } from "@/components/common/progress-bar";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { Button } from "@/components/ui/button";
import { formatAuthorList, formatScore } from "@/lib/format";
import { getMockPaperProgress, type MockPaperProgress } from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Papers",
};

const columns: DataTableColumn<MockPaperProgress>[] = [
  {
    id: "number",
    header: "No.",
    className: "w-16",
    cell: (row) => (
      <span className="numeric font-mono text-xs text-muted-foreground">
        {row.paper.paperNumber}
      </span>
    ),
  },
  {
    id: "title",
    header: "Title",
    className: "min-w-64",
    cell: (row) => (
      <div className="min-w-0">
        <Link
          href={`/admin/papers/${row.paper.id}`}
          className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          {row.paper.title}
        </Link>
        <p className="truncate text-xs text-muted-foreground sm:hidden">
          {formatAuthorList(row.paper.authors.map((author) => author.name))}
        </p>
      </div>
    ),
  },
  {
    id: "authors",
    header: "Authors",
    className: "min-w-44",
    hideBelow: "sm",
    cell: (row) => (
      <span className="text-muted-foreground">
        {formatAuthorList(row.paper.authors.map((author) => author.name))}
      </span>
    ),
  },
  {
    id: "institution",
    header: "Institution",
    className: "min-w-48",
    hideBelow: "2xl",
    cell: (row) => (
      <span className="text-muted-foreground">
        {row.paper.authors[0]?.institution ?? "—"}
      </span>
    ),
  },
  {
    id: "progress",
    header: "Evaluations",
    className: "w-40",
    hideBelow: "md",
    cell: (row) => (
      <div className="space-y-1.5">
        <p className="numeric text-xs text-muted-foreground">
          {row.submitted} / {row.expected}
        </p>
        <ProgressBar
          value={row.percent}
          label={`${row.paper.paperNumber} evaluations`}
          className="h-1"
        />
      </div>
    ),
  },
  {
    id: "average",
    header: "Average",
    align: "end",
    className: "w-24",
    cell: (row) => (
      <span className="numeric font-medium">
        {formatScore(row.averageTotal)}
      </span>
    ),
  },
];

export default function AdminPapersPage() {
  const rows = getMockPaperProgress();

  return (
    <>
      <PageHeader
        title="Papers"
        description={`${rows.length} papers submitted to this event.`}
        actions={
          <>
            <Button variant="outline" size="lg" disabled>
              <FileUpIcon aria-hidden="true" />
              Import CSV
            </Button>
            <Button size="lg" disabled>
              <PlusIcon aria-hidden="true" />
              Add paper
            </Button>
          </>
        }
      />

      <PreviewNotice>
        Papers are placeholder records. Creating, editing and PDF upload to
        Supabase Storage arrive in Phase 4.
      </PreviewNotice>

      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.paper.id}
        caption="Papers submitted to the conference, with evaluation progress and average score"
      />
    </>
  );
}
