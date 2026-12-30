import { getRules } from '../language';
import { gradeName, gradeSentence, type Assessment, type Solutions } from '../quiz/grade';
import { expandAlternatives } from '../quiz/sentences/sentence';
import { shuffle } from '../random';
import type { Reference } from '../sources';
import { getWord, isWordId, type WordId } from '../vocabulary';
import { describeGender, getDefiniteForms } from '../word-card';
import { getSceneSvg } from './scene';
import type { Stage } from './stage';

/** One thing to answer in a stage. */
export interface Exercise {
  /** Identifies the exercise in the stage. */
  readonly key: string;
  readonly object: WordId;
  readonly prompt: string;
  readonly cue: string;
  readonly solutions: Solutions;
  readonly why: string;
  /** Where one can check the answer and the explanation. */
  readonly sources: readonly Reference[];
}

export function createExercises(stage: Stage): Exercise[] {
  if (stage.kind === 'write') {
    return stage.tasks.map(({ object, en, cue, answers, why, sources }) => {
      const [first, ...others] = answers.flatMap(expandAlternatives);
      if (first === undefined) throw new Error(`"${en}" has no translation`);
      return { key: en, object, prompt: en, cue, solutions: [first, ...others], why, sources };
    });
  }
  const ids = [...getSceneSvg(stage.scene).matchAll(/data-word="([^"]+)"/g)].map(([, id]) => id);
  return shuffle([...new Set(ids)].filter(isWordId)).map((id) => {
    const { en, accepted, sources } = getWord(id);
    return {
      key: id,
      object: id,
      prompt: en,
      cue: getRules().nameCue,
      solutions: accepted,
      why: describeName(id),
      sources,
    };
  });
}

function describeName(id: WordId): string {
  const word = getWord(id);
  const quote = (names: readonly string[], conjunction: string): string =>
    names.map((name) => `«${name}»`).join(` ${conjunction} `);
  const name = word.name.replace(/^(les |le |la |l'|en |ei |et )/, '');
  const definite = getDefiniteForms(word);
  return [
    `«${name}» is ${describeGender(word).replace(', ', ' ')}.`,
    ...(definite.length > 0 ? [`With “the” it is ${quote(definite, 'or')}.`] : []),
    ...(word.also.length > 0 ? [`One can also say ${quote(word.also, 'and')}.`] : []),
  ].join(' ');
}

/** One go at a stage. What is not completely right comes back until it is. */
export class StageRun {
  readonly stage: Stage;
  readonly total: number;
  readonly solved: Set<string>;
  readonly #queue: Exercise[];
  readonly #missed = new Set<string>();
  readonly #grade: (answer: string, solutions: Solutions) => Assessment;

  constructor(stage: Stage, solved: Iterable<string> = []) {
    const exercises = createExercises(stage);
    const keys = new Set(solved);
    this.stage = stage;
    this.total = exercises.length;
    this.#queue = exercises.filter(({ key }) => !keys.has(key));
    this.solved = new Set(exercises.map(({ key }) => key).filter((key) => keys.has(key)));
    this.#grade = stage.kind === 'name' ? gradeName : gradeSentence;
  }

  /** Undefined when everything has been answered correctly. */
  get current(): Exercise | undefined {
    return this.#queue[0];
  }

  /** How many of the exercises that were not right the first time. */
  get missedCount(): number {
    return this.#missed.size;
  }

  /** Goes to an exercise of one's own choice. Returns false if it has been solved already. */
  choose(object: WordId): boolean {
    const index = this.#queue.findIndex((exercise) => exercise.object === object);
    const [exercise] = index === -1 ? [] : this.#queue.splice(index, 1);
    if (!exercise) return false;
    this.#queue.unshift(exercise);
    return true;
  }

  /** Grades an answer without counting it, for practice. */
  grade(text: string, exercise: Exercise): Assessment {
    return this.#grade(text, exercise.solutions);
  }

  /** Grades an answer to the current exercise, and moves on to the next one. */
  answer(text: string): Assessment {
    const exercise = this.#queue.shift();
    if (!exercise) throw new Error('The stage is already completed');

    const assessment = this.grade(text, exercise);
    if (assessment.grade === 'correct') {
      this.solved.add(exercise.key);
    } else {
      this.#missed.add(exercise.key);
      this.#queue.push(exercise);
    }
    return assessment;
  }
}
