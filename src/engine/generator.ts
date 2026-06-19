import type {
  AnswerOption,
  Difficulty,
  DomainId,
  ExamConfig,
  Question,
} from '@/types';
import { ALL_DOMAIN_IDS, DOMAIN_BY_ID } from '@/data/blueprint';
import { TEMPLATES, TEMPLATES_BY_DOMAIN } from '@/data/templates';
import type { QuestionTemplate } from '@/data/templates/types';
import { Rng, deriveSeed, hashString } from './rng';

/**
 * Resolve the effective set of domains for a config (empty selection = all).
 */
function resolveDomains(config: ExamConfig): DomainId[] {
  return config.domains.length > 0 ? config.domains : ALL_DOMAIN_IDS;
}

/**
 * Distribute `total` questions across `domains` proportionally to blueprint
 * weight, using the largest-remainder method so the parts sum exactly to total.
 */
function allocateByWeight(domains: DomainId[], total: number): Record<DomainId, number> {
  const weights = domains.map((d) => DOMAIN_BY_ID[d].weight);
  const weightSum = weights.reduce((a, b) => a + b, 0) || 1;

  const raw = domains.map((d) => (DOMAIN_BY_ID[d].weight / weightSum) * total);
  const floored = raw.map((r) => Math.floor(r));
  let remaining = total - floored.reduce((a, b) => a + b, 0);

  // Distribute the remainder to the largest fractional parts.
  const order = raw
    .map((r, i) => ({ i, frac: r - Math.floor(r) }))
    .sort((a, b) => b.frac - a.frac);

  const counts = floored.slice();
  for (let k = 0; remaining > 0 && k < order.length; k++, remaining--) {
    counts[order[k].i] += 1;
  }
  // If we still have remainder (e.g. fewer domains than remainder), round-robin.
  let idx = 0;
  while (remaining > 0) {
    counts[idx % counts.length] += 1;
    idx++;
    remaining--;
  }

  const out = {} as Record<DomainId, number>;
  domains.forEach((d, i) => {
    out[d] = counts[i];
  });
  return out;
}

/** Stable hash over the semantic content of a question for de-duplication. */
function contentSignature(prompt: string, code: string | undefined, optionTexts: string[]): string {
  const normalized =
    prompt.trim().toLowerCase() +
    '|' +
    (code ?? '').trim().toLowerCase() +
    '|' +
    optionTexts
      .map((t) => t.trim().toLowerCase())
      .sort()
      .join('~');
  return String(hashString(normalized));
}

interface MaterializeArgs {
  template: QuestionTemplate;
  rng: Rng;
  variantSeed: number;
  difficultyFilter: Difficulty[];
}

/**
 * Run a template, shuffle its options, and assemble a {@link Question}.
 * Returns null if the produced variant doesn't satisfy the difficulty filter
 * (templates may internally vary difficulty in the future) or is malformed.
 */
function materialize({ template, rng, variantSeed, difficultyFilter }: MaterializeArgs): Question | null {
  const g = template.generate(rng);

  if (!g.options.some((o) => o.correct)) return null; // malformed: no correct answer
  const correctCount = g.options.filter((o) => o.correct).length;
  const type = g.type ?? (correctCount > 1 ? 'multiple' : 'single');

  if (difficultyFilter.length > 0 && !difficultyFilter.includes(template.difficulty)) {
    return null;
  }

  const shuffledOptions = rng.shuffle(g.options);
  const options: AnswerOption[] = shuffledOptions.map((o, i) => ({
    id: `o${i}`,
    text: o.text,
    correct: o.correct,
    rationale: o.rationale,
  }));

  const id = `${template.id}-${variantSeed.toString(36)}`;

  return {
    id,
    templateId: template.id,
    domain: template.domain,
    difficulty: template.difficulty,
    type,
    prompt: g.prompt,
    code: g.code,
    codeLanguage: g.codeLanguage,
    options,
    explanation: g.explanation,
    tags: Array.from(new Set([...template.tags, ...(g.tags ?? [])])),
    reference: g.reference,
  };
}

/**
 * Generate questions for a single domain, sampling templates and producing
 * unique variants until the quota is met or attempts are exhausted.
 */
function generateForDomain(
  domain: DomainId,
  quota: number,
  difficultyFilter: Difficulty[],
  baseSeed: number,
  seen: Set<string>,
): Question[] {
  if (quota <= 0) return [];

  let pool = TEMPLATES_BY_DOMAIN[domain] ?? [];
  if (difficultyFilter.length > 0) {
    const filtered = pool.filter((t) => difficultyFilter.includes(t.difficulty));
    if (filtered.length > 0) pool = filtered;
  }
  if (pool.length === 0) return [];

  const out: Question[] = [];
  // Allow generous attempts so highly-varying templates can fill large quotas.
  const maxAttempts = quota * 40 + 200;
  const selector = new Rng(deriveSeed(baseSeed, `select:${domain}`));

  for (let attempt = 0; attempt < maxAttempts && out.length < quota; attempt++) {
    const template = selector.pick(pool);
    const variantSeed = deriveSeed(baseSeed, `${domain}:${template.id}:${attempt}`);
    const rng = new Rng(variantSeed);

    const q = materialize({ template, rng, variantSeed, difficultyFilter });
    if (!q) continue;

    const sig = contentSignature(q.prompt, q.code, q.options.map((o) => o.text));
    if (seen.has(sig)) continue;

    seen.add(sig);
    out.push(q);
  }

  return out;
}

/**
 * Generate a full, blueprint-weighted exam from a configuration.
 *
 * Determinism: the same `config.seed` (plus identical filters/count) always
 * produces the same exam, enabling retakes and shareable practice sets.
 */
export function generateExam(config: ExamConfig): Question[] {
  const domains = resolveDomains(config);
  const allocation = allocateByWeight(domains, config.questionCount);
  const seen = new Set<string>();
  const collected: Question[] = [];

  // First pass: fill each domain's weighted quota.
  for (const domain of domains) {
    const questions = generateForDomain(
      domain,
      allocation[domain],
      config.difficulties,
      config.seed,
      seen,
    );
    collected.push(...questions);
  }

  // Second pass: if we fell short (small/over-filtered pools), top up from any
  // selected domain that still has capacity.
  let topUpRound = 0;
  while (collected.length < config.questionCount && topUpRound < 6) {
    const before = collected.length;
    for (const domain of domains) {
      if (collected.length >= config.questionCount) break;
      const need = config.questionCount - collected.length;
      const extra = generateForDomain(
        domain,
        need,
        config.difficulties,
        deriveSeed(config.seed, `topup:${topUpRound}`),
        seen,
      );
      collected.push(...extra);
    }
    if (collected.length === before) break; // no progress; pools exhausted
    topUpRound++;
  }

  // Deterministically shuffle the final question order and trim to count.
  const orderRng = new Rng(deriveSeed(config.seed, 'final-order'));
  return orderRng.shuffle(collected).slice(0, config.questionCount);
}

/**
 * Estimate the total number of distinct questions the engine can produce for a
 * given set of domains — the sum of each template's variant space.
 */
export function estimateVariantCapacity(domains: DomainId[] = ALL_DOMAIN_IDS): number {
  const set = new Set(domains);
  return TEMPLATES.filter((t) => set.has(t.domain)).reduce((sum, t) => sum + t.variantSpace, 0);
}

/** Total number of authored templates. */
export const TEMPLATE_COUNT = TEMPLATES.length;
