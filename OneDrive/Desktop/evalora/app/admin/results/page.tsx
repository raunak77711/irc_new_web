import type { Metadata } from "next";
import { DownloadIcon, LockIcon } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { RankingTable } from "@/components/dashboard/ranking-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPercent } from "@/lib/format";
import {
  getMockDashboardStats,
  getMockPaper,
  getMockRanking,
  MOCK_RUBRIC,
  MOCK_TIE_BREAK_ORDER,
} from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Final Results",
};

export default function AdminResultsPage() {
  const stats = getMockDashboardStats();
  const rows = getMockRanking().map((row) => ({
    ...row,
    paper: getMockPaper(row.paperId)!,
  }));

  const criteriaById = new Map(
    MOCK_RUBRIC.criteria.map((criterion) => [criterion.id, criterion])
  );

  return (
    <>
      <PageHeader
        title="Final Results"
        description={`Rankings are derived from submitted evaluations, never stored. ${formatPercent(stats.completion.percent)} of expected evaluations are in.`}
        actions={
          <>
            <Button variant="outline" size="lg" disabled>
              <DownloadIcon aria-hidden="true" />
              Export CSV
            </Button>
            <Button size="lg" disabled>
              <LockIcon aria-hidden="true" />
              Close &amp; lock
            </Button>
          </>
        }
      />

      <PreviewNotice>
        Rankings below are computed from placeholder scores using the real
        scoring and tie-breaking code in <code>lib/scoring</code>. Locking the
        event and CSV export arrive in Phase 8.
      </PreviewNotice>

      <RankingTable rows={rows} />

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card className="gap-0">
          <CardHeader className="border-b pb-4">
            <CardTitle>Tie-breaking order</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
              Papers level on overall average are separated by criterion
              averages, in this order. Papers still level share a rank.
            </p>
            <ol className="divide-y text-sm">
              <li className="flex items-baseline gap-3 py-2">
                <span className="numeric w-4 text-xs text-muted-foreground">
                  1
                </span>
                <span>Overall average score</span>
              </li>
              {MOCK_TIE_BREAK_ORDER.map((criterionId, index) => (
                <li key={criterionId} className="flex items-baseline gap-3 py-2">
                  <span className="numeric w-4 text-xs text-muted-foreground">
                    {index + 2}
                  </span>
                  <span>{criteriaById.get(criterionId)?.name ?? criterionId}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <Card className="gap-0">
          <CardHeader className="border-b pb-4">
            <CardTitle>Before locking</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">
                  Every expected evaluation is submitted.
                </span>{" "}
                {stats.completion.completed} of {stats.completion.expected} so
                far, with {stats.drafts} still in draft.
              </li>
              <li>
                <span className="font-medium text-foreground">
                  Locking is one-way.
                </span>{" "}
                Judges can no longer edit, and any later correction is an
                explicit administrative override that is written to the audit
                log with both the old and the new value.
              </li>
              <li>
                <span className="font-medium text-foreground">
                  Rankings become final.
                </span>{" "}
                The PROVISIONAL label is dropped once a paper has all of its
                expected evaluations.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
