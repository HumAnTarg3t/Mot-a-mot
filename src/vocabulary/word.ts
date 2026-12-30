import type { Reference } from '../sources';

/** Most Norwegian nouns that can be feminine ("mf") can be masculine as well: "ei dør" or "en dør". */
export type Gender = 'm' | 'f' | 'n' | 'mf';

/** A French word, as it is written in the lists. */
export interface FrenchWord {
  /** French name with its definite article, e.g. "la lampe". */
  readonly fr: string;
  /** English translation. */
  readonly en: string;
  /** Stated explicitly because "l'" and "les" hide the gender. */
  readonly gender: 'm' | 'f';
  readonly plural?: true;
  /** Other names for the same thing, which are also right in the quiz. */
  readonly also?: readonly string[];
  /** Where to look it up, when it does not have an entry of its own in the dictionary. */
  readonly sources?: readonly Reference[];
}

export type FrenchWordList = Readonly<Record<string, FrenchWord>>;

/** A Norwegian word, in the written standard called Bokmål. */
export interface NorwegianWord {
  /**
   * The name with its article, e.g. "en lampe". Plurals and what one does not count have none,
   * e.g. "blomster" and "melk".
   */
  readonly nb: string;
  /** The same with the ending that means "the", e.g. "lampen". */
  readonly definite: string;
  readonly gender: 'm' | 'n' | 'mf';
  readonly plural?: true;
  /** Other names for the same thing, which are also right in the quiz. */
  readonly also?: readonly string[];
  /** Where to look it up, when it does not have an entry of its own in the dictionary. */
  readonly sources?: readonly Reference[];
}

/** A word in the language one is learning. */
export interface Word {
  /** E.g. "la lampe" or "en lampe". */
  readonly name: string;
  /** Only for languages in which "the" is an ending, e.g. "lampen". */
  readonly definite?: string;
  readonly en: string;
  readonly gender: Gender;
  readonly plural: boolean;
  /** Other names for the same thing. */
  readonly also: readonly string[];
  /** Every answer that is right when one is asked for the name. Starts with the name. */
  readonly accepted: readonly [string, ...string[]];
  /** Where one can check it. */
  readonly sources: readonly Reference[];
}

export function fromFrench({ fr, en, gender, plural, also = [], sources }: FrenchWord): Word {
  return {
    name: fr,
    en,
    gender,
    plural: plural === true,
    also,
    accepted: [fr, ...also],
    sources: sources ?? [`word:${fr.replace(/^(?:les |le |la |l')/, '')}`],
  };
}

export function fromNorwegian(
  { nb, definite, gender, plural, also = [], sources }: NorwegianWord,
  en: string,
): Word {
  const forms = [nb, definite, ...also];
  // The feminine nouns can be masculine as well.
  const accepted = gender === 'mf' && !plural ? forms.flatMap((form) => [form, swapGender(form)]) : forms;
  return {
    name: nb,
    definite,
    en,
    gender,
    plural: plural === true,
    also,
    accepted: [nb, ...new Set(accepted)],
    sources: sources ?? [`word:${nb.replace(/^(?:en|ei|et) /, '')}`],
  };
}

/** "ei dør" is also "en dør", and "døra" is also "døren". */
export function swapGender(form: string): string {
  if (form.startsWith('ei ')) return form.replace('ei ', 'en ');
  if (form.startsWith('en ')) return form.replace('en ', 'ei ');
  if (form.endsWith('en')) return `${form.slice(0, -2)}a`;
  if (form.endsWith('a')) return `${form.slice(0, -1)}en`;
  return form;
}
