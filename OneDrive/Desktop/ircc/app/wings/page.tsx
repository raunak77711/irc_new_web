import Link from "next/link";
import { ViewTransition } from "react";
import { chainWide, nestedWide } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { HoverRunner } from "@/components/motion/HoverRunner";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { OrgDiagram } from "@/components/sections/OrgDiagram";
import { wings } from "@/content/organisation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Wings",
  description:
    "IRC works through two independent wings: the Research and Innovation Wing and the Research Engagement Wing.",
  path: "/wings",
});

const research = wings["research-innovation"];
const engagement = wings["research-engagement"];

export default function WingsPage() {
  return (
    <Page>
      <section className="wings-hero wrap">
        <Lines as="h1" mode="load" delay={120} className="mega" lines={["Two wings,", "one line of inquiry."]} />
        <p className="lede enter wings-hero__text" style={{ "--delay": "420ms" } as React.CSSProperties}>
          IRC works through two wings. Each is independent, each is governed by its own elected board, and neither is
          complete without the other. One goes deeper. One reaches wider.
        </p>
      </section>

      {/* One line passes through both: out of the first at the right, into the second at the left. */}
      <HoverRunner className="wing-band wing-band--mist">
        <Link href={research.href} className="wing-band__link thread-host">
          <div className="wing-band__art">
            <ViewTransition name="wing-research" share="carry" default="none">
              <LineFigure id="wn" figure={nestedWide} mode="load" duration={1.6} delay={0.4} runner />
            </ViewTransition>
          </div>
          <div className="wing-band__text">
            <h2 className="display">Research and Innovation</h2>
            <p className="mt-6 measure">{research.statement}</p>
            <ul className="wing-band__list small">
              {research.activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <span className="thread mt-8">Enter the wing</span>
          </div>
        </Link>
      </HoverRunner>

      <HoverRunner className="wing-band wing-band--blush">
        <Link href={engagement.href} className="wing-band__link wing-band__link--flip thread-host">
          <div className="wing-band__art">
            <ViewTransition name="wing-engagement" share="carry" default="none">
              <LineFigure id="wc" figure={chainWide} mode="view" duration={1.6} runner />
            </ViewTransition>
          </div>
          <div className="wing-band__text">
            <h2 className="display">Research Engagement</h2>
            <p className="mt-6 measure">{engagement.statement}</p>
            <ul className="wing-band__list small">
              {engagement.activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <span className="thread mt-8">Enter the wing</span>
          </div>
        </Link>
      </HoverRunner>

      <section id="structure" className="section wrap" aria-labelledby="structure-title">
        <div className="grid-12 wings-structure__head">
          <Lines id="structure-title" className="display" lines={["How it fits", "together"]} />
          <p className="quiet" data-reveal="rise">
            Each wing runs its own day-to-day work, in keeping with the Articles of Association and the directives of
            the R&amp;D Supervisor and the R&amp;D Committee.
          </p>
        </div>
        <OrgDiagram />
      </section>
    </Page>
  );
}
