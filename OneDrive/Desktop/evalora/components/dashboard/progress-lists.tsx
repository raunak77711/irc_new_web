import Link from "next/link";

import { ProgressRow } from "@/components/common/progress-bar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatScore } from "@/lib/format";
import type { MockJudgeProgress, MockPaperProgress } from "@/lib/mock/data";

/**
 * How far each judge has got. Sorted by completion so the panel members who
 * need a nudge are at the bottom of a short, scannable list.
 */
export function JudgeProgress({ rows }: { rows: MockJudgeProgress[] }) {
  return (
    <Card className="gap-0">
      <CardHeader className="border-b pb-4">
        <CardTitle>Judge progress</CardTitle>
      </CardHeader>
      <CardContent className="divide-y">
        {rows.map((row) => (
          <ProgressRow
            key={row.judge.id}
            title={
              <Link
                href={`/admin/judges/${row.judge.id}`}
                className="rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                {row.judge.name}
              </Link>
            }
            label={row.judge.name}
            meta={row.judge.institution ?? undefined}
            completed={row.submitted}
            expected={row.assigned}
            percent={row.percent}
            trailing={
              row.drafts > 0 ? (
                <Badge className="h-5 rounded-md border-transparent bg-draft-surface px-1.5 text-[0.6875rem] font-medium text-draft-foreground">
                  {row.drafts} draft{row.drafts === 1 ? "" : "s"}
                </Badge>
              ) : null
            }
          />
        ))}
      </CardContent>
    </Card>
  );
}

/**
 * How many of the expected evaluations each paper has received. This is the
 * list an administrator watches to decide whether the event can be closed.
 */
export function PaperProgress({ rows }: { rows: MockPaperProgress[] }) {
  return (
    <Card className="gap-0">
      <CardHeader className="border-b pb-4">
        <CardTitle>Paper progress</CardTitle>
      </CardHeader>
      <CardContent className="max-h-[26rem] divide-y overflow-y-auto">
        {rows.map((row) => (
          <ProgressRow
            key={row.paper.id}
            title={
              <Link
                href={`/admin/papers/${row.paper.id}`}
                className="rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                {row.paper.title}
              </Link>
            }
            label={row.paper.paperNumber}
            meta={row.paper.paperNumber}
            completed={row.submitted}
            expected={row.expected}
            percent={row.percent}
            trailing={
              row.averageTotal !== null ? (
                <span className="numeric text-xs font-medium">
                  {formatScore(row.averageTotal)}
                </span>
              ) : null
            }
          />
        ))}
      </CardContent>
    </Card>
  );
}
