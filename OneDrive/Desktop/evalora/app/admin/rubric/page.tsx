import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, LockIcon, PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MOCK_RUBRIC, MOCK_RUBRIC_TOTAL } from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Rubric",
};

export default function AdminRubricPage() {
  const rubrics = [MOCK_RUBRIC];

  return (
    <>
      <PageHeader
        title="Rubric"
        description="Scoring criteria are configuration, never code. Each event can define its own."
        actions={
          <Button size="lg" disabled>
            <PlusIcon aria-hidden="true" />
            New rubric
          </Button>
        }
      />

      <PreviewNotice>
        This rubric is placeholder configuration. Creating and editing criteria
        arrives in Phase 4.
      </PreviewNotice>

      <div className="grid gap-4 lg:grid-cols-2">
        {rubrics.map((rubric) => (
          <Card key={rubric.id}>
            <CardContent className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <h2 className="font-medium">
                    <Link
                      href={`/admin/rubric/${rubric.id}`}
                      className="rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
                    >
                      {rubric.name}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {rubric.description}
                  </p>
                </div>

                {rubric.inUse ? (
                  <Badge
                    variant="secondary"
                    className="h-6 shrink-0 gap-1.5 rounded-md px-2"
                  >
                    <LockIcon aria-hidden="true" />
                    In use
                  </Badge>
                ) : null}
              </div>

              <dl className="divide-y border-t pt-1 text-sm">
                {rubric.criteria.map((criterion) => (
                  <div
                    key={criterion.id}
                    className="flex items-baseline justify-between gap-4 py-2"
                  >
                    <dt className="min-w-0 truncate">{criterion.name}</dt>
                    <dd className="numeric shrink-0 text-muted-foreground">
                      {criterion.maxScore}
                    </dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-4 py-2 font-medium">
                  <dt>Total</dt>
                  <dd className="numeric">{MOCK_RUBRIC_TOTAL}</dd>
                </div>
              </dl>

              <Button asChild variant="outline" size="lg" className="w-full">
                <Link href={`/admin/rubric/${rubric.id}`}>
                  Open rubric
                  <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
