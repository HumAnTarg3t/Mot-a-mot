import { getRules } from '../language';
import { differByOneSlip } from './slip';
import { countDifferences, normalise, simplify } from './text';

/**
 * "almost" for a name: the right word, but with a wrong or missing article, accent or hyphen.
 * "almost" for a sentence: accents and hyphens are off, or there is a slip in a single word.
 */
export type Grade = 'correct' | 'almost' | 'wrong';

export const POINTS: Readonly<Record<Grade, number>> = { correct: 1, almost: 0.5, wrong: 0 };

/** Every accepted answer. The first is the one to show when nothing was close. */
export type Solutions = readonly [string, ...string[]];

export interface Assessment {
  readonly grade: Grade;
  /** The accepted answer that is closest to what was written. */
  readonly solution: string;
}

export function isGrade(value: unknown): value is Grade {
  return typeof value === 'string' && Object.hasOwn(POINTS, value);
}

export function gradeName(answer: string, solutions: Solutions): Assessment {
  const exact = findExact(answer, solutions);
  if (exact !== undefined) return { grade: 'correct', solution: exact };

  const name = removeArticle(simplify(answer));
  const close = solutions.find((solution) => removeArticle(simplify(solution)) === name);
  if (close !== undefined) return { grade: 'almost', solution: close };
  return { grade: 'wrong', solution: solutions[0] };
}

export function gradeSentence(answer: string, solutions: Solutions): Assessment {
  const exact = findExact(answer, solutions);
  if (exact !== undefined) return { grade: 'correct', solution: exact };

  const words = simplify(answer).split(' ');
  const close = solutions.find((solution) => differByOneSlip(words, simplify(solution).split(' ')));
  if (close !== undefined) return { grade: 'almost', solution: close };
  return { grade: 'wrong', solution: findClosest(words, solutions) };
}

/** For a form of a verb or a number: every letter counts, so only accents and hyphens can be a slip. */
export function gradeForm(answer: string, solutions: Solutions): Assessment {
  const exact = findExact(answer, solutions);
  if (exact !== undefined) return { grade: 'correct', solution: exact };

  const form = simplify(answer);
  const close = solutions.find((solution) => simplify(solution) === form);
  if (close !== undefined) return { grade: 'almost', solution: close };
  return { grade: 'wrong', solution: findClosest(form.split(' '), solutions) };
}

function findExact(answer: string, solutions: Solutions): string | undefined {
  return solutions.find((solution) => normalise(solution) === normalise(answer));
}

function findClosest(words: readonly string[], solutions: Solutions): string {
  let closest = solutions[0];
  let fewest = Infinity;
  for (const solution of solutions) {
    const differences = countDifferences(words, simplify(solution).split(' '));
    if (differences < fewest) {
      fewest = differences;
      closest = solution;
    }
  }
  return closest;
}

function removeArticle(text: string): string {
  return text.replace(getRules().article, '');
}
