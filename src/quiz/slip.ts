import { getLanguage, LANGUAGES, type Language } from '../language';
import { getVocabulary } from '../vocabulary';
import { countDifferences, simplify } from './text';

interface SlipRules {
  /** Articles and short words. Leaving one out, or adding one, is a slip. */
  readonly optional: string;
  /** Mixing up two words in the same group is a slip. Everything is written without accents. */
  readonly groups: readonly string[];
  /** The endings of nouns in the plural, and for "the". */
  readonly endings: RegExp;
}

const rules: Readonly<Record<Language, SlipRules>> = {
  fr: {
    optional: "le la les l' un une des du de d' au aux a en dans chez",
    groups: [
      'mon ma mes',
      'ton ta tes',
      'son sa ses',
      'ce cet cette ces',
      "je j'",
      "ne n'",
      'il ils',
      'elle elles',
      // "Elle a allée" for "Elle est allée"
      'ai as a avons avez ont suis es est sommes etes sont',
    ],
    endings: /[sx]$/,
  },
  nb: {
    optional: 'en ei et den det de a at som i pa til av',
    groups: [
      'min mi mitt mine',
      'din di ditt dine',
      'sin si sitt sine hans hennes',
      'var vart vare',
      'denne dette disse',
      'noe noen',
      'han ham',
      'de dem',
      'da nar',
      // "Hun er spist" for "Hun har spist"
      'har er',
      'hadde var',
      'ble blir',
    ],
    endings: /(?:ene|en|et|er|a|e)$/,
  },
};

const wordGroups = new Map(
  LANGUAGES.map((language) => {
    const { optional, groups } = rules[language];
    return [language, [optional, ...groups].map((group) => new Set(group.split(' ')))];
  }),
);

const nouns = new Map(
  LANGUAGES.map((language) => {
    const names = [...getVocabulary(language).values()].map(({ name }) => simplify(name));
    return [language, new Set(names.flatMap((name) => name.split(' ')).map((word) => removeEnding(word, language)))];
  }),
);

/**
 * Whether two simplified sentences differ by at most one slip: a mistake in the grammar or the
 * spelling of a single word. Another word altogether, such as "chien" for "chat", is not a slip.
 */
export function differByOneSlip(answer: readonly string[], solution: readonly string[]): boolean {
  let start = 0;
  while (start < answer.length && start < solution.length && answer[start] === solution[start]) {
    start++;
  }
  let end = 0;
  while (
    end < Math.min(answer.length, solution.length) - start &&
    answer.at(-1 - end) === solution.at(-1 - end)
  ) {
    end++;
  }
  const written = answer.slice(start, answer.length - end);
  const expected = solution.slice(start, solution.length - end);
  if (written.length > 1 || expected.length > 1) return false;
  return isSlip(written[0], expected[0]);
}

function isSlip(written: string | undefined, expected: string | undefined): boolean {
  const groups = wordGroups.get(getLanguage()) ?? [];
  if (written === undefined || expected === undefined) {
    const word = written ?? expected;
    return word === undefined || groups[0]?.has(word) === true;
  }
  return groups.some((group) => group.has(written) && group.has(expected)) || isMisspelt(written, expected);
}

/** "sorti" for "sortie" and "mange" for "mangent", but not "bain" for "pain". */
function isMisspelt(written: string, expected: string): boolean {
  const length = Math.max(written.length, expected.length);
  if (length < 4) return false;

  const noun = removeEnding(written);
  if (nouns.get(getLanguage())?.has(noun) && noun !== removeEnding(expected)) return false;
  return countDifferences([...written], [...expected]) <= Math.max(1, Math.floor(length / 3));
}

function removeEnding(word: string, language = getLanguage()): string {
  return word.replace(rules[language].endings, '');
}
