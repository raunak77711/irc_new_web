import { percentage, roundTo } from "./scores";

/**
 * Progress is expressed the same way everywhere in Evalora: a completed count,
 * an expected count, and a percentage derived from the two. Nothing rounds up
 * to 100% until the work is genuinely finished.
 */
export interface CompletionSummary {
  completed: number;
  expected: number;
  percent: number;
  isComplete: boolean;
}

export function summariseCompletion(
  completed: number,
  expected: number
): CompletionSummary {
  const safeExpected = Math.max(0, expected);
  const safeCompleted = Math.min(Math.max(0, completed), safeExpected);

  return {
    completed: safeCompleted,
    expected: safeExpected,
    percent: roundTo(percentage(safeCompleted, safeExpected), 1),
    isComplete: safeExpected > 0 && safeCompleted === safeExpected,
  };
}

/** "60 / 120" - the shape used in stat cards and progress rows. */
export function formatCompletion(summary: CompletionSummary): string {
  return `${summary.completed} / ${summary.expected}`;
}
