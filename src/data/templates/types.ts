import type { Difficulty, DomainId } from '@/types';
import type { Rng } from '@/engine/rng';

/**
 * The raw shape a template returns before the engine assigns ids, shuffles
 * options, and stamps the difficulty/domain. Options are authored in any order;
 * the engine shuffles them deterministically.
 */
export interface GeneratedQuestion {
  prompt: string;
  /** Optional code block rendered in a styled, monospace panel. */
  code?: string;
  /** Language hint for code highlighting (xml, js, less, php, bash, json). */
  codeLanguage?: string;
  /** `single` for one correct answer, `multiple` for two or more. */
  type: 'single' | 'multiple';
  options: TemplateOption[];
  explanation: string;
  /** Extra topic tags merged with the template's own tags. */
  tags?: string[];
  reference?: string;
}

export interface TemplateOption {
  text: string;
  correct: boolean;
  rationale?: string;
}

/**
 * A question template. Calling `generate` with a seeded {@link Rng} yields a
 * concrete question variant. A single template can produce many distinct
 * variants by sampling from topic pools, swapping distractors, and varying
 * scenario details — which is how the simulator reaches thousands of unique
 * questions without hardcoding them.
 */
export interface QuestionTemplate {
  /** Unique, stable id (used for deterministic seeding and analytics). */
  id: string;
  domain: DomainId;
  /** Base difficulty; the engine may use this for balancing. */
  difficulty: Difficulty;
  /** Default tags applied to every variant. */
  tags: string[];
  /**
   * Rough number of meaningfully-distinct variants this template can produce.
   * Used only to report generator capacity on the UI.
   */
  variantSpace: number;
  generate(rng: Rng): GeneratedQuestion;
}

/** Convenience: build a correct option. */
export function correct(text: string, rationale?: string): TemplateOption {
  return { text, correct: true, rationale };
}

/** Convenience: build an incorrect (distractor) option. */
export function wrong(text: string, rationale?: string): TemplateOption {
  return { text, correct: false, rationale };
}
