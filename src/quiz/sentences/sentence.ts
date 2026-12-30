/** The names are the ones used in the language itself. */
export type Tense = FrenchTense | NorwegianTense;

export type NorwegianTense = 'preteritum' | 'presens perfektum' | 'framtid' | 'kondisjonalis';

type FrenchTense =
  | 'passé composé'
  | 'imparfait'
  | 'futur simple'
  | 'futur proche'
  | 'conditionnel';

/**
 * The sentences that go with a word, as the English sentence followed by the accepted translations.
 *
 * "[Nous avons|On a] traversé le pont." accepts either of the alternatives in the brackets.
 * The first alternative is the one shown as the answer.
 */
export interface Sentences {
  /** Level 2: a simple sentence in the present tense. */
  readonly simple: readonly [en: string, answer: string, ...alsoAccepted: string[]];
  /** Level 3: the past, the future or the conditional. */
  readonly inflected: readonly [tense: Tense, en: string, answer: string, ...alsoAccepted: string[]];
}

/** The Norwegian translations of the same English sentences. */
export interface NorwegianSentences {
  readonly simple: readonly [answer: string, ...alsoAccepted: string[]];
  readonly inflected: readonly [tense: NorwegianTense, answer: string, ...alsoAccepted: string[]];
}

/** Writes out every combination of the alternatives in brackets. */
export function expandAlternatives(pattern: string): string[] {
  const match = /\[([^\]]*)\]/.exec(pattern);
  if (!match) return [pattern];

  const [group, alternatives = ''] = match;
  const before = pattern.slice(0, match.index);
  const after = expandAlternatives(pattern.slice(match.index + group.length));
  return alternatives.split('|').flatMap((choice) => after.map((rest) => before + choice + rest));
}
