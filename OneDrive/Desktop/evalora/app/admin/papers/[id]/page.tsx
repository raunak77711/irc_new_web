import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FileTextIcon, PencilLineIcon } from "lucide-react";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { PageHeader, SectionHeading } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { StatCard } from "@/components/common/stat-card";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime, formatScore } from "@/lib/format";
import {
  getMockJudge,
  getMockPaper,
  getMockPaperSummaries,
  MOCK_ASSIGNMENTS,
  MOCK_RUBRIC,
  MOCK_RUBRIC_TOTAL,
  type MockAssignment,
} from "@/lib/mock/data";

export async function generateMetadata({
  params,
}: PageProps<"/admin/papers/[id]">): Promise<Metadata> {
  const { id } = await params;
  const paper = getMockPaper(id);
  return { title: paper ? paper.title : "Paper" };
}

const columns: DataTableColumn<MockAssignment>[] = [
  {
    id: "judge",
    header: "Judge",
    className: "min-w-48",
    cell: (row) => {
      const judge = getMockJudge(row.judgeId);
      return judge ? (
        <Link
          href={`/admin/judges/${judge.id}`}
          className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          {judge.name}
        </Link>
      ) : (
        <span className="text-muted-foreground">Unknown judge</span>
      );
    },
  },
  {
    id: "status",
    header: "Status",
    className: "w-32",
    cell: (row) => <StatusBadge status={row.status} />,
  },
  ...MOCK_RUBRIC.criteria.map<DataTableColumn<MockAssignment>>((criterion) => ({
    id: criterion.id,
    header: (
      <abbr
        title={criterion.name}
        className="no-underline"
        aria-label={criterion.name}
      >
        {criterion.name.split(" ")[0]}
      </abbr>
    ),
    align: "end",
    className: "w-20",
    hideBelow: "lg",
    cell: (row) => (
      <span className="numeric text-muted-foreground">
        {row.scores[criterion.id] ?? "—"}
      </span>
    ),
  })),
  {
    id: "total",
    header: "Total",
    align: "end",
    className: "w-20",
    cell: (row) => (
      <span className="numeric font-medium">{formatScore(row.totalScore)}</span>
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

export default async function AdminPaperDetailPage({
  params,
}: PageProps<"/admin/papers/[id]">) {
  const { id } = await params;
  const paper = getMockPaper(id);
  if (!paper) notFound();

  const assignments = MOCK_ASSIGNMENTS.filter(
    (assignment) => assignment.paperId === paper.id
  );
  const summary = getMockPaperSummaries().find(
    (entry) => entry.paperId === paper.id
  );

  return (
    <>
      <PageHeader
        backHref="/admin/papers"
        backLabel="All papers"
        eyebrow={paper.paperNumber}
        title={paper.title}
        description={paper.authors[0]?.institution ?? undefined}
        actions={
          <>
            <Button variant="outline" size="lg" disabled>
              <FileTextIcon aria-hidden="true" />
              View PDF
            </Button>
            <Button variant="outline" size="lg" disabled>
              <PencilLineIcon aria-hidden="true" />
              Edit
            </Button>
          </>
        }
      />

      <PreviewNotice>
        Scores shown are placeholder data. PDF access via signed Supabase
        Storage URLs arrives in Phase 4.
      </PreviewNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Average"
          value={formatScore(summary?.averageTotal ?? null)}
          hint={`Out of ${MOCK_RUBRIC_TOTAL}`}
        />
        <StatCard
          label="Evaluations"
          value={`${summary?.submittedCount ?? 0} / ${summary?.expectedCount ?? 0}`}
          hint="Submitted of expected"
        />
        <StatCard
          label="Lowest"
          value={formatScore(summary?.minTotal ?? null)}
        />
        <StatCard
          label="Highest"
          value={formatScore(summary?.maxTotal ?? null)}
        />
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card className="gap-0">
          <CardHeader className="border-b pb-4">
            <CardTitle>Abstract</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {paper.abstract ?? "No abstract was submitted for this paper."}
            </p>
          </CardContent>
        </Card>

        <Card className="gap-0">
          <CardHeader className="border-b pb-4">
            <CardTitle>Authors</CardTitle>
          </CardHeader>
          <CardContent className="divide-y pt-1">
            {paper.authors.map((author) => (
              <div key={author.id} className="py-2.5">
                <p className="text-sm font-medium">{author.name}</p>
                <p className="text-xs text-muted-foreground">
                  {author.institution ?? "Institution not recorded"}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <section className="mt-8">
        <SectionHeading
          title="Evaluations"
          description="One row per assigned judge. Individual scores are visible to administrators only."
        />
        <DataTable
          columns={columns}
          rows={assignments}
          getRowKey={(row) => row.id}
          caption={`Judge evaluations for ${paper.paperNumber}`}
        />
      </section>
    </>
  );
}
