import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GripVerticalIcon, PlusIcon, TriangleAlertIcon } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MOCK_RUBRIC, MOCK_RUBRIC_TOTAL } from "@/lib/mock/data";

export async function generateMetadata({
  params,
}: PageProps<"/admin/rubric/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: id === MOCK_RUBRIC.id ? MOCK_RUBRIC.name : "Rubric" };
}

export default async function AdminRubricDetailPage({
  params,
}: PageProps<"/admin/rubric/[id]">) {
  const { id } = await params;
  if (id !== MOCK_RUBRIC.id) notFound();

  const rubric = MOCK_RUBRIC;

  return (
    <>
      <PageHeader
        backHref="/admin/rubric"
        backLabel="All rubrics"
        title={rubric.name}
        description={rubric.description ?? undefined}
        actions={
          <Button size="lg" disabled>
            <PlusIcon aria-hidden="true" />
            Add criterion
          </Button>
        }
      />

      <PreviewNotice />

      {rubric.inUse ? (
        <div
          role="note"
          className="mb-6 flex items-start gap-2.5 rounded-lg border border-draft/30 bg-draft-surface px-3.5 py-3 text-sm leading-relaxed text-draft-foreground"
        >
          <TriangleAlertIcon
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
          />
          <p>
            <span className="font-medium">
              This rubric already has submitted evaluations.
            </span>{" "}
            Changing a maximum score or deleting a criterion would silently
            rewrite how past evaluations are read. From Phase 4, edits that
            affect scoring will require a new rubric version so historical
            results stay consistent.
          </p>
        </div>
      ) : null}

      <Card className="gap-0 py-0">
        <CardContent className="divide-y px-4 sm:px-6">
          {rubric.criteria.map((criterion, index) => (
            <div
              key={criterion.id}
              className="flex items-start gap-3 py-4 sm:gap-4"
            >
              <GripVerticalIcon
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-muted-foreground/40"
              />

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-baseline gap-2">
                  <span
                    aria-hidden="true"
                    className="numeric text-xs font-medium text-muted-foreground/70"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-sm font-medium">{criterion.name}</h2>
                </div>
                <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                  {criterion.description}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="numeric text-sm font-medium">
                  {criterion.maxScore}
                </p>
                <p className="text-xs text-muted-foreground">max</p>
              </div>
            </div>
          ))}

          <div className="flex items-baseline justify-between gap-4 py-4">
            <span className="text-sm font-medium">Total</span>
            <span className="numeric text-sm font-medium">
              {MOCK_RUBRIC_TOTAL}
            </span>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
