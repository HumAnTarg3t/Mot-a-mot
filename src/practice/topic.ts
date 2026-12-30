import type { Lesson } from '../game/stage';
import type { Solutions } from '../quiz/grade';
import type { MenuPage } from '../route';
import type { Reference } from '../sources';
import type { Tense } from '../verbs';

export type TopicId = Exclude<MenuPage, 'words' | 'verbs'>;

export interface PracticeQuestion {
  /** Describes the question on its own, e.g. "manger, imparfait, nous". */
  readonly prompt: string;
  /** Whether the prompt is in the language one is learning, and not in English. */
  readonly isForeign?: true;
  /** What to do, or what the words mean. */
  readonly cue: string;
  /** An SVG drawing. */
  readonly drawing?: string;
  /** The other forms, to look at after one has answered. */
  readonly tense?: Tense;
  readonly solutions: Solutions;
  /** In English, with the words one is learning in «guillemets». */
  readonly why: string;
  readonly sources: readonly Reference[];
}

/** Something one can choose before a round. */
export interface Setting {
  readonly id: string;
  readonly label: string;
  /** Whether one can choose more than one. */
  readonly allowsSeveral?: true;
  readonly options: readonly (readonly [value: string, label: string])[];
  readonly initial: readonly string[];
}

export type Choices = Readonly<Record<string, readonly string[]>>;

/** One of the things to practise, in the language one is learning. */
export interface Topic {
  readonly title: string;
  readonly description: string;
  readonly settings: readonly Setting[];
  readonly lesson: Lesson;
  /** Makes new questions, all of them different. */
  readonly createQuestions: (count: number, choices: Choices) => PracticeQuestion[];
}

/** Keeps making questions until there are enough different ones. */
export function collect(count: number, create: () => PracticeQuestion): PracticeQuestion[] {
  const questions = new Map<string, PracticeQuestion>();
  // Some choices leave fewer questions than one asks for.
  for (let attempt = 0; attempt < count * 40 && questions.size < count; attempt++) {
    const question = create();
    questions.set(question.prompt + question.cue, question);
  }
  return [...questions.values()];
}

/** Puts together every way to write something, without repeating any of them. */
export function createSolutions(answers: Iterable<string>): Solutions {
  const [first, ...others] = new Set(answers);
  if (first === undefined) throw new Error('A question needs an answer');
  return [first, ...others];
}
