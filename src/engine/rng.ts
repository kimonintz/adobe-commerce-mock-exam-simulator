/**
 * Deterministic, seedable pseudo-random number generator.
 *
 * We use mulberry32 — a tiny, fast, well-distributed 32-bit PRNG. Seeding the
 * generator lets the simulator reproduce an identical exam from the same seed,
 * which is essential for "retake this exam" and shareable practice sets.
 */
export class Rng {
  private state: number;

  constructor(seed: number) {
    // Force into a 32-bit unsigned integer and avoid a zero state.
    this.state = (seed >>> 0) || 0x9e3779b9;
  }

  /** Next float in [0, 1). */
  next(): number {
    this.state |= 0;
    this.state = (this.state + 0x6d2b79f5) | 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Integer in [min, max] inclusive. */
  int(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  /** Pick a random element from a non-empty array. */
  pick<T>(arr: readonly T[]): T {
    if (arr.length === 0) {
      throw new Error('Rng.pick called with an empty array');
    }
    return arr[this.int(0, arr.length - 1)];
  }

  /** Return a new array with `n` distinct elements sampled without replacement. */
  sample<T>(arr: readonly T[], n: number): T[] {
    return this.shuffle(arr).slice(0, Math.min(n, arr.length));
  }

  /** Fisher–Yates shuffle returning a new array (does not mutate input). */
  shuffle<T>(arr: readonly T[]): T[] {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = this.int(0, i);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /** Coin flip with the given probability of `true` (default 0.5). */
  chance(probability = 0.5): boolean {
    return this.next() < probability;
  }
}

/**
 * Hash an arbitrary string into a 32-bit integer (FNV-1a variant).
 * Used to derive stable per-question seeds from template ids + base seed.
 */
export function hashString(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Combine a numeric seed with a string salt into a new 32-bit seed. */
export function deriveSeed(seed: number, salt: string): number {
  return (hashString(`${seed}:${salt}`) ^ (seed >>> 0)) >>> 0;
}

/** Generate a random 32-bit seed (for "new random exam"). */
export function randomSeed(): number {
  return Math.floor(Math.random() * 0xffffffff) >>> 0;
}
