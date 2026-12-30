import type { WordId } from '../vocabulary';
import { gradeName, gradeSentence, POINTS, type Grade } from './grade';
import { LISTENING, type Level, type Question } from './question';

export interface Outcome {
  readonly question: Question;
  readonly answer: string;
  readonly grade: Grade;
  /** The accepted answer that is closest to what was written. */
  readonly solution: string;
}

/** One go at the quiz: a set of questions with the answers given so far. */
export class Round {
  readonly level: Level;
  readonly questions: readonly Question[];
  readonly #answers = new Map<WordId, string>();
  #isFinished = false;

  constructor(level: Level, questions: readonly Question[]) {
    this.level = level;
    this.questions = questions;
  }

  /** The words are heard, so the objects must not be shown until the round is finished. */
  get isListening(): boolean {
    return this.level === LISTENING;
  }

  get isFinished(): boolean {
    return this.#isFinished;
  }

  get answeredCount(): number {
    return this.#answers.size;
  }

  /** The highest possible score. */
  get total(): number {
    return this.questions.length;
  }

  get points(): number {
    return this.getOutcomes().reduce((sum, { grade }) => sum + POINTS[grade], 0);
  }

  getQuestion(id: WordId): Question | undefined {
    return this.questions.find((question) => question.id === id);
  }

  getAnswer(id: WordId): string {
    return this.#answers.get(id) ?? '';
  }

  setAnswer(id: WordId, answer: string): void {
    if (answer.trim()) this.#answers.set(id, answer.trim());
    else this.#answers.delete(id);
  }

  get firstUnanswered(): Question | undefined {
    return this.questions.find(({ id }) => !this.getAnswer(id));
  }

  /** The next question without an answer after `id`, starting over at the end. */
  getNextUnanswered(id: WordId): Question | undefined {
    const position = this.questions.findIndex((question) => question.id === id) + 1;
    return [...this.questions.slice(position), ...this.questions.slice(0, position)].find(
      (question) => question.id !== id && !this.getAnswer(question.id),
    );
  }

  finish(): void {
    this.#isFinished = true;
  }

  getOutcome(question: Question): Outcome {
    const answer = this.getAnswer(question.id);
    const { solutions } = question;
    if (!answer) return { question, answer, grade: 'wrong', solution: solutions[0] };

    const assess = this.level === 1 || this.isListening ? gradeName : gradeSentence;
    return { question, answer, ...assess(answer, solutions) };
  }

  getOutcomes(): Outcome[] {
    return this.questions.map((question) => this.getOutcome(question));
  }
}
