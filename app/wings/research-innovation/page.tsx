import { ViewTransition } from "react";
import { nestedWide } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { ScrollThread } from "@/components/motion/ScrollThread";
import { ResearchRow } from "@/components/sections/ResearchRow";
import { WingBoard } from "@/components/sections/WingBoard";
import { WingInvitation } from "@/components/sections/WingInvitation";
import { Thread } from "@/components/ui/Links";
import { researchTasks, wings } from "@/content/organisation";
import { getResearch } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const wing = wings["research-innovation"];

export const metadata = pageMetadata({
  title: wing.name,
  description: wing.statement,
  path: wing.href,
});

export default function ResearchInnovationPage() {
  const latest = getResearch().slice(0, 2);

  return (
    <Page>
      <section className="ri-hero">
        <div className="wrap ri-hero__body">
          <Lines as="h1" mode="load" delay={100} className="mega" lines={["Research and", "Innovation"]} />
          <p className="lede enter ri-hero__text" style={{ "--delay": "380ms" } as React.CSSProperties}>
            {wing.statement}
          </p>
        </div>
        <div className="ri-hero__art">
          <ViewTransition name="wing-research" share="carry" default="none">
            <LineFigure id="ri" figure={nestedWide} mode="load" duration={1.8} delay={0.2} className="line-carried" />
          </ViewTransition>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="purpose">
        <div className="grid-12 ri-purpose">
          <h2 id="purpose" className="heading">
            What this wing is for
          </h2>
          <p className="lede" data-reveal="rise">
            {wing.purpose}
          </p>
        </div>
      </section>

      <section className="ri-tasks wrap" aria-labelledby="tasks">
        <h2 id="tasks" className="sr-only">
          Responsibilities
        </h2>
        <ScrollThread className="ri-tasks__frame" offset={["start 0.6", "end 0.6"]}>
          <span className="ri-tasks__thread" aria-hidden="true" />
          <dl>
            {researchTasks.map((t) => (
              <div key={t.name} data-reveal="fade">
                <dt className="display">{t.name}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </ScrollThread>
      </section>

      {latest.length > 0 && (
        <section className="wrap section" aria-labelledby="latest">
          <h2 id="latest" className="title mb-10">
            Latest from the wing
          </h2>
          <ol>
            {latest.map((item) => (
              <li key={item.slug} className="research-row">
                <ResearchRow item={item} />
              </li>
            ))}
          </ol>
          <p className="mt-10">
            <Thread href="/research">All research and publications</Thread>
          </p>
        </section>
      )}

      <section className="section wrap" aria-labelledby="board">
        <div className="grid-12 board-head">
          <h2 id="board" className="display">
            The Wing Board
          </h2>
          <p className="quiet">
            The wing governs itself through a board elected each year by its members. Names will be added once the
            board’s appointments are confirmed.
          </p>
        </div>
        <WingBoard wing="research-innovation" id="rb" />
      </section>

      <WingInvitation wing="research-innovation" title="Bring a question you have not been able to put down." />
    </Page>
  );
}
