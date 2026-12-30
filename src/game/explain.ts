import { getLanguage, LANGUAGES, type Language } from '../language';
import { compareWords, splitWords, type Change } from '../quiz/compare';
import { normalise, simplify } from '../quiz/text';
import type { Reference } from '../sources';
import { getVocabulary, type Word } from '../vocabulary';

const MOST_EXPLANATIONS = 4;

interface ArticleRules {
  /** Articles that mean the same, apart from the gender and the number. */
  readonly kinds: readonly (readonly string[])[];
  /** What each article says about the noun, except for "l'". */
  readonly qualities: Readonly<Record<string, string>>;
}

const articles: Readonly<Record<Language, ArticleRules>> = {
  fr: {
    kinds: [
      ['le', 'la', "l'", 'les'],
      ['un', 'une', 'des'],
    ],
    qualities: {
      le: 'masculine',
      un: 'masculine',
      la: 'feminine',
      une: 'feminine',
      les: 'plural',
      des: 'plural',
    },
  },
  nb: {
    kinds: [['en', 'ei', 'et']],
    qualities: { en: 'masculine', ei: 'feminine', et: 'neuter' },
  },
};

/** French words that melt together: "de le" becomes "du". */
const CONTRACTIONS: Readonly<Record<string, string>> = {
  'de le': 'du',
  'de les': 'des',
  'à le': 'au',
  'a le': 'au',
  'à les': 'aux',
  'a les': 'aux',
};

/** The nouns in the app that consist of one word, by their simplified form. */
const nouns = new Map(LANGUAGES.map((language) => [language, findNouns(language)]));

function findNouns(language: Language): ReadonlyMap<string, Word> {
  const found = new Map<string, Word>();
  for (const word of getVocabulary(language).values()) {
    for (const name of [word.name, word.definite ?? '']) {
      const [noun, ...others] = splitWords(name.replace(/^(?:les |le |la |l'|en |ei |et )/, ''));
      if (noun !== undefined && others.length === 0) found.set(simplify(noun), word);
    }
  }
  return found;
}

function getNoun(word: string): Word | undefined {
  return nouns.get(getLanguage())?.get(simplify(word));
}

/** What is wrong, and where one can check it. */
export interface Explanation {
  /** In English, with the words one is learning in «guillemets». */
  readonly text: string;
  readonly sources: readonly Reference[];
}

/** Explains what is wrong with an answer. Returns nothing when there is nothing wrong. */
export function explain(answer: string, solution: string): Explanation[] {
  const { changes } = compareWords(answer, solution);
  if (changes.length === 0) return [];
  if (hasSameWords(answer, solution)) {
    return [
      {
        text: 'All the words are right, but not the order.',
        sources: getLanguage() === 'nb' ? ['word-order'] : [],
      },
    ];
  }

  const words = splitWords(solution);
  // Something else altogether. To go through it word by word would not explain anything.
  const [only] = changes;
  if (changes.length === 1 && words.length > 2 && only?.expected.length === words.length) return [];

  const explanations = changes.flatMap((change) => explainChange(change, words));
  const unique = new Map(explanations.map((explanation) => [explanation.text, explanation]));
  return [...unique.values()].slice(0, MOST_EXPLANATIONS);
}

function hasSameWords(a: string, b: string): boolean {
  const sort = (text: string): string => splitWords(text).map(normalise).sort().join(' ');
  return sort(a) === sort(b);
}

function explainChange({ written, expected, position }: Change, solution: readonly string[]): Explanation[] {
  const from = written.join(' ');
  const to = expected.join(' ');

  const accents = explainAccents(from, to);
  if (accents) return [accents];
  if (getLanguage() === 'fr' && CONTRACTIONS[normalise(from)] === normalise(to)) {
    const [first, second] = written;
    return [
      {
        text: `«${first}» and «${second}» always melt together to «${to}».`,
        sources: ['contraction'],
      },
    ];
  }

  const explanations: Explanation[] = [];
  for (let i = 0; i < Math.max(written.length, expected.length); i++) {
    explanations.push(explainWord(written[i], expected[i], position + i, solution));
  }
  return explanations;
}

function explainWord(
  written: string | undefined,
  expected: string | undefined,
  position: number,
  solution: readonly string[],
): Explanation {
  if (expected === undefined) return { text: `«${written}» does not belong here.`, sources: [] };
  if (written === undefined) {
    const before = solution[position - 1];
    const place = before ? ` after «${before}»` : ' at the beginning';
    return { text: `«${expected}» is missing${place}.`, sources: [] };
  }
  return (
    explainAccents(written, expected) ??
    explainArticle(written, expected, solution[position + 1]) ??
    explainNoun(written, expected) ??
    explainSpelling(written, expected) ?? {
      text: `It should be «${expected}», not «${written}».`,
      sources: lookUp(expected),
    }
  );
}

/** The dictionary entry of a word. Short forms such as "l'" do not have one that helps. */
function lookUp(word: string): Reference[] {
  return word.endsWith("'") ? [] : [`word:${word.toLowerCase()}`];
}

function explainAccents(written: string, expected: string): Explanation | undefined {
  if (simplify(written) !== simplify(expected)) return undefined;

  const removeHyphens = (text: string): string => normalise(text).replaceAll('-', ' ');
  const letters = getLanguage() === 'fr' ? 'accents' : 'letters';
  return {
    text:
      removeHyphens(written) === removeHyphens(expected)
        ? `«${expected}» is written ${expected.includes('-') ? 'with' : 'without'} a hyphen.`
        : `Look at the ${letters}: «${written}» is written «${expected}».`,
    sources: expected.includes(' ') ? [] : lookUp(expected),
  };
}

function explainArticle(
  written: string,
  expected: string,
  next: string | undefined,
): Explanation | undefined {
  const { kinds, qualities } = articles[getLanguage()];
  const from = normalise(written);
  const to = normalise(expected);
  const isSameKind = kinds.some((kind) => kind.includes(from) && kind.includes(to));
  if (!isSameKind || next === undefined) return undefined;

  if (to === "l'" && qualities[from] !== 'plural') {
    return {
      text: `«${from}» becomes «l'» before a vowel sound: «l'${next}».`,
      sources: ['elision'],
    };
  }
  let quality = qualities[to];
  if (qualities[from] === 'plural') quality = 'singular';
  // An adjective can come before the noun, so the gender is only certain for a noun one knows.
  else if (quality !== 'plural' && !getNoun(next)) return undefined;
  return {
    text: `«${next}» is ${quality}, so it is «${to}», not «${from}».`,
    sources: getNoun(next)?.sources ?? lookUp(next),
  };
}

function explainNoun(written: string, expected: string): Explanation | undefined {
  const noun = getNoun(written);
  const other = getNoun(expected);
  if (!noun || !other || noun === other) return undefined;
  return {
    text: `«${written}» means “${noun.en}”. Here it is «${expected}».`,
    sources: [...noun.sources, ...other.sources],
  };
}

function explainSpelling(written: string, expected: string): Explanation | undefined {
  const from = simplify(written);
  const to = simplify(expected);
  let shared = 0;
  while (shared < Math.min(from.length, to.length) && from[shared] === to[shared]) shared++;

  if (shared < 3) return undefined;
  // "boulangrie" ends like "boulangerie", while "mange" and "mangent" are two forms of a verb.
  const isOtherForm = from.slice(-2) !== to.slice(-2);
  return {
    text: isOtherForm
      ? `Look at the ending: it should be «${expected}», not «${written}».`
      : `«${written}» is spelt «${expected}».`,
    sources: lookUp(expected),
  };
}
