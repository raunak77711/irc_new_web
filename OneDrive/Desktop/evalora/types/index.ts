/**
 * Evalora domain types.
 *
 * These mirror the PostgreSQL schema planned for Phase 2 (profiles, events,
 * papers, authors, paper_authors, rubrics, criteria, judge_assignments,
 * evaluations, scores, audit_logs) so that the UI built in Phase 1 does not
 * have to be reshaped once Supabase is wired up. Nothing here talks to a
 * database yet.
 */

export type Role = "admin" | "judge" | "viewer";

export type EventStatus = "draft" | "open" | "closed" | "locked";

/**
 * The evaluation lifecycle: draft -> submitted -> locked.
 * `pending` is not a stored status - it is the derived state of an assignment
 * that has no evaluation row yet, and exists here because the judge-facing UI
 * needs to render it alongside the real ones.
 */
export type EvaluationStatus = "draft" | "submitted" | "locked";
export type AssignmentStatus = "pending" | EvaluationStatus;

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export interface ConferenceEvent {
  id: string;
  name: string;
  description: string | null;
  startDate: string | null;
  endDate: string | null;
  status: EventStatus;
}

export interface Author {
  id: string;
  name: string;
  email: string | null;
  institution: string | null;
}

export interface Paper {
  id: string;
  eventId: string;
  paperNumber: string;
  title: string;
  abstract: string | null;
  /** Supabase Storage object path. Never a public URL. */
  filePath: string | null;
  authors: Author[];
}

export interface Criterion {
  id: string;
  rubricId: string;
  name: string;
  description: string | null;
  maxScore: number;
  displayOrder: number;
}

export interface Rubric {
  id: string;
  eventId: string;
  name: string;
  description: string | null;
  criteria: Criterion[];
  /** True once at least one submitted evaluation references this rubric. */
  inUse: boolean;
}

export interface Judge extends Profile {
  role: "judge";
  institution: string | null;
  expertise: string[];
}

export interface JudgeAssignment {
  id: string;
  eventId: string;
  paperId: string;
  judgeId: string;
  /**
   * Conflict of interest. Modelled from the start so the workflow can be
   * built out later without a migration; the Phase 1 UI only surfaces it
   * read-only.
   */
  conflictOfInterest: boolean;
  conflictNote: string | null;
}

export interface Score {
  id: string;
  evaluationId: string;
  criterionId: string;
  score: number;
  comment: string | null;
}

export interface Evaluation {
  id: string;
  assignmentId: string;
  status: EvaluationStatus;
  /** Denormalised for fast ranking reads; always recomputed from `scores`. */
  totalScore: number | null;
  submittedAt: string | null;
  updatedAt: string;
  scores: Score[];
}

export type AuditAction =
  | "paper.created"
  | "paper.updated"
  | "judge.created"
  | "assignment.created"
  | "evaluation.started"
  | "evaluation.submitted"
  | "evaluation.edited"
  | "score.changed"
  | "evaluation.locked"
  | "event.closed"
  | "admin.override"
  | "result.exported";

export interface AuditLogEntry {
  id: string;
  actorName: string;
  actorRole: Role;
  action: AuditAction;
  entityType: string;
  entityLabel: string;
  oldValue: string | null;
  newValue: string | null;
  createdAt: string;
}
