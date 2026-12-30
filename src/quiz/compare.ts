import { normalise } from './text';

/** A word, or the space and punctuation between two words. */
export interface Part {
  readonly text: string;
  readonly isDifferent: boolean;
}

/** Words that were written instead of others. Either side can be empty. */
export interface Change {
  readonly written: readonly string[];
  readonly expected: readonly string[];
  /** Where in the words of the solution the change starts. */
  readonly position: number;
}

export interface Comparison {
  readonly answer: readonly Part[];
  readonly solution: readonly Part[];
  readonly changes: readonly Change[];
}

const PARTS = /[\p{L}\p{M}\p{N}]+(?:-[\p{L}\p{M}\p{N}]+)*['’‘`´]?|[^\p{L}\p{M}\p{N}]+/gu;

/** Finds the words that are not the same in both texts. Accents and hyphens count. */
export function compareWords(answer: string, solution: string): Comparison {
  const a = splitWords(answer);
  const b = splitWords(solution);
  const pairs = findShared(a.map(normalise), b.map(normalise));
  return {
    answer: mark(answer, new Set(pairs.map(([i]) => i))),
    solution: mark(solution, new Set(pairs.map(([, j]) => j))),
    changes: findChanges(a, b, pairs),
  };
}

export function splitWords(text: string): string[] {
  return (text.match(PARTS) ?? []).filter(isWord);
}

function isWord(part: string): boolean {
  return /^[\p{L}\p{N}]/u.test(part);
}

function mark(text: string, shared: ReadonlySet<number>): Part[] {
  let index = 0;
  return (text.match(PARTS) ?? []).map((part) => ({
    text: part,
    isDifferent: isWord(part) && !shared.has(index++),
  }));
}

type Pair = readonly [inAnswer: number, inSolution: number];

/** Everything between the shared words. */
function findChanges(a: readonly string[], b: readonly string[], pairs: readonly Pair[]): Change[] {
  const changes: Change[] = [];
  let i = 0;
  let j = 0;
  for (const [nextI, nextJ] of [...pairs, [a.length, b.length] as const]) {
    if (nextI > i || nextJ > j) {
      changes.push({ written: a.slice(i, nextI), expected: b.slice(j, nextJ), position: j });
    }
    i = nextI + 1;
    j = nextJ + 1;
  }
  return changes;
}

/** The longest series of words that is found in both, in the same order. */
function findShared(a: readonly string[], b: readonly string[]): Pair[] {
  // lengths[i][j] is the length of the longest shared series in a[i…] and b[j…].
  const lengths = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  const lengthAt = (i: number, j: number): number => lengths[i]?.[j] ?? 0;
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      const row = lengths[i];
      if (!row) continue;
      row[j] = a[i] === b[j] ? lengthAt(i + 1, j + 1) + 1 : Math.max(lengthAt(i + 1, j), lengthAt(i, j + 1));
    }
  }

  const pairs: Pair[] = [];
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) pairs.push([i++, j++]);
    else if (lengthAt(i + 1, j) >= lengthAt(i, j + 1)) i++;
    else j++;
  }
  return pairs;
}
