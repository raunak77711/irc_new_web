import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MailIcon } from "lucide-react";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { PageHeader, SectionHeading } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { StatCard } from "@/components/common/stat-card";
import { StatusBadge } from "@/components/common/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatPercent, formatScore } from "@/lib/format";
import {
  getMockJudge,
  getMockJudgeProgress,
  getMockPaper,
  MOCK_ASSIGNMENTS,
  type MockAssignment,
} from "@/lib/mock/data";

export async function generateMetadata({
  params,
}: PageProps<"/admin/judges/[id]">): Promise<Metadata> {
  const { id } = await params;
  const judge = getMockJudge(id);
  return { title: judge ? judge.name : "Judge" };
}

const columns: DataTableColumn<MockAssignment>[] = [
  {
    id: "paper",
    header: "Paper",
    className: "min-w-64",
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
    id: "status",
    header: "Status",
    className: "w-32",
    cell: (row) => <StatusBadge status={row.status} />,
  },
  {
    id: "total",
    header: "Score",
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

export default async function AdminJudgeDetailPage({
  params,
}: PageProps<"/admin/judges/[id]">) {
  const { id } = await params;
  const judge = getMockJudge(id);
  if (!judge) notFound();

  const assignments = MOCK_ASSIGNMENTS.filter((row) => row.judgeId === judge.id);
  const progress = getMockJudgeProgress().find(
    (row) => row.judge.id === judge.id
  );

  return (
    <>
      <PageHeader
        backHref="/admin/judges"
        backLabel="All judges"
        eyebrow={judge.institution ?? undefined}
        title={judge.name}
        description={judge.email}
        actions={
          <Button variant="outline" size="lg" disabled>
            <MailIcon aria-hidden="true" />
            Send reminder
          </Button>
        }
      />

      <PreviewNotice />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Assigned" value={assignments.length} />
        <StatCard label="Submitted" value={progress?.submitted ?? 0} />
        <StatCard label="In draft" value={progress?.drafts ?? 0} />
        <StatCard
          label="Completion"
          value={formatPercent(progress?.percent ?? 0)}
          progress={progress?.percent ?? 0}
        />
      </div>

      {judge.expertise.length > 0 ? (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
            Expertise
          </span>
          {judge.expertise.map((topic) => (
            <Badge key={topic} variant="secondary" className="font-normal">
              {topic}
            </Badge>
          ))}
        </div>
      ) : null}

      <section className="mt-8">
        <SectionHeading
          title="Assigned papers"
          description="Administrators can see individual scores; judges cannot see each other's."
        />
        <DataTable
          columns={columns}
          rows={assignments}
          getRowKey={(row) => row.id}
          caption={`Papers assigned to ${judge.name}`}
        />
      </section>
    </>
  );
}
