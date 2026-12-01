import type { Metadata } from "next";
import { broken } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { Action, Thread } from "@/components/ui/Links";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Page>
      <section className="lost">
        <div className="wrap">
          <Lines as="h1" mode="load" delay={80} className="mega" lines={["This line of", "inquiry ends here."]} />
          <p className="lede lost__text enter" style={{ "--delay": "420ms" } as React.CSSProperties}>
            There is no page at this address. It may have moved, or the link may be mistyped.
          </p>
          <p className="lost__links enter" style={{ "--delay": "500ms" } as React.CSSProperties}>
            <Action href="/">Start again from home</Action>
            <Thread href="/research">Go to the archive</Thread>
          </p>
        </div>
        <div className="lost__art">
          <LineFigure
            id="nf"
            figure={broken}
            mode="load"
            duration={1.6}
            delay={0.2}
            style={{ "--point-delay": "1.8s" } as React.CSSProperties}
          />
        </div>
      </section>
    </Page>
  );
}
