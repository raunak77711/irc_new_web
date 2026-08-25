import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ClipboardCheckIcon, InboxIcon } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { PageHeader, SectionHeading } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { ProgressBar } from "@/components/common/progress-bar";
import { PaperCard } from "@/components/papers/paper-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatPercent } from "@/lib/format";
import { summariseCompletion } from "@/lib/scoring";
import { getMockJudgeTasks, MOCK_CURRENT_JUDGE } from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function JudgeDashboardPage() {
  const tasks = getMockJudgeTasks();
  const submitted = tasks.filter(
    (task) => task.assignment.status === "submitted"
  );
  const outstanding = tasks.filter(
    (task) => task.assignment.status === "draft"
  );
  const notStarted = tasks.filter(
    (task) => task.assignment.status === "pending"
  );

  const completion = summariseCompletion(submitted.length, tasks.length);
  const upNext = [...outstanding, ...notStarted].slice(0, 3);
  const firstName = MOCK_CURRENT_JUDGE.name.replace(/^(Dr|Prof)\.\s+/, "");

  return (
    <>
      <PageHeader
        title={`Welcome, ${firstName}`}
        description="Your assigned papers for this conference."
      />

      <PreviewNotice>
        Your assignments and scores are placeholder data. Sign-in, real
        assignments and saved evaluations arrive in Phases 3 to 5.
      </PreviewNotice>

      <Card className="gap-0">
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
                Evaluation progress
              </p>
              <p className="numeric mt-1 text-2xl leading-none font-semibold">
                {completion.completed}
                <span className="text-base font-normal text-muted-foreground">
                  {" "}
                  of {completion.expected} completed
                </span>
              </p>
            </div>
            <p className="numeric text-sm text-muted-foreground">
              {formatPercent(completion.percent)}
            </p>
          </div>

          <ProgressBar
            value={completion.percent}
            label="Your evaluation progress"
          />

          <p className="text-xs text-muted-foreground">
            {outstanding.length} in draft · {notStarted.length} not started
          </p>
        </CardContent>
      </Card>

      <section className="mt-8">
        <SectionHeading
          title="Up next"
          description="Papers still waiting on your evaluation."
          actions={
            <Button asChild variant="ghost" size="sm">
              <Link href="/judge/papers">
                All papers
                <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
          }
        />

        {upNext.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {upNext.map((task) => (
              <PaperCard
                key={task.assignment.id}
                paper={task.paper}
                status={task.assignment.status}
                scoredCriteria={task.scoredCriteria}
                totalCriteria={task.totalCriteria}
                evaluateHref={`/judge/evaluate/${task.paper.id}`}
                detailHref={`/judge/papers/${task.paper.id}`}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={ClipboardCheckIcon}
            title="Every assigned paper is evaluated"
            description="Thank you. You can still revise a submitted evaluation while the event is open."
            action={
              <Button asChild variant="outline">
                <Link href="/judge/completed">Review completed</Link>
              </Button>
            }
          />
        )}
      </section>

      {tasks.length === 0 ? (
        <EmptyState
          className="mt-8"
          icon={InboxIcon}
          title="No papers assigned yet"
          description="The conference office assigns papers to judges before evaluation opens."
        />
      ) : null}
    </>
  );
}
