/**
 * Ranking is always derived, never stored. A stored rank would go stale the
 * moment a judge edits a submitted evaluation, so the rank column exists only
 * in the rendered table.
 */

export interface PaperScoreSummary {
  paperId: string;
  submittedCount: number;
  expectedCount: number;
  averageTotal: number | null;
  minTotal: number | null;
  maxTotal: number | null;
  /** Mean score per criterion id. Used only for tie-breaking. */
  criterionAverages: Record<string, number>;
}

export interface RankedPaper extends PaperScoreSummary {
  rank: number;
  /**
   * True until every expected evaluation has been submitted. Provisional ranks
   * must always be labelled as such in the UI so nobody quotes a half-scored
   * leaderboard as the outcome.
   */
  provisional: boolean;
}

/**
 * Tie-breaking is ordered and configurable. The conference default is overall
 * score, then Originality, Methodology, Technical Quality, Impact, and finally
 * Presentation - expressed here as criterion ids so an admin can reorder them
 * later without a code change.
 */
export interface TieBreakConfig {
  criterionOrder: string[];
}

function compareSummaries(
  a: PaperScoreSummary,
  b: PaperScoreSummary,
  config: TieBreakConfig
): number {
  // Papers with no submitted evaluations sort last rather than tying at zero.
  const aTotal = a.averageTotal;
  const bTotal = b.averageTotal;
  if (aTotal === null && bTotal === null) return 0;
  if (aTotal === null) return 1;
  if (bTotal === null) return -1;
  if (aTotal !== bTotal) return bTotal - aTotal;

  for (const criterionId of config.criterionOrder) {
    const aScore = a.criterionAverages[criterionId] ?? 0;
    const bScore = b.criterionAverages[criterionId] ?? 0;
    if (aScore !== bScore) return bScore - aScore;
  }

  return 0;
}

/**
 * Standard competition ranking: papers that remain tied after every
 * tie-breaker share a rank and the next rank skips accordingly (1, 2, 2, 4).
 */
export function rankPapers(
  summaries: PaperScoreSummary[],
  config: TieBreakConfig = { criterionOrder: [] }
): RankedPaper[] {
  const sorted = [...summaries].sort((a, b) => compareSummaries(a, b, config));

  let lastRank = 0;
  let previous: PaperScoreSummary | undefined;

  return sorted.map((summary, index) => {
    if (!previous || compareSummaries(previous, summary, config) !== 0) {
      lastRank = index + 1;
    }
    previous = summary;

    return {
      ...summary,
      rank: lastRank,
      provisional:
        summary.expectedCount === 0 ||
        summary.submittedCount < summary.expectedCount,
    };
  });
}
