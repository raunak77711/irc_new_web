import { heroNarrow, heroTints, heroWide } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { MarkTints } from "@/components/line/MarkTints";
import { Lines } from "@/components/motion/Lines";
import { Action, Thread } from "@/components/ui/Links";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__art hero__art--wide">
        <LineFigure
          id="hw"
          figure={heroWide}
          mode="load"
          duration={2.1}
          delay={0.35}
          under={<MarkTints {...heroTints.wide} />}
        />
      </div>

      <div className="wrap hero__body">
        <p className="hero__id small quiet fade" style={{ "--delay": "500ms" } as React.CSSProperties}>
          Islington Research Community
          <br />
          Research &amp; Development Department
          <br />
          Kathmandu, Nepal
        </p>

        <Lines
          as="h1"
          id="hero-title"
          mode="load"
          delay={120}
          className="mega hero__title"
          lines={["Where curiosity", "becomes discovery."]}
        />

        <div className="hero__foot">
          <p className="hero__text enter" style={{ "--delay": "420ms" } as React.CSSProperties}>
            {site.description}
          </p>
          <div className="hero__actions enter" style={{ "--delay": "520ms" } as React.CSSProperties}>
            <Action href="/research">Explore our research</Action>
            <Thread href="/about">Discover IRC</Thread>
          </div>
        </div>
      </div>

      <div className="hero__art hero__art--narrow">
        <LineFigure
          id="hn"
          figure={heroNarrow}
          mode="load"
          duration={1.9}
          delay={0.3}
          under={<MarkTints {...heroTints.narrow} />}
        />
      </div>
    </section>
  );
}
