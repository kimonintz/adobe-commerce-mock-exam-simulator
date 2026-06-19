import type { Difficulty, DomainId } from '@/types';
import type { Rng } from '@/engine/rng';
import type { GeneratedQuestion, QuestionTemplate, TemplateOption } from './types';

/**
 * Apply `{{token}}` substitutions to a string using a vars map.
 * Unknown tokens are left untouched.
 */
export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_m, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : `{{${key}}}`,
  );
}

/** A single-correct-answer fact with a pool of plausible distractors. */
export interface Fact {
  prompt: string;
  code?: string;
  codeLanguage?: string;
  correct: string;
  correctRationale?: string;
  /** Plausible-but-wrong options. The engine samples a subset each variant. */
  distractors: string[];
  explanation: string;
  reference?: string;
  tags?: string[];
}

export interface FactTemplateOptions {
  id: string;
  domain: DomainId;
  difficulty: Difficulty;
  tags: string[];
  facts: Fact[];
  /** Total options to present (1 correct + N-1 distractors). Default 4. */
  optionCount?: number;
  /**
   * Optional variable generator. Returns a token->value map applied to every
   * string in the produced question, multiplying the variant space.
   */
  vars?: (rng: Rng) => Record<string, string>;
}

/** Rough count of distinct distractor subsets of size k from n items. */
function combos(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let num = 1;
  for (let i = 0; i < k; i++) num = (num * (n - i)) / (i + 1);
  return Math.round(num);
}

/**
 * Build a single-answer (radio) template from a pool of facts. Each variant
 * selects one fact, samples distractors, and substitutes scenario variables.
 */
export function factTemplate(opts: FactTemplateOptions): QuestionTemplate {
  const optionCount = opts.optionCount ?? 4;
  const distractorsNeeded = optionCount - 1;

  const variantSpace = opts.facts.reduce(
    (sum, f) => sum + Math.max(1, combos(f.distractors.length, distractorsNeeded)),
    0,
  );

  return {
    id: opts.id,
    domain: opts.domain,
    difficulty: opts.difficulty,
    tags: opts.tags,
    variantSpace: Math.max(variantSpace, opts.facts.length),
    generate(rng: Rng): GeneratedQuestion {
      const fact = rng.pick(opts.facts);
      const vars = opts.vars ? opts.vars(rng) : {};

      const chosenDistractors = rng.sample(fact.distractors, distractorsNeeded);
      const options: TemplateOption[] = [
        { text: fill(fact.correct, vars), correct: true, rationale: fact.correctRationale && fill(fact.correctRationale, vars) },
        ...chosenDistractors.map((d) => ({ text: fill(d, vars), correct: false })),
      ];

      return {
        prompt: fill(fact.prompt, vars),
        code: fact.code ? fill(fact.code, vars) : undefined,
        codeLanguage: fact.codeLanguage,
        type: 'single',
        options,
        explanation: fill(fact.explanation, vars),
        reference: fact.reference,
        tags: fact.tags,
      };
    },
  };
}

/** A multiple-correct fact: several true statements plus distractors. */
export interface MultiFact {
  prompt: string;
  code?: string;
  codeLanguage?: string;
  corrects: string[];
  distractors: string[];
  explanation: string;
  reference?: string;
  tags?: string[];
}

export interface MultiTemplateOptions {
  id: string;
  domain: DomainId;
  difficulty: Difficulty;
  tags: string[];
  facts: MultiFact[];
  /** Total options shown. Default 5. */
  optionCount?: number;
  /** Min/max number of correct answers to include. Default 2..3. */
  minCorrect?: number;
  maxCorrect?: number;
  vars?: (rng: Rng) => Record<string, string>;
}

/**
 * Build a multiple-answer (checkbox) template. Each variant chooses K correct
 * statements and fills the rest with distractors. The prompt is annotated with
 * "(Choose K.)" so the count is unambiguous.
 */
export function multiTemplate(opts: MultiTemplateOptions): QuestionTemplate {
  const optionCount = opts.optionCount ?? 5;
  const minCorrect = opts.minCorrect ?? 2;
  const maxCorrect = opts.maxCorrect ?? 3;

  const variantSpace = opts.facts.reduce((sum, f) => {
    let s = 0;
    for (let k = minCorrect; k <= Math.min(maxCorrect, f.corrects.length); k++) {
      s += combos(f.corrects.length, k) * Math.max(1, combos(f.distractors.length, optionCount - k));
    }
    return sum + Math.max(1, s);
  }, 0);

  return {
    id: opts.id,
    domain: opts.domain,
    difficulty: opts.difficulty,
    tags: opts.tags,
    variantSpace: Math.max(variantSpace, opts.facts.length),
    generate(rng: Rng): GeneratedQuestion {
      const fact = rng.pick(opts.facts);
      const vars = opts.vars ? opts.vars(rng) : {};

      const maxK = Math.min(maxCorrect, fact.corrects.length, optionCount - 1);
      const k = Math.max(minCorrect, Math.min(maxK, rng.int(minCorrect, maxK)));
      const chosenCorrect = rng.sample(fact.corrects, k);
      const fillCount = Math.max(1, optionCount - chosenCorrect.length);
      const chosenDistractors = rng.sample(fact.distractors, fillCount);

      const options: TemplateOption[] = [
        ...chosenCorrect.map((c) => ({ text: fill(c, vars), correct: true })),
        ...chosenDistractors.map((d) => ({ text: fill(d, vars), correct: false })),
      ];

      const prompt = `${fill(fact.prompt, vars)} (Choose ${chosenCorrect.length}.)`;

      return {
        prompt,
        code: fact.code ? fill(fact.code, vars) : undefined,
        codeLanguage: fact.codeLanguage,
        type: 'multiple',
        options,
        explanation: fill(fact.explanation, vars),
        reference: fact.reference,
        tags: fact.tags,
      };
    },
  };
}

/** Shared scenario vocabulary used by `vars` generators across templates. */
export const VENDORS = ['Acme', 'Orion', 'Lumen', 'Northwind', 'Vertex', 'Cobalt', 'Maven', 'Solstice'];
export const THEMES = ['storefront', 'aurora', 'horizon', 'pulse', 'breeze', 'summit', 'atlas', 'meridian'];

/** Build a `{{vendor}}` / `{{theme}}` / `{{Theme}}` vars generator. */
export function scenarioVars(rng: Rng): Record<string, string> {
  const vendor = rng.pick(VENDORS);
  const theme = rng.pick(THEMES);
  return {
    vendor,
    Vendor: vendor,
    theme,
    Theme: theme.charAt(0).toUpperCase() + theme.slice(1),
  };
}
