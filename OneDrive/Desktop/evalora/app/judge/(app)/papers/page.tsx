import type { Metadata } from "next";
import { InboxIcon } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { PaperCard } from "@/components/papers/paper-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getMockJudgeTasks, type MockJudgeTask } from "@/lib/mock/data";

export const metadata: Metadata = {
  title: "My Papers",
};

function PaperGrid({ tasks }: { tasks: MockJudgeTask[] }) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={InboxIcon}
        title="Nothing here"
        description="Papers move between these lists as you start and submit evaluations."
        compact
      />
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {tasks.map((task) => (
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
  );
}

/**
 * A judge's assigned papers, filtered by state.
 *
 * "Pending" is a tab rather than its own route: it is a view of the same list,
 * and giving it a URL would imply a separate collection of papers.
 */
export default function JudgePapersPage() {
  const tasks = getMockJudgeTasks();

  const views = [
    { value: "all", label: "All", tasks },
    {
      value: "pending",
      label: "Pending",
      tasks: tasks.filter((task) =>
        ["pending", "draft"].includes(task.assignment.status)
      ),
    },
    {
      value: "submitted",
      label: "Submitted",
      tasks: tasks.filter((task) => task.assignment.status === "submitted"),
    },
  ];

  return (
    <>
      <PageHeader
        title="My Papers"
        description={`${tasks.length} papers assigned to you for this event.`}
      />

      <PreviewNotice />

      <Tabs defaultValue="all">
        <TabsList variant="line" className="mb-4">
          {views.map((view) => (
            <TabsTrigger key={view.value} value={view.value}>
              {view.label}
              <span className="numeric text-xs text-muted-foreground">
                {view.tasks.length}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {views.map((view) => (
          <TabsContent key={view.value} value={view.value}>
            <PaperGrid tasks={view.tasks} />
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
