import { ViewTransition } from "react";
import { chainWide } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { UnitLeader, WingBoard } from "@/components/sections/WingBoard";
import { WingInvitation } from "@/components/sections/WingInvitation";
import { Thread } from "@/components/ui/Links";
import { leadership } from "@/content/leadership";
import { units, wings } from "@/content/organisation";
import { pageMetadata } from "@/lib/seo";

const wing = wings["research-engagement"];
const [events, outreach] = units;

export const metadata = pageMetadata({
  title: wing.name,
  description: wing.statement,
  path: wing.href,
});

export default function ResearchEngagementPage() {
  return (
    <Page>
      <section className="re-hero">
        <div className="re-hero__art">
          <ViewTransition name="wing-engagement" share="carry" default="none">
            <LineFigure id="re" figure={chainWide} mode="load" duration={1.8} delay={0.2} className="line-carried" />
          </ViewTransition>
        </div>
        <div className="wrap re-hero__body">
          <Lines as="h1" mode="load" delay={100} className="mega" lines={["Research", "Engagement"]} />
          <p className="lede enter re-hero__text" style={{ "--delay": "380ms" } as React.CSSProperties}>
            {wing.statement}
          </p>
        </div>
      </section>

      <section className="section wrap re-purpose" aria-labelledby="purpose">
        <div className="grid-12">
          <h2 id="purpose" className="sr-only">
            Purpose
          </h2>
          <p className="title re-purpose__text" data-reveal="fade">
            {wing.purpose}
          </p>
        </div>
        <ul className="re-jump">
          {units.map((u) => (
            <li key={u.id}>
              <Thread href={`#${u.id}`}>{u.name}</Thread>
            </li>
          ))}
        </ul>
      </section>

      <section id="events" className="re-unit wrap" aria-labelledby="events-unit">
        <div className="grid-12">
          <div className="re-unit__side">
            <h2 id="events-unit" className="display">
              Research Events Unit
            </h2>
            <p className="lede mt-8">{events.summary}</p>
            <UnitLeader post={leadership.units.events} />
          </div>
          <dl className="re-unit__tasks" data-reveal="list">
            {events.strands[0].tasks.map((t) => (
              <div key={t.name}>
                <dt className="heading">{t.name}</dt>
                <dd className="quiet">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="outreach" className="re-outreach" aria-labelledby="outreach-unit">
        <div className="wrap">
          <h2 id="outreach-unit" className="display re-outreach__title">
            Research Promotion and Outreach Unit
          </h2>
          <div className="grid-12 re-outreach__intro">
            <p className="lede">{outreach.summary}</p>
            <UnitLeader post={leadership.units.outreach} />
          </div>
          <div className="re-outreach__strands">
            {outreach.strands.map((s) => (
              <div key={s.name}>
                <h3 className="title">{s.name}</h3>
                <ul data-reveal="list">
                  {s.tasks.map((t) => (
                    <li key={t.name}>{t.text}</li>
                  ))}
                </ul>
                <p className="mt-10">
                  <Thread href={s.name === "Magazine" ? "/magazine" : "/events"}>
                    {s.name === "Magazine" ? "The IRC Magazine" : "Events and competitions"}
                  </Thread>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="board">
        <div className="grid-12 board-head">
          <h2 id="board" className="display">
            The Wing Board
          </h2>
          <p className="quiet">
            One board governs the wing and both of its units, and is elected each year by the wing’s members. Names
            will be added once the board’s appointments are confirmed.
          </p>
        </div>
        <WingBoard wing="research-engagement" id="rg" />
      </section>

      <WingInvitation wing="research-engagement" title="Help a good idea reach the people who should hear it." />
    </Page>
  );
}
