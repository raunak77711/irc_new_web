/**
 * The line.
 *
 * IRC's mark is one continuous line that changes colour as it travels. Every
 * graphic on the site is drawn the same way: a list of points becomes a smooth
 * curve, which is cut into short pieces, each carrying its own share of the
 * brand's colour sequence. This runs at build time, so the browser receives
 * plain SVG and no drawing code.
 */

export type Pt = [number, number];
export type RGB = [number, number, number];

/** Colours sampled along the line in the official artwork, in order. */
export const SPECTRUM = {
  red: [239, 68, 82],
  rose: [174, 94, 106],
  plum: [122, 102, 131],
  slate: [78, 108, 152],
  blue: [8, 120, 185],
  cyan: [14, 149, 175],
  teal: [18, 178, 165],
  jade: [55, 188, 130],
  leaf: [122, 193, 66],
  lime: [168, 194, 46],
  straw: [220, 197, 22],
  yellow: [252, 198, 12],
  amber: [251, 169, 26],
  orange: [246, 128, 50],
  coral: [243, 94, 70],
} as const satisfies Record<string, RGB>;

export type Hue = keyof typeof SPECTRUM;

/* Curves ------------------------------------------------------------------ */

/** Dense, evenly spaced points along a curve through `pts`. */
export function sample(pts: Pt[], spacing = 4): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? pts[i + 1];
    const steps = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / spacing));
    // Centripetal Catmull–Rom keeps the curve free of cusps and overshoot.
    const knot = (a: Pt, b: Pt) => Math.sqrt(Math.max(1e-6, Math.hypot(b[0] - a[0], b[1] - a[1])));
    const t0 = 0;
    const t1 = t0 + knot(p0, p1);
    const t2 = t1 + knot(p1, p2);
    const t3 = t2 + knot(p2, p3);
    for (let s = i === 0 ? 0 : 1; s <= steps; s++) {
      const t = t1 + ((t2 - t1) * s) / steps;
      const mix = (a: Pt, b: Pt, ta: number, tb: number): Pt => {
        const k = tb - ta < 1e-9 ? 0 : (t - ta) / (tb - ta);
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      };
      const a1 = mix(p0, p1, t0, t1);
      const a2 = mix(p1, p2, t1, t2);
      const a3 = mix(p2, p3, t2, t3);
      const b1 = mix(a1, a2, t0, t2);
      const b2 = mix(a2, a3, t1, t3);
      out.push(mix(b1, b2, t1, t2));
    }
  }
  return out;
}

/** Redistributes points so they sit at equal distances along the path. */
export function resample(pts: Pt[], count: number): Pt[] {
  const d = [0];
  for (let i = 1; i < pts.length; i++) {
    d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const total = d[d.length - 1];
  const out: Pt[] = [];
  let j = 0;
  for (let i = 0; i <= count; i++) {
    const target = (total * i) / count;
    while (j < d.length - 2 && d[j + 1] < target) j++;
    const span = d[j + 1] - d[j] || 1;
    const k = Math.min(1, Math.max(0, (target - d[j]) / span));
    out.push([
      pts[j][0] + (pts[j + 1][0] - pts[j][0]) * k,
      pts[j][1] + (pts[j + 1][1] - pts[j][1]) * k,
    ]);
  }
  return out;
}

/** Relaxes corners, so loops leave and rejoin a straight run without a kink. */
export function relax(pts: Pt[], passes = 12): Pt[] {
  let cur = pts;
  for (let p = 0; p < passes; p++) {
    cur = cur.map((pt, i) => {
      if (i === 0 || i === cur.length - 1) return pt;
      const a = cur[i - 1];
      const b = cur[i + 1];
      return [(a[0] + pt[0] * 2 + b[0]) / 4, (a[1] + pt[1] * 2 + b[1]) / 4];
    });
  }
  return cur;
}

export const length = (pts: Pt[]) =>
  pts.reduce((n, p, i) => (i ? n + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);

export const transform = (pts: Pt[], s: number, dx: number, dy: number): Pt[] =>
  pts.map(([x, y]) => [x * s + dx, y * s + dy]);

/* Colour ------------------------------------------------------------------ */

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function colourAt(hues: Hue[], t: number): string {
  const x = Math.min(1, Math.max(0, t)) * (hues.length - 1);
  const i = Math.min(hues.length - 2, Math.floor(x));
  const a = SPECTRUM[hues[i]];
  const b = SPECTRUM[hues[i + 1] ?? hues[i]];
  const k = x - i;
  const hex = (v: number) => Math.round(v).toString(16).padStart(2, "0");
  return `#${[0, 1, 2].map((c) => hex(lerp(a[c], b[c], k))).join("")}`;
}

/* Pieces ------------------------------------------------------------------ */

export interface Piece {
  d: string;
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Where this piece starts, and how much it covers, as a share of the whole line. */
  start: number;
  span: number;
}

const r = (n: number) => Math.round(n * 10) / 10;
const share = (n: number) => Math.round(n * 1e4) / 1e4;

export interface Line {
  pieces: Piece[];
  /** The whole path, used as a motion path for the travelling point. */
  d: string;
}

const PIECE_TURN = 1.15; // a new gradient at least every 66 degrees
const TOLERANCE = 0.3; // how far a fitted curve may stray, in viewBox units

/**
 * Cuts a curve into as few pieces as it can: long ones where the line runs
 * straight, short ones where it turns and a straight gradient would show.
 */
export function buildLine(points: Pt[], hues: Hue[]): Line {
  const raw = sample(points);
  const total = length(raw);
  const n = Math.max(40, Math.round(total / 3));
  const pts = resample(raw, n);
  const unit = total / n;
  const maxPiece = (total / (hues.length - 1)) * 0.9;
  const overlap = Math.min(2.5, Math.max(0.8, total / 1500));

  const tangent = (i: number): Pt => {
    const a = pts[Math.max(0, i - 2)];
    const b = pts[Math.min(n, i + 2)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  };
  const turn = (a: Pt, b: Pt) => Math.abs(Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]));

  /** Control points of the curve from node a to node b. */
  const handles = (a: number, b: number): [Pt, Pt] => {
    const h = ((b - a) * unit) / 3;
    const ta = tangent(a);
    const tb = tangent(b);
    return [
      [pts[a][0] + ta[0] * h, pts[a][1] + ta[1] * h],
      [pts[b][0] - tb[0] * h, pts[b][1] - tb[1] * h],
    ];
  };
  /** Whether that curve stays on the line it stands for. */
  const fits = (a: number, b: number) => {
    const [c1, c2] = handles(a, b);
    for (let k = 1; k < 12; k++) {
      const t = k / 12;
      const u = 1 - t;
      const x = u ** 3 * pts[a][0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * pts[b][0];
      const y = u ** 3 * pts[a][1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * pts[b][1];
      const near = Math.round(a + (b - a) * t);
      let best = Infinity;
      for (let m = Math.max(a, near - 6); m <= Math.min(b, near + 6); m++) {
        const [tx, ty] = tangent(m);
        best = Math.min(best, Math.abs((x - pts[m][0]) * ty - (y - pts[m][1]) * tx));
      }
      if (best > TOLERANCE) return false;
    }
    return true;
  };

  // Nodes, and the ones among them where a new piece begins.
  const nodes: { i: number; cut: boolean }[] = [{ i: 0, cut: true }];
  let last = 0;
  let pieceTurn = 0;
  let pieceLength = 0;
  for (let i = 1; i <= n; i++) {
    pieceTurn += turn(tangent(i - 1), tangent(i));
    pieceLength += unit;
    const cut = pieceTurn >= PIECE_TURN || pieceLength >= maxPiece || i === n;
    if (cut || (i - last > 2 && i + 1 <= n && !fits(last, i + 1))) {
      nodes.push({ i, cut });
      last = i;
      if (cut) {
        pieceTurn = 0;
        pieceLength = 0;
      }
    }
  }

  const at = (i: number) => `${r(pts[i][0])} ${r(pts[i][1])}`;
  const curve = (a: number, b: number) => {
    const [c1, c2] = handles(a, b);
    return `C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${at(b)}`;
  };

  const pieces: Piece[] = [];
  let whole = `M${at(0)}`;
  let d = whole;
  let from = 0;
  for (let k = 1; k < nodes.length; k++) {
    const { i, cut } = nodes[k];
    const c = curve(nodes[k - 1].i, i);
    whole += c;
    d += c;
    if (!cut) continue;
    // Pieces meet squarely. A hair of overlap along the tangent hides the seam.
    const [tx, ty] = tangent(i);
    pieces.push({
      d: i < n ? `${d}l${r(tx * overlap)} ${r(ty * overlap)}` : d,
      from: colourAt(hues, from / n),
      to: colourAt(hues, i / n),
      x1: r(pts[from][0]),
      y1: r(pts[from][1]),
      x2: r(pts[i][0]),
      y2: r(pts[i][1]),
      start: share(from / n),
      span: share((i - from) / n),
    });
    from = i;
    d = `M${at(i)}`;
  }
  return { pieces, d: whole };
}

/* Loops ------------------------------------------------------------------- */

/** A full turn that leaves a left-to-right run at `at` and rejoins it there. */
export function loop(at: Pt, radius: number, turns = 1, side: "up" | "down" = "up"): Pt[] {
  const sign = side === "up" ? -1 : 1;
  const n = Math.round(48 * turns);
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * Math.PI * 2 * turns;
    return [at[0] + Math.sin(a) * radius, at[1] + sign * radius * (1 - Math.cos(a))] as Pt;
  });
}

/** Dense straight run, so relaxing has something to work with. */
export function run(a: Pt, b: Pt, spacing = 10): Pt[] {
  const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / spacing));
  return Array.from({ length: n + 1 }, (_, i) => [
    a[0] + ((b[0] - a[0]) * i) / n,
    a[1] + ((b[1] - a[1]) * i) / n,
  ]);
}

/** Joins runs and loops end to end and softens the joins. */
export function join(parts: Pt[][], passes = 14, spacing = 8): Pt[] {
  const flat = parts.flat().filter((p, i, all) => {
    const prev = all[i - 1];
    return !prev || Math.hypot(p[0] - prev[0], p[1] - prev[1]) > 0.01;
  });
  const even = resample(flat, Math.round(length(flat) / spacing));
  return resample(relax(even, passes), Math.round(even.length / 4));
}
