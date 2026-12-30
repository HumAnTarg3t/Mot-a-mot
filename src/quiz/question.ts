import type { Reference } from '../sources';
import { getWord, type WordId } from '../vocabulary';
import type { Grade, Solutions } from './grade';
import { expandAlternatives, getSentences, type Tense } from './sentences';

export const QUESTIONS_PER_ROUND = 10;

export const levels = {
  1: { name: 'Level 1', task: 'Name 10 objects' },
  2: { name: 'Level 2', task: 'Use them in simple sentences' },
  3: { name: 'Level 3', task: 'Use them in the past and other tenses' },
  4: { name: 'Listening', task: 'Write 10 words that you hear' },
} as const;

export type Level = keyof typeof levels;

export const LEVELS: readonly Level[] = [1, 2, 3, 4];
export const LISTENING: Level = 4;

export interface Question {
  readonly id: WordId;
  /** What to translate, in English. */
  readonly prompt: string;
  readonly tense?: Tense;
  readonly solutions: Solutions;
  /** Where one can check the answer. */
  readonly sources: readonly Reference[];
}

/** Where one can read about the tenses in the sentences. */
const PRESENT: Reference = 'present';
const tenseSources: Readonly<Record<Tense, readonly Reference[]>> = {
  'passé composé': ['passe-compose', 'passe-compose-etre'],
  imparfait: ['imparfait', 'imparfait-use'],
  'futur simple': ['future'],
  'futur proche': ['near-future'],
  conditionnel: ['conditional'],
  preteritum: ['preteritum', 'verb-groups'],
  'presens perfektum': ['perfektum'],
  framtid: ['future'],
  kondisjonalis: ['conditional'],
};

/** How likely an object is to be picked, by how it went the last time. */
const WEIGHTS: Readonly<Record<Grade, number>> = { wrong: 6, almost: 4, correct: 1 };
const WEIGHT_OF_NEW = 2;

/**
 * Picks random objects, more often those that went wrong the last time. They keep the order in
 * which they appear in the drawing.
 */
export function pickQuestions(
  ids: readonly WordId[],
  level: Level,
  lastGrades: ReadonlyMap<WordId, Grade> = new Map(),
): Question[] {
  const ranked = ids
    .map((id) => {
      const grade = lastGrades.get(id);
      const weight = grade ? WEIGHTS[grade] : WEIGHT_OF_NEW;
      // The usual way to draw without replacement when some should come up more often.
      return { id, rank: Math.random() ** (1 / weight) };
    })
    .sort((a, b) => b.rank - a.rank)
    .map(({ id }) => id);
  const picked = new Set(ranked.slice(0, QUESTIONS_PER_ROUND));
  return ids.filter((id) => picked.has(id)).map((id) => createQuestion(id, level));
}

export function createQuestion(id: WordId, level: Level): Question {
  if (level === 1 || level === LISTENING) {
    const { en, name, accepted, sources } = getWord(id);
    // One has to write what was said, not another word for the same thing.
    return { id, prompt: en, solutions: level === LISTENING ? [name] : accepted, sources };
  }
  const { simple, inflected } = getSentences(id);
  const { sources } = getWord(id);
  if (level === 2) {
    const [prompt, ...patterns] = simple;
    return { id, prompt, solutions: expandAll(patterns), sources: [...sources, PRESENT] };
  }
  const [tense, prompt, ...patterns] = inflected;
  return {
    id,
    prompt,
    tense,
    solutions: expandAll(patterns),
    sources: [...sources, ...tenseSources[tense]],
  };
}

function expandAll(patterns: readonly string[]): Solutions {
  const [first, ...others] = patterns.flatMap(expandAlternatives);
  if (first === undefined) throw new Error('A sentence needs at least one translation');
  return [first, ...others];
}
