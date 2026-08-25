import type { Metadata } from "next";
import Link from "next/link";
import { UserRoundPlusIcon } from "lucide-react";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { ProgressBar } from "@/components/common/progress-bar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPercent, initials } from "@/lib/format";
import { getMockJudgeProgress, type MockJudgeProgress } from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Judges",
};

const columns: DataTableColumn<MockJudgeProgress>[] = [
  {
    id: "judge",
    header: "Judge",
    className: "min-w-56",
    cell: (row) => (
      <div className="flex items-center gap-3">
        <Avatar className="size-7 shrink-0">
          <AvatarFallback className="text-[0.65rem] font-medium">
            {initials(row.judge.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <Link
            href={`/admin/judges/${row.judge.id}`}
            className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            {row.judge.name}
          </Link>
          <p className="truncate text-xs text-muted-foreground">
            {row.judge.email}
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "institution",
    header: "Institution",
    className: "min-w-48",
    hideBelow: "lg",
    cell: (row) => (
      <span className="text-muted-foreground">
        {row.judge.institution ?? "—"}
      </span>
    ),
  },
  {
    id: "expertise",
    header: "Expertise",
    className: "min-w-44",
    hideBelow: "xl",
    cell: (row) => (
      <div className="flex flex-wrap gap-1">
        {row.judge.expertise.map((topic) => (
          <Badge key={topic} variant="secondary" className="font-normal">
            {topic}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    id: "progress",
    header: "Progress",
    className: "w-44",
    cell: (row) => (
      <div className="space-y-1.5">
        <div className="numeric flex items-baseline justify-between gap-2 text-xs text-muted-foreground">
          <span>
            {row.submitted} / {row.assigned}
          </span>
          <span>{formatPercent(row.percent)}</span>
        </div>
        <ProgressBar
          value={row.percent}
          label={`${row.judge.name} evaluation progress`}
          className="h-1"
        />
      </div>
    ),
  },
  {
    id: "drafts",
    header: "Drafts",
    align: "end",
    className: "w-20",
    hideBelow: "md",
    cell: (row) => (
      <span className="numeric text-muted-foreground">{row.drafts}</span>
    ),
  },
];

export default function AdminJudgesPage() {
  const rows = getMockJudgeProgress();

  return (
    <>
      <PageHeader
        title="Judges"
        description={`${rows.length} judges on the evaluation panel.`}
        actions={
          <Button size="lg" disabled>
            <UserRoundPlusIcon aria-hidden="true" />
            Invite judge
          </Button>
        }
      />

      <PreviewNotice>
        Judge accounts are placeholder records. Inviting judges creates a
        Supabase Auth user and a profile row in Phase 4.
      </PreviewNotice>

      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.judge.id}
        caption="Judges on the panel with their evaluation progress"
      />
    </>
  );
}
