import type { CSSProperties, ReactNode } from "react";
import type { Figure } from "./figures";

interface LineFigureProps {
  /** Unique on the page, letters only: gradients are addressed by it. */
  id: string;
  figure: Figure;
  /**
   * still  – drawn already
   * load   – draws itself when the page opens
   * view   – draws itself when it scrolls into view
   * scroll – follows the reader (wrap in <ScrollThread>)
   */
  mode?: "still" | "load" | "view" | "scroll";
  /** Seconds for a complete drawing, in timed modes. */
  duration?: number;
  delay?: number;
  className?: string;
  /** Shapes drawn beneath the line. */
  under?: ReactNode;
  /** Adds the travelling point. */
  runner?: boolean;
  style?: CSSProperties;
}

/** Position along the line to moment in time, so the hand speeds up and slows down. */
const moment = (pos: number) => Math.acos(1 - 2 * Math.min(1, Math.max(0, pos))) / Math.PI;
const n = (v: number) => String(Math.round(v * 1000) / 1000).replace(/^0\./, ".");

/*
 * Written as a string rather than as elements. A figure has dozens of pieces,
 * and this keeps the page and its navigation payload to a fraction of the size.
 */
function markup({ pieces, weight, point, d }: Figure, id: string, mode: string, runner?: boolean) {
  const timed = mode === "load" || mode === "view";
  const length = mode === "still" ? "" : ' pathLength="1"';
  const timing = (start: number, span: number) =>
    timed
      ? ` style="--a:${n(moment(start))};--b:${n(Math.max(0.004, moment(start + span) - moment(start)))}"`
      : mode === "scroll"
        ? ` style="--s:${n(start)};--l:${n(span)}"`
        : "";

  const defs = pieces
    .map(
      (p, i) =>
        `<linearGradient id="${id}${i}" gradientUnits="userSpaceOnUse" x1="${p.x1}" y1="${p.y1}" x2="${
          p.x1 === p.x2 && p.y1 === p.y2 ? p.x2 + 1 : p.x2
        }" y2="${p.y2}"><stop stop-color="${p.from}"/><stop offset="1" stop-color="${p.to}"/></linearGradient>`,
    )
    .join("");
  const dot = point ? `<circle class="line-point" cx="${n(point.x)}" cy="${n(point.y)}" r="${n(point.r)}"/>` : "";
  const paths = pieces
    .map((p, i) => `<path d="${p.d}" stroke="url(#${id}${i})"${length}${timing(p.start, p.span)}/>`)
    .join("");
  // The rounded tip at either end of the line.
  const first = pieces[0];
  const last = pieces[pieces.length - 1];
  const tips =
    `<path class="line-end" d="M${first.x1} ${first.y1}h.1" stroke="${first.from}"${length}${timing(0, 0.01)}/>` +
    `<path class="line-end" d="M${last.x2} ${last.y2}h.1" stroke="${last.to}"${length}${timing(0.985, 0.01)}/>`;
  const travel = runner
    ? `<path class="line-track" d="${d}" stroke="none"/><circle class="line-runner" r="${n(weight * 1.25)}"/>`
    : "";
  return `<defs>${defs}</defs>${dot}${paths}${tips}${travel}`;
}

export function LineFigure({
  id,
  figure,
  mode = "still",
  duration = 1.8,
  delay = 0,
  className,
  under,
  runner,
  style,
}: LineFigureProps) {
  const timed = mode === "load" || mode === "view";
  return (
    <svg
      viewBox={figure.viewBox}
      className={className ? `line ${className}` : "line"}
      data-mode={mode}
      data-reveal={mode === "view" ? "line" : undefined}
      strokeWidth={figure.weight}
      aria-hidden="true"
      focusable="false"
      style={{ ...style, ...(timed ? { "--T": `${duration}s`, "--D": `${delay}s` } : null) } as CSSProperties}
    >
      {under}
      <g className="line-g" dangerouslySetInnerHTML={{ __html: markup(figure, id, mode, runner) }} />
    </svg>
  );
}
