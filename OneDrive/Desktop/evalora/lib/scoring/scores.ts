import type { Criterion } from "@/types";

/**
 * Pure scoring maths. No database access, no React - so the same functions run
 * in the judge's browser to preview a total and on the server to compute the
 * authoritative one at submission time.
 */

export interface CriterionScoreInput {
  criterionId: string;
  /** Null while the judge has not entered a value yet. */
  score: number | null;
}

/** The denominator for a rubric: the sum of every criterion maximum. */
export function rubricMaxScore(criteria: Pick<Criterion, "maxScore">[]): number {
  return criteria.reduce((sum, criterion) => sum + criterion.maxScore, 0);
}

/**
 * Sums the scores a judge has entered. Unscored criteria contribute zero so
 * the running total shown during a draft stays honest rather than optimistic.
 * Scores for criteria that are not part of the rubric are ignored - a client
 * must never be able to inflate a total by posting an extra criterion.
 */
export function calculateTotal(
  scores: CriterionScoreInput[],
  criteria: Pick<Criterion, "id">[]
): number {
  const allowed = new Set(criteria.map((criterion) => criterion.id));
  return scores.reduce(
    (sum, entry) =>
      allowed.has(entry.criterionId) ? sum + (entry.score ?? 0) : sum,
    0
  );
}

/** Clamps to 0-100 so a malformed input can never render an absurd bar width. */
export function percentage(value: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.max(0, (value / total) * 100));
}

export function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export interface ScoreDistribution {
  count: number;
  average: number | null;
  min: number | null;
  max: number | null;
}

/** Average / minimum / maximum across the submitted totals for one paper. */
export function describeScores(totals: number[]): ScoreDistribution {
  if (totals.length === 0) {
    return { count: 0, average: null, min: null, max: null };
  }

  const sum = totals.reduce((acc, total) => acc + total, 0);
  return {
    count: totals.length,
    average: roundTo(sum / totals.length),
    min: Math.min(...totals),
    max: Math.max(...totals),
  };
}

/**
 * A criterion score is valid when it is a whole-or-decimal number within
 * 0..maxScore. Mirrored by a Zod schema on the form and a CHECK constraint in
 * the database - this helper is the shared definition, never the only guard.
 */
export function isScoreWithinRange(score: number, maxScore: number): boolean {
  return Number.isFinite(score) && score >= 0 && score <= maxScore;
}
