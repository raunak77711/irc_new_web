import { z } from "zod";

import type { Criterion } from "@/types";

/**
 * Evaluation form validation.
 *
 * Scores are held as strings because that is what a numeric `<input>` actually
 * produces - an empty field is "" rather than 0, and a half-typed "1" must not
 * momentarily read as a valid score of 1 for a criterion whose minimum entry
 * the judge is still typing. Parsing happens here, once.
 *
 * This is the *first* of three guards. Phase 4 adds the same rules server-side
 * before any write, and Phase 2 adds CHECK constraints and a UNIQUE index on
 * (evaluation_id, criterion_id) in PostgreSQL. Client validation is for
 * feedback, never for enforcement.
 */

export const MAX_COMMENT_LENGTH = 1000;

export interface EvaluationFormValues {
  scores: {
    criterionId: string;
    score: string;
    comment: string;
  }[];
}

/** "" and whitespace mean "not scored yet", not zero. */
export function parseScore(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : Number.NaN;
}

export function buildEvaluationSchema(
  criteria: Criterion[],
  { requireAllScores }: { requireAllScores: boolean }
) {
  const byId = new Map(criteria.map((criterion) => [criterion.id, criterion]));

  return z
    .object({
      scores: z.array(
        z.object({
          criterionId: z.string().min(1),
          score: z.string(),
          comment: z
            .string()
            .max(
              MAX_COMMENT_LENGTH,
              `Keep comments under ${MAX_COMMENT_LENGTH} characters`
            ),
        })
      ),
    })
    .superRefine((values, ctx) => {
      const seen = new Set<string>();

      values.scores.forEach((entry, index) => {
        const criterion = byId.get(entry.criterionId);

        // The form was built from the rubric, so an unknown or repeated
        // criterion means tampering rather than a typo.
        if (!criterion) {
          ctx.addIssue({
            code: "custom",
            path: ["scores", index, "criterionId"],
            message: "This criterion is not part of the rubric",
          });
          return;
        }

        if (seen.has(entry.criterionId)) {
          ctx.addIssue({
            code: "custom",
            path: ["scores", index, "criterionId"],
            message: "Each criterion may only be scored once",
          });
          return;
        }
        seen.add(entry.criterionId);

        const value = parseScore(entry.score);

        if (value === null) {
          if (requireAllScores) {
            ctx.addIssue({
              code: "custom",
              path: ["scores", index, "score"],
              message: "Enter a score before submitting",
            });
          }
          return;
        }

        if (Number.isNaN(value)) {
          ctx.addIssue({
            code: "custom",
            path: ["scores", index, "score"],
            message: "Enter a number",
          });
          return;
        }

        if (value < 0) {
          ctx.addIssue({
            code: "custom",
            path: ["scores", index, "score"],
            message: "Score cannot be negative",
          });
          return;
        }

        if (value > criterion.maxScore) {
          ctx.addIssue({
            code: "custom",
            path: ["scores", index, "score"],
            message: `Maximum for this criterion is ${criterion.maxScore}`,
          });
        }
      });

      if (requireAllScores) {
        for (const criterion of criteria) {
          if (!seen.has(criterion.id)) {
            ctx.addIssue({
              code: "custom",
              path: ["scores"],
              message: `Missing a score for ${criterion.name}`,
            });
          }
        }
      }
    });
}

export type EvaluationSchema = ReturnType<typeof buildEvaluationSchema>;
