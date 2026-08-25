/* =============================================================================
 * PLACEHOLDER UI DATA - PHASE 1 ONLY
 * =============================================================================
 *
 * Everything in this directory exists purely so the interface can be designed
 * and reviewed before Supabase is wired up in Phase 2. It is NOT a fixture set,
 * NOT a seed script and NOT a stand-in for the database.
 *
 *   - No authentication happens here. MOCK_CURRENT_* are display values only.
 *   - No realtime happens here. Numbers are static.
 *   - Nothing is written anywhere. Forms discard their input.
 *
 * When Phase 2 lands, delete `lib/mock/` and replace the accessors below with
 * Supabase queries. Every export is prefixed MOCK_ or named get*Mock* so a
 * project-wide search finds each remaining call site.
 * ========================================================================== */

import {
  describeScores,
  rankPapers,
  rubricMaxScore,
  roundTo,
  summariseCompletion,
  type PaperScoreSummary,
  type RankedPaper,
} from "@/lib/scoring";
import type {
  AssignmentStatus,
  AuditLogEntry,
  ConferenceEvent,
  Criterion,
  Judge,
  Paper,
  Rubric,
} from "@/types";

/**
 * A fixed clock. Relative timestamps must not drift between the server render
 * and the client hydration, so nothing here calls Date.now().
 */
export const MOCK_NOW = "2026-03-14T14:20:00.000Z";

/** Deterministic PRNG (LCG) so every render and every build agree. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

export const MOCK_EVENT: ConferenceEvent = {
  id: "evt-2026-nrc",
  name: "National Research Conference 2026",
  description:
    "Undergraduate and postgraduate research track. Each paper is reviewed by the full panel of eight judges.",
  startDate: "2026-03-14T09:00:00.000Z",
  endDate: "2026-03-15T17:00:00.000Z",
  status: "open",
};

const MOCK_CRITERIA_SEED: Omit<Criterion, "id" | "rubricId">[] = [
  {
    name: "Originality & Innovation",
    description:
      "Evaluate the originality, novelty and innovation of the research contribution.",
    maxScore: 20,
    displayOrder: 1,
  },
  {
    name: "Research Methodology",
    description:
      "Assess the soundness of the research design, data collection and analysis.",
    maxScore: 25,
    displayOrder: 2,
  },
  {
    name: "Technical Quality",
    description:
      "Judge the technical depth, correctness and rigour of the implementation.",
    maxScore: 20,
    displayOrder: 3,
  },
  {
    name: "Presentation & Clarity",
    description:
      "Consider structure, written clarity, figures and overall readability.",
    maxScore: 20,
    displayOrder: 4,
  },
  {
    name: "Impact & Significance",
    description:
      "Weigh the practical relevance and potential impact of the findings.",
    maxScore: 15,
    displayOrder: 5,
  },
];

export const MOCK_RUBRIC: Rubric = {
  id: "rub-standard",
  eventId: MOCK_EVENT.id,
  name: "Research Paper Evaluation",
  description:
    "The standard five-criterion rubric used across every track of the conference.",
  inUse: true,
  criteria: MOCK_CRITERIA_SEED.map((criterion, index) => ({
    ...criterion,
    id: `crit-${index + 1}`,
    rubricId: "rub-standard",
  })),
};

export const MOCK_RUBRIC_TOTAL = rubricMaxScore(MOCK_RUBRIC.criteria);

/**
 * Default tie-break order from the conference rules: overall score first, then
 * Originality, Methodology, Technical Quality, Impact, Presentation.
 */
export const MOCK_TIE_BREAK_ORDER = [
  "crit-1",
  "crit-2",
  "crit-3",
  "crit-5",
  "crit-4",
];

const PAPER_SEED: {
  title: string;
  institution: string;
  authors: string[];
  abstract: string;
}[] = [
  {
    title: "AI-Based Traffic Prediction for Mid-Sized Indian Cities",
    institution: "Indian Institute of Technology, Delhi",
    authors: ["Ananya Rao", "Vikram Shetty"],
    abstract:
      "We present a spatio-temporal graph model that forecasts junction-level congestion up to forty minutes ahead using only existing municipal camera feeds, avoiding the cost of new roadside sensors.",
  },
  {
    title: "Smart Agriculture System Using Low-Power Soil Telemetry",
    institution: "Punjab Agricultural University",
    authors: ["Harpreet Singh", "Meera Iyer", "Rohit Nandy"],
    abstract:
      "A LoRa-based moisture and nitrogen sensing network is evaluated across three growing seasons, reducing irrigation volume by 22% without measurable yield loss.",
  },
  {
    title: "Federated Learning for Privacy-Preserving Clinical Triage",
    institution: "All India Institute of Medical Sciences",
    authors: ["Sneha Kulkarni"],
    abstract:
      "Hospitals train a shared triage model without exchanging patient records. We quantify the accuracy cost of differential privacy at several noise budgets.",
  },
  {
    title: "A Comparative Study of Rainwater Harvesting Structures",
    institution: "Anna University",
    authors: ["Karthik Subramanian", "Divya Menon"],
    abstract:
      "Field measurements from eleven campus installations are used to compare recharge efficiency, maintenance burden and cost per litre recovered.",
  },
  {
    title: "Lightweight Cryptography for Constrained IoT Endpoints",
    institution: "National Institute of Technology, Trichy",
    authors: ["Aditya Verma", "Priya Balan"],
    abstract:
      "We benchmark five NIST lightweight finalists on an 8-bit microcontroller and report energy per byte alongside side-channel resistance.",
  },
  {
    title: "Sentiment Drift in Regional Language News Coverage",
    institution: "University of Hyderabad",
    authors: ["Lakshmi Narayanan", "Faisal Ahmed"],
    abstract:
      "A five-year corpus of Telugu and Tamil reporting is analysed for sentiment drift around infrastructure projects using a fine-tuned multilingual encoder.",
  },
  {
    title: "Structural Health Monitoring with Ambient Vibration Sensing",
    institution: "Indian Institute of Science, Bengaluru",
    authors: ["Rajesh Pillai", "Neha Gupta", "Sanjay Bose"],
    abstract:
      "Accelerometer arrays on two pedestrian bridges detect stiffness loss earlier than scheduled visual inspection, at roughly one tenth the recurring cost.",
  },
  {
    title: "Reinforcement Learning for Adaptive Solar Tracking",
    institution: "Delhi Technological University",
    authors: ["Ishita Chandra"],
    abstract:
      "A policy trained on local irradiance history outperforms astronomical tracking on partly cloudy days, recovering an additional 6.4% of daily yield.",
  },
  {
    title: "Microplastic Detection in Urban Freshwater Using Raman Imaging",
    institution: "Jadavpur University",
    authors: ["Arindam Ghosh", "Tanvi Desai"],
    abstract:
      "An automated Raman pipeline classifies particle polymer type at throughput sufficient for routine municipal water testing.",
  },
  {
    title: "Explainable Credit Scoring for Rural Microfinance",
    institution: "Indian Institute of Management, Ahmedabad",
    authors: ["Sunil Bhatt", "Rekha Joshi"],
    abstract:
      "We contrast gradient-boosted scoring with a monotonic constrained model, showing that the interpretable variant loses only 1.8 points of AUC.",
  },
  {
    title: "Low-Cost Prosthetic Hand with Myoelectric Grip Selection",
    institution: "Manipal Institute of Technology",
    authors: ["Deepak Nair", "Aisha Rahman"],
    abstract:
      "A printed five-digit hand with two surface EMG channels achieves four reliable grips at a bill of materials under fifteen thousand rupees.",
  },
  {
    title: "Seismic Retrofitting of Unreinforced Masonry School Buildings",
    institution: "Indian Institute of Technology, Roorkee",
    authors: ["Vivek Kaushik"],
    abstract:
      "Shake-table testing of three retrofit schemes identifies steel strip bracing as the best ratio of drift reduction to installed cost.",
  },
  {
    title: "Bias Auditing of Automated Admissions Shortlisting",
    institution: "Ashoka University",
    authors: ["Nandita Sharma", "Imran Qureshi"],
    abstract:
      "We audit a deployed shortlisting model against four protected attributes and document how proxy variables reintroduce excluded signals.",
  },
  {
    title: "Edge Inference for Real-Time Crop Disease Identification",
    institution: "Tamil Nadu Agricultural University",
    authors: ["Selvam Murugan", "Kavya Reddy", "Anil Kumar"],
    abstract:
      "A quantised vision model runs offline on a mid-range handset, classifying nine leaf diseases at 94% top-1 accuracy without network access.",
  },
  {
    title: "Thermal Comfort in Naturally Ventilated Campus Housing",
    institution: "CEPT University",
    authors: ["Maya Trivedi"],
    abstract:
      "A year of occupant surveys paired with logged temperature and humidity refines the adaptive comfort band for warm-humid student accommodation.",
  },
];

export const MOCK_PAPERS: Paper[] = PAPER_SEED.map((seed, index) => ({
  id: `paper-${index + 1}`,
  eventId: MOCK_EVENT.id,
  paperNumber: `P-${String(index + 1).padStart(2, "0")}`,
  title: seed.title,
  abstract: seed.abstract,
  filePath: `papers/${MOCK_EVENT.id}/paper-${index + 1}.pdf`,
  authors: seed.authors.map((name, authorIndex) => ({
    id: `author-${index + 1}-${authorIndex + 1}`,
    name,
    email: null,
    institution: seed.institution,
  })),
}));

const JUDGE_SEED: { name: string; institution: string; expertise: string[] }[] =
  [
    {
      name: "Dr. Priya Raghavan",
      institution: "Indian Institute of Science, Bengaluru",
      expertise: ["Machine Learning", "Computer Vision"],
    },
    {
      name: "Prof. Alan Mendes",
      institution: "University of Porto",
      expertise: ["Civil Engineering", "Structures"],
    },
    {
      name: "Dr. Sarah Whitfield",
      institution: "University of Edinburgh",
      expertise: ["Environmental Science"],
    },
    {
      name: "Prof. Rakesh Menon",
      institution: "Indian Institute of Technology, Bombay",
      expertise: ["Embedded Systems", "IoT"],
    },
    {
      name: "Dr. Fatima Noor",
      institution: "Aga Khan University",
      expertise: ["Clinical Informatics", "Privacy"],
    },
    {
      name: "Prof. Daniel Okonkwo",
      institution: "University of Lagos",
      expertise: ["Energy Systems"],
    },
    {
      name: "Dr. Mei Lin Chua",
      institution: "Nanyang Technological University",
      expertise: ["Materials", "Sensing"],
    },
    {
      name: "Prof. Elena Varga",
      institution: "Budapest University of Technology",
      expertise: ["Applied Statistics", "Ethics"],
    },
  ];

export const MOCK_JUDGES: Judge[] = JUDGE_SEED.map((seed, index) => ({
  id: `judge-${index + 1}`,
  name: seed.name,
  email: `${seed.name
    .replace(/^(Dr|Prof)\.\s+/, "")
    .toLowerCase()
    .replace(/[^a-z]+/g, ".")}@evalora.example`,
  role: "judge",
  institution: seed.institution,
  expertise: seed.expertise,
  createdAt: "2026-02-01T09:00:00.000Z",
  updatedAt: "2026-02-01T09:00:00.000Z",
}));

/**
 * Every judge is assigned every paper: 15 x 8 = 120 expected evaluations.
 * The per-judge split below is uneven on purpose so the dashboard has
 * something realistic to show. It totals 60 submitted and 14 drafts.
 */
const SUBMITTED_PER_JUDGE = [15, 13, 11, 9, 7, 3, 2, 0];
const DRAFTS_PER_JUDGE = [0, 1, 2, 2, 3, 2, 2, 2];

/** Paper "quality" drives generated scores so rankings are not noise. */
const PAPER_QUALITY = [
  0.94, 0.79, 0.91, 0.71, 0.86, 0.68, 0.89, 0.77, 0.83, 0.74, 0.88, 0.7, 0.81,
  0.92, 0.76,
];

export interface MockAssignment {
  id: string;
  paperId: string;
  judgeId: string;
  status: AssignmentStatus;
  conflictOfInterest: boolean;
  /** Present for draft and submitted evaluations only. */
  scores: Record<string, number>;
  totalScore: number | null;
  updatedAt: string | null;
  submittedAt: string | null;
}

function buildAssignments(): MockAssignment[] {
  const random = createRandom(20260314);
  const assignments: MockAssignment[] = [];
  const referenceTime = new Date(MOCK_NOW).getTime();

  MOCK_JUDGES.forEach((judge, judgeIndex) => {
    const submittedCount = SUBMITTED_PER_JUDGE[judgeIndex];
    const draftCount = DRAFTS_PER_JUDGE[judgeIndex];

    // Rotate the paper order per judge so coverage is spread across papers
    // rather than every judge finishing the same first few.
    const order = MOCK_PAPERS.map(
      (_, i) => (i + judgeIndex * 3) % MOCK_PAPERS.length
    );

    order.forEach((paperIndex, position) => {
      const paper = MOCK_PAPERS[paperIndex];
      const status: AssignmentStatus =
        position < submittedCount
          ? "submitted"
          : position < submittedCount + draftCount
            ? "draft"
            : "pending";

      const scores: Record<string, number> = {};
      if (status !== "pending") {
        const quality = PAPER_QUALITY[paperIndex];
        // A draft is part-finished: the judge has scored the first few criteria.
        const filled =
          status === "submitted"
            ? MOCK_RUBRIC.criteria.length
            : 2 + Math.floor(random() * 2);

        MOCK_RUBRIC.criteria.slice(0, filled).forEach((criterion) => {
          const factor = Math.min(1, Math.max(0.42, quality + (random() - 0.5) * 0.16));
          scores[criterion.id] = Math.round(criterion.maxScore * factor);
        });
      }

      const total =
        status === "pending"
          ? null
          : Object.values(scores).reduce((sum, value) => sum + value, 0);

      // Spread activity over the preceding ~9 hours of the conference day.
      const minutesAgo = Math.round(5 + random() * 540);
      const timestamp = new Date(
        referenceTime - minutesAgo * 60_000
      ).toISOString();

      assignments.push({
        id: `asg-${paper.id}-${judge.id}`,
        paperId: paper.id,
        judgeId: judge.id,
        status,
        conflictOfInterest: false,
        scores,
        totalScore: total,
        updatedAt: status === "pending" ? null : timestamp,
        submittedAt: status === "submitted" ? timestamp : null,
      });
    });
  });

  return assignments;
}

export const MOCK_ASSIGNMENTS: MockAssignment[] = buildAssignments();

/* -------------------------------------------------------------------------- */
/* Derived views - computed with the real scoring helpers, not hard-coded.     */
/* -------------------------------------------------------------------------- */

export function getMockPaperSummaries(): PaperScoreSummary[] {
  return MOCK_PAPERS.map((paper) => {
    const submitted = MOCK_ASSIGNMENTS.filter(
      (assignment) =>
        assignment.paperId === paper.id && assignment.status === "submitted"
    );

    const distribution = describeScores(
      submitted.map((assignment) => assignment.totalScore ?? 0)
    );

    const criterionAverages: Record<string, number> = {};
    for (const criterion of MOCK_RUBRIC.criteria) {
      if (submitted.length === 0) continue;
      const sum = submitted.reduce(
        (acc, assignment) => acc + (assignment.scores[criterion.id] ?? 0),
        0
      );
      criterionAverages[criterion.id] = roundTo(sum / submitted.length);
    }

    return {
      paperId: paper.id,
      submittedCount: distribution.count,
      expectedCount: MOCK_JUDGES.length,
      averageTotal: distribution.average,
      minTotal: distribution.min,
      maxTotal: distribution.max,
      criterionAverages,
    };
  });
}

export function getMockRanking(): RankedPaper[] {
  return rankPapers(getMockPaperSummaries(), {
    criterionOrder: MOCK_TIE_BREAK_ORDER,
  });
}

export function getMockDashboardStats() {
  const expected = MOCK_PAPERS.length * MOCK_JUDGES.length;
  const submitted = MOCK_ASSIGNMENTS.filter(
    (assignment) => assignment.status === "submitted"
  ).length;
  const drafts = MOCK_ASSIGNMENTS.filter(
    (assignment) => assignment.status === "draft"
  ).length;

  return {
    papers: MOCK_PAPERS.length,
    judges: MOCK_JUDGES.length,
    drafts,
    completion: summariseCompletion(submitted, expected),
  };
}

export interface MockJudgeProgress {
  judge: Judge;
  submitted: number;
  drafts: number;
  assigned: number;
  percent: number;
}

export function getMockJudgeProgress(): MockJudgeProgress[] {
  return MOCK_JUDGES.map((judge) => {
    const rows = MOCK_ASSIGNMENTS.filter(
      (assignment) => assignment.judgeId === judge.id
    );
    const submitted = rows.filter((row) => row.status === "submitted").length;
    const completion = summariseCompletion(submitted, rows.length);

    return {
      judge,
      submitted,
      drafts: rows.filter((row) => row.status === "draft").length,
      assigned: rows.length,
      percent: completion.percent,
    };
  }).sort((a, b) => b.percent - a.percent);
}

export interface MockPaperProgress {
  paper: Paper;
  submitted: number;
  expected: number;
  percent: number;
  averageTotal: number | null;
}

export function getMockPaperProgress(): MockPaperProgress[] {
  const summaries = new Map(
    getMockPaperSummaries().map((summary) => [summary.paperId, summary])
  );

  return MOCK_PAPERS.map((paper) => {
    const summary = summaries.get(paper.id);
    const submitted = summary?.submittedCount ?? 0;
    const expected = summary?.expectedCount ?? MOCK_JUDGES.length;

    return {
      paper,
      submitted,
      expected,
      percent: summariseCompletion(submitted, expected).percent,
      averageTotal: summary?.averageTotal ?? null,
    };
  }).sort((a, b) => a.paper.paperNumber.localeCompare(b.paper.paperNumber));
}

export function getMockPaper(paperId: string): Paper | undefined {
  return MOCK_PAPERS.find((paper) => paper.id === paperId);
}

export function getMockJudge(judgeId: string): Judge | undefined {
  return MOCK_JUDGES.find((judge) => judge.id === judgeId);
}

/* -------------------------------------------------------------------------- */
/* Judge-side view. "Signed in" is a display value only - there is no session.  */
/* -------------------------------------------------------------------------- */

export const MOCK_CURRENT_JUDGE = MOCK_JUDGES[3];
export const MOCK_CURRENT_ADMIN = {
  id: "admin-1",
  name: "Conference Office",
  email: "office@evalora.example",
  role: "admin" as const,
};

export interface MockJudgeTask {
  assignment: MockAssignment;
  paper: Paper;
  scoredCriteria: number;
  totalCriteria: number;
}

export function getMockJudgeTasks(
  judgeId: string = MOCK_CURRENT_JUDGE.id
): MockJudgeTask[] {
  return MOCK_ASSIGNMENTS.filter(
    (assignment) => assignment.judgeId === judgeId
  ).map((assignment) => ({
    assignment,
    paper: getMockPaper(assignment.paperId)!,
    scoredCriteria: Object.keys(assignment.scores).length,
    totalCriteria: MOCK_RUBRIC.criteria.length,
  }));
}

export function getMockJudgeTaskForPaper(
  paperId: string,
  judgeId: string = MOCK_CURRENT_JUDGE.id
): MockJudgeTask | undefined {
  return getMockJudgeTasks(judgeId).find((task) => task.paper.id === paperId);
}

/* -------------------------------------------------------------------------- */
/* Activity and audit trail                                                    */
/* -------------------------------------------------------------------------- */

export const MOCK_AUDIT_LOG: AuditLogEntry[] = [
  {
    id: "log-1",
    actorName: "Dr. Priya Raghavan",
    actorRole: "judge",
    action: "evaluation.submitted",
    entityType: "evaluation",
    entityLabel: "P-14 · Edge Inference for Real-Time Crop Disease",
    oldValue: "draft",
    newValue: "submitted",
    createdAt: "2026-03-14T14:08:00.000Z",
  },
  {
    id: "log-2",
    actorName: "Prof. Rakesh Menon",
    actorRole: "judge",
    action: "score.changed",
    entityType: "score",
    entityLabel: "P-05 · Technical Quality",
    oldValue: "16",
    newValue: "18",
    createdAt: "2026-03-14T13:52:00.000Z",
  },
  {
    id: "log-3",
    actorName: "Conference Office",
    actorRole: "admin",
    action: "assignment.created",
    entityType: "judge_assignment",
    entityLabel: "Prof. Elena Varga → P-11",
    oldValue: null,
    newValue: "assigned",
    createdAt: "2026-03-14T12:40:00.000Z",
  },
  {
    id: "log-4",
    actorName: "Dr. Sarah Whitfield",
    actorRole: "judge",
    action: "evaluation.started",
    entityType: "evaluation",
    entityLabel: "P-09 · Microplastic Detection in Urban Freshwater",
    oldValue: null,
    newValue: "draft",
    createdAt: "2026-03-14T11:15:00.000Z",
  },
  {
    id: "log-5",
    actorName: "Conference Office",
    actorRole: "admin",
    action: "paper.updated",
    entityType: "paper",
    entityLabel: "P-03 · Federated Learning for Clinical Triage",
    oldValue: "Federated Learning for Clinical Triage",
    newValue: "Federated Learning for Privacy-Preserving Clinical Triage",
    createdAt: "2026-03-14T10:02:00.000Z",
  },
  {
    id: "log-6",
    actorName: "Conference Office",
    actorRole: "admin",
    action: "result.exported",
    entityType: "event",
    entityLabel: "National Research Conference 2026",
    oldValue: null,
    newValue: "provisional-rankings.csv",
    createdAt: "2026-03-14T09:30:00.000Z",
  },
];
