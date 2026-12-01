"use client";

import { useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

/*
 * The structure in Article 3, redrawn. Lines grow downward from the Supervisor,
 * and each name appears as the line reaches it. Below 64rem the same structure
 * is set as an indented tree that reads naturally on a phone.
 */

type Tone = "trunk" | "research" | "engagement";

interface Node {
  x: number;
  y: number;
  name: string;
  note?: string;
  large?: boolean;
  tone: Tone;
  step: number;
}

const W = 1200;
const H = 1010;

const nodes: Node[] = [
  { x: 600, y: 40, name: "R&D Supervisor", note: "Core member of the Research and Development Department", tone: "trunk", step: 0 },
  { x: 600, y: 210, name: "Islington Research Community", large: true, tone: "trunk", step: 1 },
  { x: 270, y: 420, name: "Research and Innovation Wing", large: true, tone: "research", step: 2 },
  { x: 890, y: 420, name: "Research Engagement Wing", large: true, tone: "engagement", step: 2 },
  { x: 270, y: 590, name: "Wing Board", note: "Chairperson, Vice-Chairperson, Wing Secretary, and members", tone: "research", step: 3 },
  { x: 890, y: 590, name: "Wing Board", note: "Chairperson, Vice-Chairperson, Wing Secretary, and members", tone: "engagement", step: 3 },
  { x: 270, y: 800, name: "Members", tone: "research", step: 4 },
  { x: 740, y: 800, name: "Research Events Unit", note: "Led by a unit leader", tone: "engagement", step: 4 },
  { x: 1040, y: 800, name: "Research Promotion and Outreach Unit", note: "Led by a unit leader", tone: "engagement", step: 4 },
  { x: 740, y: 970, name: "Members", tone: "engagement", step: 5 },
  { x: 1040, y: 970, name: "Members", tone: "engagement", step: 5 },
];

const v = (x: number, y1: number, y2: number) => `M${x} ${y1}V${y2}`;
const branch = (x1: number, y1: number, x2: number, y2: number) => {
  const mid = (y1 + y2) / 2;
  return `M${x1} ${y1}C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
};

const paths: { d: string; tone: Tone; step: number }[] = [
  { d: v(600, 138, 190), tone: "trunk", step: 1 },
  { d: branch(600, 258, 270, 400), tone: "research", step: 2 },
  { d: branch(600, 258, 890, 400), tone: "engagement", step: 2 },
  { d: v(270, 468, 570), tone: "research", step: 3 },
  { d: v(890, 468, 570), tone: "engagement", step: 3 },
  { d: v(270, 690, 782), tone: "research", step: 4 },
  { d: branch(890, 690, 740, 782), tone: "engagement", step: 4 },
  { d: branch(890, 690, 1040, 782), tone: "engagement", step: 4 },
  { d: v(740, 880, 952), tone: "engagement", step: 5 },
  { d: v(1040, 905, 952), tone: "engagement", step: 5 },
];

const colour: Record<Tone, string> = {
  trunk: "var(--color-navy)",
  research: "#0e95af",
  engagement: "#ef5a4c",
};

const EASE = [0.22, 1, 0.36, 1] as const;
const at = (step: number) => step * 0.26;

export function OrgDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  const still = useReducedMotion();
  const on = seen || still;

  return (
    <>
      <div ref={ref} className="org" role="img" aria-label="Organizational structure. The R&D Supervisor oversees the Islington Research Community, which has two wings. The Research and Innovation Wing has a Wing Board and members. The Research Engagement Wing has a Wing Board and two units, the Research Events Unit and the Research Promotion and Outreach Unit, each with a leader and members.">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
          {paths.map((p) => (
            <m.path
              key={p.d}
              d={p.d}
              fill="none"
              stroke={colour[p.tone]}
              strokeWidth={5}
              strokeLinecap="round"
              initial={{ pathLength: 1 }}
              animate={{ pathLength: on ? 1 : 0.001, opacity: on ? 1 : 0 }}
              transition={{
                pathLength: { duration: on ? 0.6 : 0, ease: EASE, delay: on ? at(p.step) - 0.16 : 0 },
                opacity: { duration: 0.01, delay: on ? at(p.step) - 0.16 : 0 },
              }}
            />
          ))}
        </svg>
        {nodes.map((n, i) => (
          <m.div
            key={i}
            className={`org__node ${n.large ? "org__node--large" : ""}`}
            style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%`, x: "-50%" }}
            initial={{ opacity: 1 }}
            animate={{ opacity: on ? 1 : 0 }}
            transition={{ duration: on ? 0.5 : 0, ease: EASE, delay: on ? at(n.step) + 0.1 : 0 }}
          >
            <span className={n.large ? "heading" : "org__name"}>{n.name}</span>
            {n.note && <span className="small quiet">{n.note}</span>}
          </m.div>
        ))}
      </div>

      <ul className="org-tree">
        <li data-tone="trunk">
          <p className="org__name">R&amp;D Supervisor</p>
          <p className="small quiet">Core member of the Research and Development Department</p>
          <ul>
            <li data-tone="trunk">
              <p className="heading">Islington Research Community</p>
              <ul>
                <li data-tone="research">
                  <p className="heading">Research and Innovation Wing</p>
                  <ul>
                    <li data-tone="research">
                      <p className="org__name">Wing Board</p>
                      <p className="small quiet">Chairperson, Vice-Chairperson, Wing Secretary, and members</p>
                    </li>
                    <li data-tone="research">
                      <p className="org__name">Members</p>
                    </li>
                  </ul>
                </li>
                <li data-tone="engagement">
                  <p className="heading">Research Engagement Wing</p>
                  <ul>
                    <li data-tone="engagement">
                      <p className="org__name">Wing Board</p>
                      <p className="small quiet">Chairperson, Vice-Chairperson, Wing Secretary, and members</p>
                    </li>
                    <li data-tone="engagement">
                      <p className="org__name">Research Events Unit</p>
                      <p className="small quiet">A leader and members</p>
                    </li>
                    <li data-tone="engagement">
                      <p className="org__name">Research Promotion and Outreach Unit</p>
                      <p className="small quiet">A leader and members</p>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </>
  );
}
