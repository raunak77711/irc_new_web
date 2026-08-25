import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, FileTextIcon } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMockJudgeTaskForPaper, MOCK_RUBRIC_TOTAL } from "@/lib/mock/data";

export async function generateMetadata({
  params,
}: PageProps<"/judge/papers/[id]">): Promise<Metadata> {
  const { id } = await params;
  const task = getMockJudgeTaskForPaper(id);
  return { title: task ? task.paper.title : "Paper" };
}

/**
 * A judge's read-only view of an assigned paper. It shows only what this judge
 * is entitled to see - never another judge's scores, and never the paper's
 * average. Phase 2 enforces that with RLS rather than by omitting it here.
 */
export default async function JudgePaperDetailPage({
  params,
}: PageProps<"/judge/papers/[id]">) {
  const { id } = await params;
  const task = getMockJudgeTaskForPaper(id);
  if (!task) notFound();

  const { paper, assignment } = task;

  return (
    <>
      <PageHeader
        backHref="/judge/papers"
        backLabel="My papers"
        eyebrow={paper.paperNumber}
        title={paper.title}
        description={paper.authors[0]?.institution ?? undefined}
        actions={
          <>
            <Button variant="outline" size="lg" disabled>
              <FileTextIcon aria-hidden="true" />
              View PDF
            </Button>
            <Button asChild size="lg">
              <Link href={`/judge/evaluate/${paper.id}`}>
                {assignment.status === "submitted"
                  ? "Review evaluation"
                  : assignment.status === "draft"
                    ? "Continue evaluation"
                    : "Evaluate"}
                <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
          </>
        }
      />

      <PreviewNotice>
        Paper details are placeholder data. PDFs are served from private
        Supabase Storage through short-lived signed URLs from Phase 4.
      </PreviewNotice>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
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

        <div className="space-y-4">
          <Card className="gap-0">
            <CardHeader className="border-b pb-4">
              <CardTitle>Your evaluation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Status</span>
                <StatusBadge status={assignment.status} />
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-muted-foreground">Criteria scored</span>
                <span className="numeric font-medium">
                  {task.scoredCriteria} / {task.totalCriteria}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-muted-foreground">Your total</span>
                <span className="numeric font-medium">
                  {assignment.totalScore === null
                    ? "—"
                    : `${assignment.totalScore} / ${MOCK_RUBRIC_TOTAL}`}
                </span>
              </div>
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
      </div>
    </>
  );
}
