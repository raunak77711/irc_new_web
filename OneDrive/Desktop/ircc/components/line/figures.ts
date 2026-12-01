import { MARK_OUTLINE, MARK_POINT, MARK_QUESTION } from "./mark-geometry";
import { buildLine, join, loop, run, transform, type Hue, type Line, type Pt } from "@/lib/line";

/**
 * Every drawing on the site. Each is a single unbroken line, built from runs
 * and loops, and each stands for something specific to the page it is on.
 */

export interface Figure extends Line {
  viewBox: string;
  weight: number;
  point?: { x: number; y: number; r: number };
}

const figure = (
  points: Pt[],
  hues: Hue[],
  rest: Omit<Figure, keyof Line>,
): Figure => ({ ...buildLine(points, hues), ...rest });

/* Home: the question ------------------------------------------------------ */

const question = (scale: number, dx: number, dy: number, tail: Pt[]) => [
  ...transform(MARK_QUESTION, scale, dx, dy),
  ...tail,
];

const QUESTION_HUES: Hue[] = [
  "red", "rose", "plum", "slate", "blue", "cyan", "teal", "jade", "leaf", "lime", "straw", "yellow",
];
/** The wide line runs on past the left edge, so it also reaches it on very wide screens. */
const QUESTION_HUES_WIDE: Hue[] = [...QUESTION_HUES, "amber", "orange", "coral"];

/** Splits one line across two neighbouring sections without breaking it. */
const split = (line: Line, at: number): [Line, Line] => [
  { ...line, pieces: line.pieces.filter((p) => Math.min(p.y1, p.y2) < at + 30) },
  { ...line, pieces: line.pieces.filter((p) => Math.max(p.y1, p.y2) > at - 30) },
];

/** Re-bases the timing of a partial line so it draws from its own beginning. */
const rebase = (line: Line): Line => {
  const first = line.pieces[0].start;
  const total = line.pieces.reduce((n, p) => n + p.span, 0);
  return {
    d: line.d,
    pieces: line.pieces.map((p) => ({ ...p, start: (p.start - first) / total, span: p.span / total })),
  };
};

const S = 0.78;
const DX = 1366 - 958 * S;
const DY = 218 - 258 * S;
const wide = buildLine(
  question(S, DX, DY, [
    [1176, 830], [1152, 892], [1106, 946], [1040, 990], [960, 1026], [860, 1056], [740, 1072],
    [610, 1066], [480, 1048], [350, 1036], [230, 1044], [110, 1076], [0, 1118], [-110, 1160],
    [-230, 1186], [-370, 1190], [-520, 1172], [-680, 1150], [-840, 1144], [-1000, 1152],
  ]),
  QUESTION_HUES_WIDE,
);
const [wideTop, wideTail] = split(wide, 1000).map(rebase);

export const heroWide: Figure = {
  ...wideTop,
  viewBox: "0 0 1440 1000",
  weight: 27,
  point: { x: MARK_POINT.x * S + DX, y: MARK_POINT.y * S + DY, r: MARK_POINT.r * S },
};
export const introWide: Figure = { ...wideTail, viewBox: "0 1000 1440 180", weight: 27 };

const s = 0.39;
const dx = 370 - 958 * s;
const dy = 34 - 258 * s;
const narrow = buildLine(
  question(s, dx, dy, [
    [276, 334], [266, 366], [244, 394], [210, 416], [168, 430], [120, 434], [72, 440], [28, 456], [-24, 484],
  ]),
  QUESTION_HUES,
);
const [narrowTop, narrowTail] = split(narrow, 420).map(rebase);

export const heroNarrow: Figure = {
  ...narrowTop,
  viewBox: "0 0 390 420",
  weight: 14,
  point: { x: MARK_POINT.x * s + dx, y: MARK_POINT.y * s + dy, r: MARK_POINT.r * s },
};
export const introNarrow: Figure = { ...narrowTail, viewBox: "0 420 390 80", weight: 14 };

/** Where the pale shapes of the mark sit beneath each version. */
export const heroTints = {
  wide: { scale: S, dx: DX, dy: DY },
  narrow: { scale: s, dx, dy },
};

/* The two wings ----------------------------------------------------------- */

/** Research and Innovation: the same question, turned over until it gives. */
export const nested = figure(
  join([
    run([-30, 408], [344, 408]),
    loop([344, 408], 178),
    run([344, 408], [358, 408]),
    loop([358, 408], 122),
    run([358, 408], [372, 408]),
    loop([372, 408], 66),
    run([372, 408], [750, 408]),
  ]),
  ["jade", "teal", "cyan", "blue", "blue", "slate", "plum"],
  { viewBox: "0 0 720 460", weight: 18 },
);

/** Research Engagement: loops that meet, each reaching the next. */
export const chain = figure(
  join([
    run([-30, 408], [196, 408]),
    loop([196, 408], 122),
    run([196, 408], [346, 408]),
    loop([346, 408], 122),
    run([346, 408], [496, 408]),
    loop([496, 408], 122),
    run([496, 408], [750, 408]),
  ]),
  ["plum", "rose", "red", "coral", "orange", "amber", "yellow"],
  { viewBox: "0 0 720 460", weight: 18 },
);

/** The same two figures on lines long enough to leave the page on both sides. */
export const nestedWide = figure(
  join([
    run([-900, 408], [344, 408]),
    loop([344, 408], 178),
    run([344, 408], [358, 408]),
    loop([358, 408], 122),
    run([358, 408], [372, 408]),
    loop([372, 408], 66),
    run([372, 408], [2300, 408]),
  ]),
  ["leaf", "jade", "teal", "cyan", "blue", "blue", "slate", "plum", "plum", "rose"],
  { viewBox: "0 0 1440 460", weight: 18 },
);

export const chainWide = figure(
  join([
    run([-900, 408], [884, 408]),
    loop([884, 408], 132),
    run([884, 408], [1046, 408]),
    loop([1046, 408], 132),
    run([1046, 408], [1208, 408]),
    loop([1208, 408], 132),
    run([1208, 408], [2300, 408]),
  ]),
  ["slate", "plum", "plum", "rose", "red", "coral", "orange", "amber", "yellow", "straw"],
  { viewBox: "0 0 1440 460", weight: 18 },
);

/* About ------------------------------------------------------------------- */

/** The outline of the mark, close enough that only its curve is left. */
export const outline = figure(
  transform(MARK_OUTLINE, 1.06, 250, 56),
  ["red", "coral", "orange", "amber", "yellow", "straw", "lime", "leaf"],
  { viewBox: "0 0 1440 900", weight: 27 },
);

/** Three years: each turn wider than the one before. */
export const years = figure(
  join([
    run([-30, 396], [250, 396]),
    loop([250, 396], 58),
    run([250, 396], [560, 396]),
    loop([560, 396], 104),
    run([560, 396], [960, 396]),
    loop([960, 396], 170),
    run([960, 396], [1300, 396]),
  ]),
  ["teal", "jade", "leaf", "lime", "straw", "yellow", "amber", "orange", "red"],
  { viewBox: "0 0 1440 440", weight: 18, point: { x: 1352, y: 396, r: 24 } },
);

/* Research: a paragraph, drawn in one stroke ------------------------------- */

const paragraph = (): Pt[] => {
  const right = [560, 560, 528, 560, 545, 560];
  const left = 40;
  const gap = 74;
  const parts: Pt[][] = [];
  for (let i = 0; i < 6; i++) {
    const y = 60 + i * gap;
    const forward = i % 2 === 0;
    const end = i === 5 ? 250 : forward ? right[i] : left;
    const start = forward ? left : right[i - 1];
    parts.push(run([start, y], [end, y], 8));
    if (i < 5) {
      const rad = gap / 2;
      parts.push(
        Array.from({ length: 17 }, (_, k) => {
          const a = -Math.PI / 2 + (Math.PI * k) / 16;
          return [end + (forward ? 1 : -1) * Math.cos(a) * rad, y + rad + Math.sin(a) * rad] as Pt;
        }),
      );
    }
  }
  return join(parts, 10, 6);
};

export const lines = figure(
  paragraph(),
  ["blue", "cyan", "teal", "jade", "leaf", "lime", "straw", "yellow", "amber", "orange", "red"],
  { viewBox: "-20 0 660 500", weight: 18, point: { x: 190, y: 430, r: 24 } },
);

/* Events: a timeline whose loops fall where they fall ---------------------- */

export const calendar = figure(
  join([
    run([-30, 150], [190, 150]),
    loop([190, 150], 44),
    run([190, 150], [420, 150]),
    loop([420, 150], 66),
    run([420, 150], [530, 150]),
    loop([530, 150], 34),
    run([530, 150], [880, 150]),
    loop([880, 150], 56),
    run([880, 150], [1180, 150]),
    loop([1180, 150], 40),
    run([1180, 150], [1470, 150]),
  ]),
  ["plum", "rose", "red", "coral", "orange", "amber", "yellow", "straw", "lime", "leaf"],
  { viewBox: "0 0 1440 190", weight: 14 },
);

/* Magazine: an open spread ------------------------------------------------- */

/** One edge of a page, bellying the way paper does. */
const edge = (x0: number, x1: number, y0: number, y1: number, belly: number): Pt[] =>
  Array.from({ length: 41 }, (_, i) => {
    const k = i / 40;
    const e = k * k * (3 - 2 * k);
    return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * e - Math.sin(k * Math.PI) * belly] as Pt;
  });

export const spread = figure(
  join(
    [
      edge(306, 40, 467, 436, 22),
      run([40, 436], [40, 76]),
      edge(40, 330, 76, 110, 22),
      run([330, 110], [330, 470]),
      edge(330, 620, 470, 436, 22),
      run([620, 436], [620, 76]),
      edge(620, 352, 76, 106, 22),
    ],
    10,
    4,
  ),
  ["leaf", "lime", "straw", "yellow", "amber", "orange", "coral", "red"],
  { viewBox: "0 0 660 520", weight: 16 },
);

/* Community: one line, several people --------------------------------------- */

/** A closed ring of `n` overlapping loops, starting at the top. */
const rosette = (n: number, cx: number, cy: number, ring: number, petal: number): Pt[] => {
  const steps = n * 64;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = (i / steps) * Math.PI * 2 + Math.PI / n;
    const a = t - Math.PI / 2;
    const b = t * (1 - n) - Math.PI / 2;
    return [cx + Math.cos(a) * ring + Math.cos(b) * petal, cy + Math.sin(a) * ring + Math.sin(b) * petal] as Pt;
  });
};

/** Four kinds of member. */
export const fourfold = figure(
  rosette(4, 320, 320, 172, 112),
  ["blue", "cyan", "teal", "jade", "leaf", "straw", "yellow", "orange", "red", "plum", "blue"],
  { viewBox: "0 0 640 640", weight: 18 },
);

/** Up to five seats on a Wing Board. */
export const fivefold = (hues: Hue[]) =>
  figure(rosette(5, 320, 320, 188, 100), hues, { viewBox: "0 0 640 640", weight: 12 });

/** Where the five seats fall on the figure above. */
export const seats: Pt[] = Array.from({ length: 5 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
  return [320 + Math.cos(a) * 196, 320 + Math.sin(a) * 196];
});

/* Join: the line finds the question it set out from -------------------------- */

const arrival = (): Pt[] => {
  const cx = 1050;
  const cy = 250;
  const turns = 1.62;
  const n = 120;
  const spiral = Array.from({ length: n + 1 }, (_, i) => {
    const k = i / n;
    const a = Math.PI / 2 - k * Math.PI * 2 * turns;
    const rad = 190 - 112 * k;
    return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad] as Pt;
  });
  return join([run([-30, 440], [1050, 440]), spiral], 16, 8);
};

export const company = figure(
  arrival(),
  ["leaf", "lime", "straw", "yellow", "amber", "orange", "coral", "red"],
  { viewBox: "0 0 1440 500", weight: 20, point: { x: 1050, y: 250, r: 32 } },
);

/* Opportunities: an open loop ------------------------------------------------ */

export const opening = figure(
  Array.from({ length: 81 }, (_, i) => {
    const a = -0.42 - (i / 80) * (Math.PI * 2 - 0.98);
    return [300 + Math.cos(a) * 220, 300 + Math.sin(a) * 220] as Pt;
  }),
  ["red", "coral", "orange", "amber", "yellow", "straw", "lime", "leaf", "jade"],
  { viewBox: "0 0 620 600", weight: 18, point: { x: 520, y: 303, r: 27 } },
);

/* Contact: a place ----------------------------------------------------------- */

const pin = (): Pt[] => {
  const cx = 420;
  const cy = 250;
  const rad = 150;
  const a0 = Math.PI * 0.82;
  const a1 = Math.PI * 2.18;
  const arc = Array.from({ length: 61 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / 60;
    return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad] as Pt;
  });
  return join(
    [run([-1400, 590], [300, 590]), [[300, 590], [370, 586], [412, 560]], [[412, 560], [352, 450], [cx + Math.cos(a0) * rad, cy + Math.sin(a0) * rad]], arc, [[cx + Math.cos(a1) * rad, cy + Math.sin(a1) * rad], [488, 450], [428, 560]], [[428, 560], [470, 586], [540, 590]], run([540, 590], [900, 590])],
    22,
    6,
  );
};

export const place = figure(
  pin(),
  ["teal", "cyan", "blue", "slate", "plum", "rose", "red", "coral", "orange", "amber"],
  { viewBox: "0 60 840 560", weight: 18, point: { x: 420, y: 250, r: 34 } },
);

/* Not found: a line that stops ------------------------------------------------ */

export const broken = figure(
  join([run([-30, 300], [330, 300]), loop([330, 300], 120), run([330, 300], [760, 300])]),
  ["teal", "cyan", "blue", "slate", "plum", "rose", "red"],
  { viewBox: "0 0 1440 360", weight: 18, point: { x: 840, y: 300, r: 25 } },
);
