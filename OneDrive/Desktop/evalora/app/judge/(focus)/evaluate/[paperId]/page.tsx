import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileTextIcon } from "lucide-react";

import { PreviewNotice } from "@/components/common/preview-notice";
import { StatusBadge } from "@/components/common/status-badge";
import { EvaluationForm } from "@/components/evaluation/evaluation-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatAuthorList } from "@/lib/format";
import {
  getMockJudgeTaskForPaper,
  MOCK_RUBRIC,
  MOCK_RUBRIC_TOTAL,
} from "@/lib/mock/data";

export async function generateMetadata({
  params,
}: PageProps<"/judge/evaluate/[paperId]">): Promise<Metadata> {
  const { paperId } = await params;
  const task = getMockJudgeTaskForPaper(paperId);
  return { title: task ? `Evaluate ${task.paper.paperNumber}` : "Evaluate" };
}

/**
 * The evaluation form: the most important screen in Evalora.
 *
 * The paper is presented first and briefly - number, title, authors, abstract -
 * then the criteria, then the running total. Everything else is stripped away.
 *
 * PHASE 1 SCOPE: the rubric and any existing scores come from `lib/mock/`.
 * From Phase 5 this page loads the judge's own evaluation through RLS, and the
 * form posts to a Server Action that re-validates, recomputes the total, and
 * writes scores and the audit entry in one transaction.
 */
export default async function JudgeEvaluatePage({
  params,
}: PageProps<"/judge/evaluate/[paperId]">) {
  const { paperId } = await params;
  const task = getMockJudgeTaskForPaper(paperId);
  if (!task) notFound();

  const { paper, assignment } = task;
  const comments: Record<string, string> = {};

  return (
    <>
      <div className="mb-6">
        <Link
          href={`/judge/papers/${paper.id}`}
          className="numeric rounded-sm font-mono text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          {paper.paperNumber}
        </Link>

        <h1 className="mt-2 text-xl font-semibold tracking-[-0.01em] text-balance sm:text-2xl">
          {paper.title}
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          {formatAuthorList(paper.authors.map((author) => author.name))}
          {paper.authors[0]?.institution ? (
            <>
              <span aria-hidden="true"> · </span>
              {paper.authors[0].institution}
            </>
          ) : null}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <StatusBadge status={assignment.status} />
          <Button variant="outline" size="sm" disabled>
            <FileTextIcon aria-hidden="true" />
            View PDF
          </Button>
        </div>
      </div>

      {paper.abstract ? (
        <Card className="mb-6 gap-0" size="sm">
          <CardContent>
            <h2 className="mb-1.5 text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
              Abstract
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {paper.abstract}
            </p>
          </CardContent>
        </Card>
      ) : null}

      <PreviewNotice>
        The form below validates for real and totals as you type, but there is
        nowhere to save to yet — drafts and submission arrive in Phase 5.
      </PreviewNotice>

      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium">Evaluation</h2>
        <p className="numeric text-xs text-muted-foreground">
          {MOCK_RUBRIC.criteria.length} criteria · {MOCK_RUBRIC_TOTAL} points
        </p>
      </div>

      <EvaluationForm
        criteria={MOCK_RUBRIC.criteria}
        initialScores={assignment.scores}
        initialComments={comments}
        status={assignment.status}
      />
    </>
  );
}
