import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { EventStatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/format";
import { MOCK_EVENT, MOCK_RUBRIC } from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "Settings",
};

export default function AdminSettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Event configuration and access control."
        actions={
          <Button size="lg" disabled>
            Save changes
          </Button>
        }
      />

      <PreviewNotice>
        These fields are read-only placeholders. Saving writes to the{" "}
        <code>events</code> table from Phase 4, guarded by an admin-only RLS
        policy.
      </PreviewNotice>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card className="gap-0">
          <CardHeader className="border-b pb-4">
            <CardTitle>Event</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <div className="space-y-2">
              <Label htmlFor="event-name">Event name</Label>
              <Input
                id="event-name"
                defaultValue={MOCK_EVENT.name}
                disabled
                className="h-10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-description">Description</Label>
              <Textarea
                id="event-description"
                defaultValue={MOCK_EVENT.description ?? ""}
                disabled
                rows={3}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="event-start">Starts</Label>
                <Input
                  id="event-start"
                  defaultValue={
                    MOCK_EVENT.startDate ? formatDate(MOCK_EVENT.startDate) : ""
                  }
                  disabled
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-end">Ends</Label>
                <Input
                  id="event-end"
                  defaultValue={
                    MOCK_EVENT.endDate ? formatDate(MOCK_EVENT.endDate) : ""
                  }
                  disabled
                  className="h-10"
                />
              </div>
            </div>

            <Separator />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium">Evaluation status</p>
                <p className="text-sm text-muted-foreground">
                  Judges can submit and edit while the event is open.
                </p>
              </div>
              <EventStatusBadge status={MOCK_EVENT.status} />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="gap-0">
            <CardHeader className="border-b pb-4">
              <CardTitle>Scoring</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4 text-sm">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-muted-foreground">Rubric</span>
                <span className="font-medium">{MOCK_RUBRIC.name}</span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-muted-foreground">Criteria</span>
                <span className="numeric font-medium">
                  {MOCK_RUBRIC.criteria.length}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-muted-foreground">Maximum score</span>
                <span className="numeric font-medium">
                  {MOCK_RUBRIC.criteria.reduce(
                    (sum, criterion) => sum + criterion.maxScore,
                    0
                  )}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="gap-0">
            <CardHeader className="border-b pb-4">
              <CardTitle>Access</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Roles are stored on the profile, enforced server-side, and
                backed by Row Level Security so a judge cannot read another
                judge&apos;s evaluations even with a direct query. Hiding
                controls in the interface is never the security boundary.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
