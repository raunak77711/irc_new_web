"use client";

import { useEffect, useRef, type ReactNode } from "react";

const DURATION = 1600;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Sends the point once along the line inside it on hover or keyboard focus. */
export function HoverRunner({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const go = () => {
    const track = ref.current?.querySelector<SVGPathElement>(".line-track");
    const runner = ref.current?.querySelector<SVGCircleElement>(".line-runner");
    if (!track || !runner || frame.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const total = track.getTotalLength();
    const began = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / DURATION);
      const at = track.getPointAtLength(total * ease(t));
      runner.setAttribute("transform", `translate(${at.x} ${at.y})`);
      runner.style.opacity = t < 1 ? "1" : "0";
      frame.current = t < 1 ? requestAnimationFrame(tick) : 0;
    };
    frame.current = requestAnimationFrame(tick);
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerEnter={(e) => e.pointerType === "mouse" && go()}
      onFocusCapture={go}
    >
      {children}
    </div>
  );
}
