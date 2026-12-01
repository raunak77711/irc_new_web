"use client";

import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

interface Props {
  children: ReactNode;
  className?: string;
  offset?: Offset;
}

/** Draws the line inside it as the reader scrolls, led by the point if there is one. */
export function ScrollThread({ children, className, offset = ["start 0.92", "end 0.55"] }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 34, restDelta: 0.0004 });

  useMotionValueEvent(progress, "change", (v) => {
    const el = ref.current;
    if (!el || still) return;
    el.style.setProperty("--p", v.toFixed(4));
    const track = el.querySelector<SVGPathElement>(".line-track");
    const runner = el.querySelector<SVGCircleElement>(".line-runner");
    if (!track || !runner) return;
    const at = track.getPointAtLength(track.getTotalLength() * Math.min(1, Math.max(0, v)));
    runner.setAttribute("transform", `translate(${at.x} ${at.y})`);
    runner.style.opacity = v > 0.005 ? "1" : "0";
  });

  return (
    <div ref={ref} className={className} style={{ "--p": 0 } as CSSProperties}>
      {children}
    </div>
  );
}
