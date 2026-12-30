import type { PlaceId } from '../places';
import type { Reference } from '../sources';
import type { WordId } from '../vocabulary';

/** The language levels of the Common European Framework that the game covers. */
export const cefrLevels = {
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  B2: 'Upper intermediate',
  C1: 'Advanced',
} as const;

export type CefrLevel = keyof typeof cefrLevels;

/** The drawing one works with: a whole map, or one of the rooms in a building. */
export interface Scene {
  readonly place: PlaceId;
  readonly section?: WordId;
}

/** Shown before a stage. The explanations are in English, with the words one is learning in «guillemets». */
export interface Lesson {
  /** Two to four short sentences. */
  readonly text: string;
  readonly examples: readonly (readonly [example: string, en: string])[];
  /** Where one can check the rule. */
  readonly sources: readonly [Reference, ...Reference[]];
}

/** A sentence to translate. */
export interface Task {
  /** The object the sentence is about, which is marked in the drawing. */
  readonly object: WordId;
  readonly en: string;
  /** What to use, e.g. "manger · présent". */
  readonly cue: string;
  /** Accepted translations. "[Nous avons|On a]" accepts either. The first one is shown. */
  readonly answers: readonly [string, ...string[]];
  /** Why the answer looks the way it does. One or two short sentences. */
  readonly why: string;
  /** Where one can check the explanation. */
  readonly sources: readonly [Reference, ...Reference[]];
}

interface StageBase {
  /** Never change these: they are stored in the player's browser. */
  readonly id: string;
  readonly cefr: CefrLevel;
  /** In English. */
  readonly title: string;
  readonly scene: Scene;
}

/** Name every object in the drawing. */
export interface NamingStage extends StageBase {
  readonly kind: 'name';
}

/** Translate sentences that practise one part of the grammar. */
export interface WritingStage extends StageBase {
  readonly kind: 'write';
  /** The grammar in the language itself, e.g. "le passé composé avec être". */
  readonly grammar: string;
  readonly lesson: Lesson;
  readonly tasks: readonly Task[];
}

export type Stage = NamingStage | WritingStage;
