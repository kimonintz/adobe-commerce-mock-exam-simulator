/**
 * Core domain types for the AD0-E726 Mock Exam Simulator.
 *
 * The simulator does not ship a fixed bank of questions. Instead it composes
 * questions on demand from templates + topic pools (see `src/engine`), so the
 * type system here models both the static blueprint data and the generated,
 * runtime question instances.
 */

/** Stable identifiers for the AD0-E726 exam objective domains. */
export type DomainId =
  | 'themes'
  | 'layout-xml'
  | 'requirejs'
  | 'knockoutjs'
  | 'less'
  | 'ui-components'
  | 'static-content'
  | 'dev-tools';

/** A single exam objective domain with its blueprint weighting. */
export interface ExamDomain {
  id: DomainId;
  /** Short display name. */
  name: string;
  /** Full objective name as it reads on the exam blueprint. */
  blueprintTitle: string;
  /** Official-style weighting as a percentage of the exam (0-100). */
  weight: number;
  /** One-paragraph description of what this domain covers. */
  description: string;
  /** Key sub-skills assessed inside this domain. */
  objectives: string[];
}

/** Cognitive difficulty bands used to balance generated exams. */
export type Difficulty = 'easy' | 'medium' | 'hard';

/** A single answer option for a multiple-choice/multiple-select question. */
export interface AnswerOption {
  id: string;
  text: string;
  /** Whether this option is part of the correct answer set. */
  correct: boolean;
  /** Optional rationale shown in review mode for this specific option. */
  rationale?: string;
}

/**
 * A fully materialized question instance, ready to be rendered and scored.
 * Produced by the generation engine from a `QuestionTemplate`.
 */
export interface Question {
  /** Deterministic id derived from the template + seed + variant. */
  id: string;
  /** The template that produced this question. */
  templateId: string;
  domain: DomainId;
  difficulty: Difficulty;
  /** `single` = radio (1 correct), `multiple` = checkbox (2+ correct). */
  type: 'single' | 'multiple';
  /** The question prompt. May contain a fenced code block via `code`. */
  prompt: string;
  /** Optional code snippet shown in a syntax-styled block. */
  code?: string;
  /** Language hint for the code block (xml, js, less, php, bash, json...). */
  codeLanguage?: string;
  /** Shuffled answer options. */
  options: AnswerOption[];
  /** Overall explanation shown after answering / in review. */
  explanation: string;
  /** Topic tags for analytics and filtering. */
  tags: string[];
  /** Documentation pointer for further reading. */
  reference?: string;
}

/**
 * The user's recorded answer for a question during a session.
 */
export interface AnswerRecord {
  questionId: string;
  /** Selected option ids. */
  selected: string[];
  /** Whether the user has flagged this question for review. */
  flagged: boolean;
  /** Whether the selection exactly matches the correct set. */
  correct: boolean;
  /** Epoch ms when this answer was last changed. */
  updatedAt: number;
}

/** Exam mode controls timing, feedback and selection behavior. */
export type ExamMode = 'practice' | 'timed';

/** Configuration captured on the home screen before generating an exam. */
export interface ExamConfig {
  mode: ExamMode;
  /** Number of questions to generate. */
  questionCount: number;
  /** Time limit in minutes (timed mode only). */
  timeLimitMinutes: number;
  /** Domains to include. Empty = all domains. */
  domains: DomainId[];
  /** Difficulty bands to include. */
  difficulties: Difficulty[];
  /** Passing threshold percentage (Adobe uses ~68% for AD0-E726). */
  passingScore: number;
  /** Seed for deterministic, reproducible exams. */
  seed: number;
  /** Reveal explanations immediately after each answer (practice only). */
  instantFeedback: boolean;
}

/** A live or completed exam session. */
export interface ExamSession {
  id: string;
  config: ExamConfig;
  questions: Question[];
  answers: Record<string, AnswerRecord>;
  /** Index of the currently displayed question. */
  currentIndex: number;
  startedAt: number;
  /** Epoch ms deadline for timed mode, else null. */
  deadline: number | null;
  finishedAt: number | null;
}

/** Per-domain breakdown of a graded result. */
export interface DomainScore {
  domain: DomainId;
  total: number;
  correct: number;
  percentage: number;
}

/** The computed outcome of a finished session. */
export interface ExamResult {
  sessionId: string;
  total: number;
  correct: number;
  percentage: number;
  passed: boolean;
  passingScore: number;
  domainScores: DomainScore[];
  /** Seconds spent in the exam. */
  durationSeconds: number;
  finishedAt: number;
}

/** A summarized result persisted to the score history. */
export interface HistoryEntry {
  sessionId: string;
  finishedAt: number;
  percentage: number;
  passed: boolean;
  total: number;
  correct: number;
  mode: ExamMode;
  seed: number;
}
