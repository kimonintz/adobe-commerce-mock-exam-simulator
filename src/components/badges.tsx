import type { Difficulty, DomainId } from '@/types';
import { DOMAIN_BY_ID } from '@/data/blueprint';

/** Pill showing the question's domain name. */
export function DomainBadge({ domain }: { domain: DomainId }) {
  return (
    <span className={`badge badge--domain badge--${domain}`}>
      {DOMAIN_BY_ID[domain]?.name ?? domain}
    </span>
  );
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

/** Pill showing the question difficulty. */
export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={`badge badge--diff badge--diff-${difficulty}`}>
      {DIFFICULTY_LABEL[difficulty]}
    </span>
  );
}
