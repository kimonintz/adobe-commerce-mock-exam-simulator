import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ExamConfig,
  ExamResult,
  ExamSession,
  HistoryEntry,
} from '@/types';
import { EXAM_META } from '@/data/blueprint';
import { buildSession } from '@/engine/examBuilder';
import { gradeSession, isAnswerCorrect } from '@/engine/scoring';
import { randomSeed } from '@/engine/rng';

/** Sensible default exam configuration matching the real AD0-E726 format. */
export function defaultConfig(): ExamConfig {
  return {
    mode: 'practice',
    questionCount: EXAM_META.defaultQuestionCount,
    timeLimitMinutes: EXAM_META.defaultTimeLimitMinutes,
    domains: [],
    difficulties: [],
    passingScore: EXAM_META.defaultPassingScore,
    seed: randomSeed(),
    instantFeedback: true,
  };
}

interface ExamState {
  /** The configuration currently being edited on the home screen. */
  draftConfig: ExamConfig;
  /** The active or just-completed session, if any. */
  session: ExamSession | null;
  /** The graded result once an exam is finished. */
  result: ExamResult | null;
  /** Persisted history of completed exams (most recent first). */
  history: HistoryEntry[];

  // --- Config editing ---
  setConfig: (patch: Partial<ExamConfig>) => void;
  resetConfig: () => void;
  regenerateSeed: () => void;

  // --- Session lifecycle ---
  startExam: (config?: ExamConfig) => void;
  retakeSeed: (seed: number) => void;
  abandonExam: () => void;

  // --- Navigation ---
  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;

  // --- Answering ---
  toggleOption: (questionId: string, optionId: string) => void;
  toggleFlag: (questionId: string) => void;

  // --- Finishing ---
  finishExam: () => void;
  clearResult: () => void;
  clearHistory: () => void;
}

export const useExamStore = create<ExamState>()(
  persist(
    (set, get) => ({
      draftConfig: defaultConfig(),
      session: null,
      result: null,
      history: [],

      setConfig: (patch) =>
        set((state) => ({ draftConfig: { ...state.draftConfig, ...patch } })),

      resetConfig: () => set({ draftConfig: defaultConfig() }),

      regenerateSeed: () =>
        set((state) => ({ draftConfig: { ...state.draftConfig, seed: randomSeed() } })),

      startExam: (config) => {
        const cfg = config ?? get().draftConfig;
        const session = buildSession(cfg);
        set({ session, result: null });
      },

      retakeSeed: (seed) => {
        const cfg = { ...get().draftConfig, seed };
        const session = buildSession(cfg);
        set({ session, result: null, draftConfig: cfg });
      },

      abandonExam: () => set({ session: null, result: null }),

      goTo: (index) =>
        set((state) => {
          if (!state.session) return state;
          const clamped = Math.max(0, Math.min(index, state.session.questions.length - 1));
          return { session: { ...state.session, currentIndex: clamped } };
        }),

      next: () => {
        const s = get().session;
        if (s) get().goTo(s.currentIndex + 1);
      },

      prev: () => {
        const s = get().session;
        if (s) get().goTo(s.currentIndex - 1);
      },

      toggleOption: (questionId, optionId) =>
        set((state) => {
          const session = state.session;
          if (!session || session.finishedAt) return state;
          const question = session.questions.find((q) => q.id === questionId);
          if (!question) return state;

          const prev = session.answers[questionId] ?? {
            questionId,
            selected: [],
            flagged: false,
            correct: false,
            updatedAt: Date.now(),
          };

          let selected: string[];
          if (question.type === 'single') {
            // Radio behavior: replace selection (allow unselect by re-click).
            selected = prev.selected.includes(optionId) ? [] : [optionId];
          } else {
            // Checkbox behavior: toggle membership.
            selected = prev.selected.includes(optionId)
              ? prev.selected.filter((id) => id !== optionId)
              : [...prev.selected, optionId];
          }

          const updated = {
            ...prev,
            selected,
            correct: isAnswerCorrect(question, selected),
            updatedAt: Date.now(),
          };

          return {
            session: {
              ...session,
              answers: { ...session.answers, [questionId]: updated },
            },
          };
        }),

      toggleFlag: (questionId) =>
        set((state) => {
          const session = state.session;
          if (!session) return state;
          const prev = session.answers[questionId];
          if (!prev) return state;
          return {
            session: {
              ...session,
              answers: {
                ...session.answers,
                [questionId]: { ...prev, flagged: !prev.flagged },
              },
            },
          };
        }),

      finishExam: () =>
        set((state) => {
          const session = state.session;
          if (!session) return state;
          const finished: ExamSession = {
            ...session,
            finishedAt: session.finishedAt ?? Date.now(),
          };
          const result = gradeSession(finished);
          const entry: HistoryEntry = {
            sessionId: finished.id,
            finishedAt: result.finishedAt,
            percentage: result.percentage,
            passed: result.passed,
            total: result.total,
            correct: result.correct,
            mode: finished.config.mode,
            seed: finished.config.seed,
          };
          const history = [entry, ...state.history].slice(0, 50);
          return { session: finished, result, history };
        }),

      clearResult: () => set({ result: null, session: null }),

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'ad0-e726-simulator',
      // Persist history and the in-progress session so a refresh doesn't lose work.
      partialize: (state) => ({
        history: state.history,
        session: state.session,
        result: state.result,
        draftConfig: state.draftConfig,
      }),
    },
  ),
);
