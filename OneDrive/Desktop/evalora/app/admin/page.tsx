import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  ClipboardCheckIcon,
  FileTextIcon,
  GaugeIcon,
  UsersIcon,
} from "lucide-react";

import { ActivityFeed } from "@/components/dashboard/activity-feed";
import {
  JudgeProgress,
  PaperProgress,
} from "@/components/dashboard/progress-lists";
import { RankingTable } from "@/components/dashboard/ranking-table";
import { PageHeader, SectionHeading } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { StatCard } from "@/components/common/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPercent } from "@/lib/format";
import {
  getMockDashboardStats,
  getMockJudgeProgress,
  getMockPaper,
  getMockPaperProgress,
  getMockRanking,
  MOCK_AUDIT_LOG,
  MOCK_NOW,
} from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Overview",
};

export default function AdminOverviewPage() {
  const stats = getMockDashboardStats();
  const ranking = getMockRanking()
    .map((row) => ({ ...row, paper: getMockPaper(row.paperId)! }))
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="Overview"
        description="Evaluation progress across the conference, updated as judges submit."
        actions={
          <Button asChild variant="outline" size="lg">
            <Link href="/admin/live">
              Live monitor
              <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
            </Link>
          </Button>
        }
      />

      <PreviewNotice />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total papers"
          value={stats.papers}
          icon={FileTextIcon}
          hint="Across every track of the event"
        />
        <StatCard
          label="Judges"
          value={stats.judges}
          icon={UsersIcon}
          hint="Each judge is assigned every paper"
        />
        <StatCard
          label="Evaluations"
          value={`${stats.completion.completed} / ${stats.completion.expected}`}
          icon={ClipboardCheckIcon}
          hint={`${stats.drafts} further evaluations are in draft`}
        />
        <StatCard
          label="Completion"
          value={formatPercent(stats.completion.percent)}
          icon={GaugeIcon}
          progress={stats.completion.percent}
          hint="Submitted evaluations as a share of those expected"
        />
      </div>

      <section className="mt-8">
        <SectionHeading
          title="Live rankings"
          description="Provisional until every expected evaluation is submitted."
          actions={
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/results">View all</Link>
            </Button>
          }
        />
        <RankingTable rows={ranking} />
      </section>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <JudgeProgress rows={getMockJudgeProgress()} />
        <PaperProgress rows={getMockPaperProgress()} />
      </div>

      <Card className="mt-8 gap-0">
        <CardHeader className="border-b pb-4">
          <CardTitle>Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityFeed entries={MOCK_AUDIT_LOG.slice(0, 5)} now={MOCK_NOW} />
        </CardContent>
      </Card>
    </>
  );
}
