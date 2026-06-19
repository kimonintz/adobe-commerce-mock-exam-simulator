import type {
  AnswerRecord,
  DomainScore,
  ExamResult,
  ExamSession,
  Question,
} from '@/types';
import { ALL_DOMAIN_IDS } from '@/data/blueprint';

/**
 * Determine whether a selection exactly matches a question's correct option set.
 * For single questions this is one matching id; for multiple, the selected set
 * must equal the correct set with no extra or missing choices.
 */
export function isAnswerCorrect(question: Question, selected: string[]): boolean {
  const correctIds = question.options.filter((o) => o.correct).map((o) => o.id);
  if (selected.length !== correctIds.length) return false;
  const selectedSet = new Set(selected);
  return correctIds.every((id) => selectedSet.has(id));
}

/** Build a fresh, empty answer record for a question. */
export function emptyAnswer(questionId: string): AnswerRecord {
  return {
    questionId,
    selected: [],
    flagged: false,
    correct: false,
    updatedAt: Date.now(),
  };
}

/** Number of questions the user has provided at least one selection for. */
export function answeredCount(session: ExamSession): number {
  return Object.values(session.answers).filter((a) => a.selected.length > 0).length;
}

/** Number of flagged questions. */
export function flaggedCount(session: ExamSession): number {
  return Object.values(session.answers).filter((a) => a.flagged).length;
}

/**
 * Grade a session and produce a full {@link ExamResult}, including a per-domain
 * breakdown so the user can see which objectives need more study.
 */
export function gradeSession(session: ExamSession): ExamResult {
  const total = session.questions.length;
  let correct = 0;

  const perDomain = new Map<string, { total: number; correct: number }>();

  for (const q of session.questions) {
    const answer = session.answers[q.id];
    const isCorrect = answer ? isAnswerCorrect(q, answer.selected) : false;
    if (isCorrect) correct++;

    const bucket = perDomain.get(q.domain) ?? { total: 0, correct: 0 };
    bucket.total += 1;
    if (isCorrect) bucket.correct += 1;
    perDomain.set(q.domain, bucket);
  }

  const domainScores: DomainScore[] = ALL_DOMAIN_IDS.filter((d) => perDomain.has(d)).map((d) => {
    const b = perDomain.get(d)!;
    return {
      domain: d,
      total: b.total,
      correct: b.correct,
      percentage: b.total === 0 ? 0 : Math.round((b.correct / b.total) * 100),
    };
  });

  const percentage = total === 0 ? 0 : Math.round((correct / total) * 100);
  const finishedAt = session.finishedAt ?? Date.now();
  const durationSeconds = Math.max(0, Math.round((finishedAt - session.startedAt) / 1000));

  return {
    sessionId: session.id,
    total,
    correct,
    percentage,
    passed: percentage >= session.config.passingScore,
    passingScore: session.config.passingScore,
    domainScores,
    durationSeconds,
    finishedAt,
  };
}

/** Format a duration in seconds as H:MM:SS or M:SS. */
export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}
