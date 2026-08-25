"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlertIcon, SaveIcon, SendIcon } from "lucide-react";
import { toast } from "sonner";

import { ScoreSummary } from "@/components/evaluation/score-summary";
import { CriterionScoreInput } from "@/components/evaluation/criterion-score-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { calculateTotal, rubricMaxScore } from "@/lib/scoring";
import {
  buildEvaluationSchema,
  parseScore,
  type EvaluationFormValues,
} from "@/lib/validations/evaluation";
import type { AssignmentStatus, Criterion } from "@/types";

/**
 * The evaluation form.
 *
 * PHASE 1 SCOPE: this is the real form - real validation, a real running
 * total, real unsaved-change protection - but it has nowhere to write to yet.
 * Save Draft and Submit validate and then say plainly that persistence lands
 * in Phase 5. Nothing here fakes a save, a session or a realtime update.
 */
export function EvaluationForm({
  criteria,
  initialScores = {},
  initialComments = {},
  status,
}: {
  criteria: Criterion[];
  initialScores?: Record<string, number>;
  initialComments?: Record<string, string>;
  status: AssignmentStatus;
}) {
  const maxScore = rubricMaxScore(criteria);
  const readOnly = status === "locked";

  const defaultValues = React.useMemo<EvaluationFormValues>(
    () => ({
      scores: criteria.map((criterion) => ({
        criterionId: criterion.id,
        score:
          initialScores[criterion.id] !== undefined
            ? String(initialScores[criterion.id])
            : "",
        comment: initialComments[criterion.id] ?? "",
      })),
    }),
    [criteria, initialScores, initialComments]
  );

  const form = useForm<EvaluationFormValues>({
    // While editing, only the rules that can be judged mid-flight apply.
    // The stricter "everything must be scored" pass runs on submit.
    resolver: zodResolver(
      buildEvaluationSchema(criteria, { requireAllScores: false })
    ),
    defaultValues,
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const {
    control,
    register,
    formState: { errors, isDirty },
  } = form;

  const watched = useWatch({ control, name: "scores" }) ?? [];

  const parsed = watched.map((entry) => ({
    criterionId: entry?.criterionId ?? "",
    score: entry?.score ? parseScore(entry.score) : null,
  }));

  const total = calculateTotal(
    parsed.map((entry) => ({
      criterionId: entry.criterionId,
      score:
        entry.score !== null && Number.isFinite(entry.score) ? entry.score : 0,
    })),
    criteria
  );

  const scoredCount = parsed.filter(
    (entry) => entry.score !== null && Number.isFinite(entry.score)
  ).length;

  // Judges work on conference Wi-Fi. If they navigate away or reload with
  // unsaved input, the browser asks first.
  React.useEffect(() => {
    if (!isDirty || readOnly) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty, readOnly]);

  const handleSaveDraft = form.handleSubmit(() => {
    toast.info("Draft saving is not wired up yet", {
      description:
        "Your entries validated successfully. Persistence arrives with the database in Phase 5.",
    });
  });

  const handleSubmitEvaluation = async () => {
    const strict = buildEvaluationSchema(criteria, { requireAllScores: true });
    const result = strict.safeParse(form.getValues());

    if (!result.success) {
      form.clearErrors();
      for (const issue of result.error.issues) {
        form.setError(issue.path.join(".") as never, {
          type: "manual",
          message: issue.message,
        });
      }
      toast.error("This evaluation is not ready to submit", {
        description: "Every criterion needs a score within its maximum.",
      });
      return;
    }

    toast.info("Submission is not wired up yet", {
      description:
        "All criteria are scored and within range. Submitting evaluations arrives in Phase 5.",
    });
  };

  const formLevelError = errors.scores?.message ?? errors.scores?.root?.message;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmitEvaluation();
      }}
    >
      <Card className="gap-0 py-0">
        <CardContent className="px-4 sm:px-6">
          {criteria.map((criterion, index) => (
            <React.Fragment key={criterion.id}>
              {index > 0 ? <Separator /> : null}
              <CriterionScoreInput
                criterion={criterion}
                index={index}
                disabled={readOnly}
                error={errors.scores?.[index]?.score?.message}
                // `register` returns no value - React Hook Form drives
                // uncontrolled inputs through refs after mount. Without an
                // explicit defaultValue the server would render an existing
                // evaluation with empty boxes that only fill in on hydration.
                scoreField={{
                  ...register(`scores.${index}.score` as const),
                  defaultValue: defaultValues.scores[index].score,
                }}
                commentField={{
                  ...register(`scores.${index}.comment` as const),
                  defaultValue: defaultValues.scores[index].comment,
                }}
              />
            </React.Fragment>
          ))}
        </CardContent>
      </Card>

      {formLevelError ? (
        <p
          role="alert"
          className="mt-4 flex items-start gap-2 text-sm text-destructive"
        >
          <CircleAlertIcon aria-hidden="true" className="mt-0.5 size-4" />
          {formLevelError}
        </p>
      ) : null}

      <ScoreSummary
        total={total}
        maxScore={maxScore}
        scoredCount={scoredCount}
        criteriaCount={criteria.length}
        note={
          readOnly
            ? "This evaluation is locked. Contact the conference office if a correction is needed."
            : isDirty
              ? "You have unsaved changes."
              : undefined
        }
        actions={
          readOnly ? null : (
            <>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="h-11 sm:h-9"
                onClick={() => void handleSaveDraft()}
              >
                <SaveIcon aria-hidden="true" />
                Save draft
              </Button>
              <Button type="submit" size="lg" className="h-11 sm:h-9">
                <SendIcon aria-hidden="true" />
                Submit evaluation
              </Button>
            </>
          )
        }
      />
    </form>
  );
}
