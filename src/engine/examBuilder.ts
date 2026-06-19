import type { ExamConfig, ExamSession } from '@/types';
import { generateExam } from './generator';
import { emptyAnswer } from './scoring';

/** Generate a short unique id for a session. */
function sessionId(): string {
  return `s_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e6).toString(36)}`;
}

/**
 * Build a ready-to-run {@link ExamSession} from a configuration: generate the
 * blueprint-weighted questions, seed empty answer records, and set the timer.
 */
export function buildSession(config: ExamConfig): ExamSession {
  const questions = generateExam(config);
  const startedAt = Date.now();
  const deadline =
    config.mode === 'timed' ? startedAt + config.timeLimitMinutes * 60_000 : null;

  const answers = Object.fromEntries(
    questions.map((q) => [q.id, emptyAnswer(q.id)]),
  );

  return {
    id: sessionId(),
    config,
    questions,
    answers,
    currentIndex: 0,
    startedAt,
    deadline,
    finishedAt: null,
  };
}
