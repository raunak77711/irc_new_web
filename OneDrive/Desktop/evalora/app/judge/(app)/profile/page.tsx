import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { ProgressBar } from "@/components/common/progress-bar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPercent, initials } from "@/lib/format";
import { summariseCompletion } from "@/lib/scoring";
import {
  getMockJudgeTasks,
  MOCK_CURRENT_JUDGE,
  MOCK_EVENT,
} from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Profile",
};

export default function JudgeProfilePage() {
  const judge = MOCK_CURRENT_JUDGE;
  const tasks = getMockJudgeTasks();
  const completion = summariseCompletion(
    tasks.filter((task) => task.assignment.status === "submitted").length,
    tasks.length
  );

  return (
    <>
      <PageHeader
        title="Profile"
        description="Your account and panel membership."
      />

      <PreviewNotice>
        Profile details are placeholder data. They come from the{" "}
        <code>profiles</code> table once authentication lands in Phase 3.
      </PreviewNotice>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card className="gap-0">
          <CardHeader className="border-b pb-4">
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <div className="flex items-center gap-4">
              <Avatar className="size-12">
                <AvatarFallback className="text-sm font-medium">
                  {initials(judge.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="font-medium">{judge.name}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {judge.email}
                </p>
              </div>
              <Badge variant="secondary" className="ms-auto">
                Judge
              </Badge>
            </div>

            <Separator />

            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="text-muted-foreground">Institution</dt>
                <dd className="font-medium">{judge.institution ?? "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-muted-foreground">Event</dt>
                <dd className="font-medium">{MOCK_EVENT.name}</dd>
              </div>
              <div className="space-y-1 sm:col-span-2">
                <dt className="text-muted-foreground">Expertise</dt>
                <dd className="flex flex-wrap gap-1.5 pt-0.5">
                  {judge.expertise.map((topic) => (
                    <Badge
                      key={topic}
                      variant="secondary"
                      className="font-normal"
                    >
                      {topic}
                    </Badge>
                  ))}
                </dd>
              </div>
            </dl>

            <Separator />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Account changes are made by the conference office.
              </p>
              <Button variant="outline" size="lg" disabled>
                Request a change
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="gap-0">
            <CardHeader className="border-b pb-4">
              <CardTitle>Your progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="numeric text-2xl font-semibold">
                  {completion.completed}
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}
                    / {completion.expected}
                  </span>
                </span>
                <span className="numeric text-sm text-muted-foreground">
                  {formatPercent(completion.percent)}
                </span>
              </div>
              <ProgressBar
                value={completion.percent}
                label="Your evaluation progress"
              />
              <Button asChild variant="outline" size="lg" className="w-full">
                <Link href="/judge/papers">View my papers</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="gap-0">
            <CardHeader className="border-b pb-4">
              <CardTitle>What other judges can see</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Nothing. Your scores and comments are visible only to you and to
                the conference administrators. Row Level Security enforces this
                at the database, not just in this interface.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
