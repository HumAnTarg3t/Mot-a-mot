import type { Reference } from '../sources';

/** One form of a verb. */
export interface VerbForm {
  /** Who it is about, e.g. "nous". Missing when the form is the same for everyone. */
  readonly person?: string;
  /** What to show, e.g. "sommes allé(e)s" or "paie / paye". */
  readonly text: string;
  /** Every way to write it, e.g. "sommes allés" and "sommes allées". */
  readonly accepted: readonly [string, ...string[]];
}

export interface Tense {
  readonly id: string;
  /** In the language itself, e.g. "passé composé". */
  readonly name: string;
  /** What it is used for, in English. */
  readonly use: string;
  /** How it is made, in English with the words in «guillemets». */
  readonly rule: string;
  readonly forms: readonly VerbForm[];
  readonly sources: readonly [Reference, ...Reference[]];
}

/** Tenses that belong together, e.g. "Subjonctif". */
export interface Mood {
  readonly name: string;
  readonly tenses: readonly Tense[];
}

export interface Verb {
  /** E.g. "manger", "se lever" or "å spise". */
  readonly infinitive: string;
  readonly en: string;
  readonly isRegular: boolean;
  /** What is special about it, in English with the words in «guillemets». */
  readonly note?: string;
  readonly sources: readonly [Reference, ...Reference[]];
  /** Works out every form. */
  readonly conjugate: () => readonly Mood[];
}

export function createForm(accepted: readonly string[], person?: string, text?: string): VerbForm {
  const [first, ...others] = [...new Set(accepted)];
  if (first === undefined) throw new Error('A form needs at least one spelling');
  return {
    text: text ?? [first, ...others].join(' / '),
    accepted: [first, ...others],
    ...(person !== undefined && { person }),
  };
}
