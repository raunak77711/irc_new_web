import Link from "next/link";
import { chain, nested } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { HoverRunner } from "@/components/motion/HoverRunner";
import { Lines } from "@/components/motion/Lines";
import { wingOrder, wings } from "@/content/organisation";

const art = { "research-innovation": nested, "research-engagement": chain };
const titles = {
  "research-innovation": ["Research and", "Innovation"],
  "research-engagement": ["Research", "Engagement"],
};

/** Two panels of equal weight, crossed by one unbroken line. */
export function Wings() {
  return (
    <section className="wings" aria-label="Our two wings">
      {wingOrder.map((id, i) => {
        const wing = wings[id];
        return (
          <HoverRunner key={id} className={`wing-panel wing-panel--${i ? "blush" : "mist"}`}>
            <Link href={wing.href} className="wing-panel__link thread-host">
              <span className="wing-panel__no nums">{`0${i + 1}`}</span>
              <Lines as="h2" className="title wing-panel__title" lines={titles[id]} />
              <p className="wing-panel__text">{wing.statement}</p>
              <span className="thread">Enter the wing</span>
              <div className="wing-panel__art">
                <LineFigure
                  id={i ? "wb" : "wa"}
                  figure={art[id]}
                  mode="view"
                  duration={1.5}
                  delay={i ? 0.7 : 0}
                  runner
                />
              </div>
            </Link>
          </HoverRunner>
        );
      })}
    </section>
  );
}
