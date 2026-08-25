import type { Metadata } from "next";
import { ActivityIcon, GaugeIcon, RadioIcon } from "lucide-react";

import { ActivityFeed } from "@/components/dashboard/activity-feed";
import {
  JudgeProgress,
  PaperProgress,
} from "@/components/dashboard/progress-lists";
import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPercent } from "@/lib/format";
import {
  getMockDashboardStats,
  getMockJudgeProgress,
  getMockPaperProgress,
  MOCK_AUDIT_LOG,
  MOCK_NOW,
} from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Live Monitor",
};

/**
 * The screen an organiser leaves projected during the conference.
 *
 * PHASE 1 SCOPE: a static snapshot. Phase 7 subscribes to Supabase Realtime on
 * `evaluations` and `scores` and refetches the authoritative figures when a
 * change arrives - the socket signals that something changed, PostgreSQL
 * remains the source of truth for what it changed to.
 */
export default function AdminLivePage() {
  const stats = getMockDashboardStats();

  return (
    <>
      <PageHeader
        title="Live Monitor"
        description="Evaluation activity across the conference floor."
      />

      <PreviewNotice>
        This page is a static snapshot. Supabase Realtime subscriptions, and
        the automatic refresh they drive, arrive in Phase 7 — nothing on this
        screen updates on its own yet.
      </PreviewNotice>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Completion"
          value={formatPercent(stats.completion.percent)}
          icon={GaugeIcon}
          progress={stats.completion.percent}
        />
        <StatCard
          label="Submitted"
          value={`${stats.completion.completed} / ${stats.completion.expected}`}
          icon={ActivityIcon}
        />
        <StatCard
          label="In draft"
          value={stats.drafts}
          icon={RadioIcon}
          hint="Started but not yet submitted"
        />
        <StatCard
          label="Outstanding"
          value={
            stats.completion.expected - stats.completion.completed - stats.drafts
          }
          hint="Not yet opened by the assigned judge"
        />
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <JudgeProgress rows={getMockJudgeProgress()} />
        <PaperProgress rows={getMockPaperProgress()} />
      </div>

      <Card className="mt-8 gap-0">
        <CardHeader className="border-b pb-4">
          <CardTitle>Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityFeed entries={MOCK_AUDIT_LOG} now={MOCK_NOW} />
        </CardContent>
      </Card>
    </>
  );
}
