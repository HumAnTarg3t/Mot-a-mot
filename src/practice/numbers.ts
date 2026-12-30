import { getLanguage } from '../language';
import { pick, pickNumber } from '../random';
import type { Reference } from '../sources';
import { LARGEST, spellFrench, spellNorwegian } from './spell-number';
import { collect, createSolutions, type Choices, type PracticeQuestion, type Topic } from './topic';

/** With a space between the thousands, as is usual in both languages. */
export function formatNumber(n: number): string {
  return String(n).replaceAll(/\B(?=(?:\d{3})+$)/g, '\u00a0');
}

function spell(n: number): string[] {
  return getLanguage() === 'fr' ? spellFrench(n) : spellNorwegian(n);
}

export function createNumberTopic(): Topic {
  const isFrench = getLanguage() === 'fr';
  return {
    title: 'Numbers',
    description: 'Write numbers in words, and words as numbers.',
    settings: [
      {
        id: 'range',
        label: 'How large',
        options: [
          ['20', '0 to 20'],
          ['100', '0 to 100'],
          ['1000', '0 to 1000'],
          [String(LARGEST), 'Up to 999 999'],
        ],
        initial: ['100'],
      },
      {
        id: 'direction',
        label: 'What to write',
        options: [
          ['both', 'Both'],
          ['words', 'Words'],
          ['digits', 'Digits'],
        ],
        initial: ['both'],
      },
    ],
    lesson: {
      text: isFrench
        ? 'From 70 to 99 one counts on from 60 and from 80: 75 is «soixante-quinze» (60 + 15), and 92 is «quatre-vingt-douze» (4 × 20 + 12). «Vingt» and «cent» take «-s» when they are multiplied and nothing follows. «Mille» never does.'
        : 'The tens come first, and the number is one word below a hundred: «tjueen». Above a hundred there is an «og» before the last part: «hundre og en». Hundreds and thousands are words of their own.',
      examples: [0, 7, 14, 17, 21, 40, 70, 71, 80, 81, 90, 99, 100, 101, 200, 1000, 2345].map(
        (n) => [spell(n)[0] ?? '', formatNumber(n)] as const,
      ),
      sources: isFrench ? ['numbers', 'word:septante', 'word:nonante'] : ['numbers'],
    },
    createQuestions,
  };
}

function createQuestions(count: number, choices: Choices): PracticeQuestion[] {
  const largest = Number(choices.range?.[0] ?? 100);
  const [direction = 'both'] = choices.direction ?? [];
  const asked = new Set<number>();
  return collect(count, () => {
    let n = pickSize(largest);
    for (let attempt = 0; asked.has(n) && attempt < 20; attempt++) n = pickSize(largest);
    asked.add(n);
    const writesWords = direction === 'both' ? pick([true, false]) : direction === 'words';
    return createNumberQuestion(n, writesWords);
  });
}

/** Among large numbers nearly all are long, so the length is chosen first. */
function pickSize(largest: number): number {
  if (largest <= 100) return pickNumber(0, largest);
  if (largest <= 1000) return pick([true, true, false]) ? pickNumber(100, 1000) : pick([2, 3, 5, 8, 9]) * 100;
  const start = pickNumber(1, 999) * 1000;
  return pick([start, start + pickNumber(1, 99), pickNumber(1000, 9999), pickNumber(1000, largest)]);
}

export function createNumberQuestion(n: number, writesWords: boolean): PracticeQuestion {
  const spellings = spell(n);
  const [usual = ''] = spellings;
  const why = explainNumber(n, usual);
  const sources: Reference[] = ['numbers', ...getEntries(n)];
  return writesWords
    ? { prompt: formatNumber(n), cue: 'Write it in words', solutions: createSolutions(spellings), why, sources }
    : {
        prompt: usual,
        isForeign: true,
        cue: 'Write it with digits',
        solutions: createSolutions([formatNumber(n), String(n)]),
        why,
        sources,
      };
}

/** The dictionary has the numbers that consist of one word, and the short names for 70 and 90. */
function getEntries(n: number): Reference[] {
  const [word = ''] = spell(n);
  const rest = n % 100;
  if (getLanguage() === 'nb') return n <= 20 || (n < 100 && n % 10 === 0) ? [`word:${word}`] : [];
  if (rest >= 70 && rest !== 80) {
    if (rest < 80) return ['word:septante'];
    if (rest >= 90) return ['word:nonante'];
  }
  return /^\p{L}+$/u.test(word) ? [`word:${word}`] : [];
}

function explainNumber(n: number, usual: string): string {
  return getLanguage() === 'fr' ? explainFrench(n, usual) : explainNorwegian(n, usual);
}

function explainFrench(n: number, usual: string): string {
  const start = `${formatNumber(n)} is «${usual}».`;
  const rest = n % 100;
  const rules: string[] = [];
  if (rest === 80) {
    rules.push('80 is 4 × 20, and «quatre-vingts» has an «-s» because nothing follows.');
  } else if (rest > 80) {
    rules.push(`${rest} is 4 × 20 + ${rest - 80}. There is no «-s» in «quatre-vingt» when a number follows, and no «et».`);
  } else if (rest >= 70) {
    rules.push(`${rest} is 60 + ${rest - 60}, so one counts on from «soixante».${rest === 71 ? ' There is an «et» before «onze».' : ''}`);
  } else if (rest > 20 && rest % 10 === 1) {
    rules.push('There is an «et» before «un» in 21, 31, 41, 51 and 61.');
  } else if (rest > 16 && rest % 10 !== 0) {
    rules.push('There is a hyphen between the tens and the units.');
  }
  const hundreds = Math.floor((n % 1000) / 100);
  if (hundreds > 1) {
    rules.push(
      rest === 0
        ? '«Cents» has an «-s» because it is multiplied and nothing follows.'
        : '«Cent» has no «-s» when another number follows.',
    );
  }
  if (n >= 1000) rules.push('«Mille» never takes an «-s», and one does not say “one” before it.');
  if (rest >= 70 && rest < 80) rules.push('In Switzerland and Belgium one says «septante».');
  if (rest >= 90) rules.push('In Switzerland and Belgium one says «nonante».');
  if (rules.length === 0 && n <= 16) rules.push('The numbers up to 16 have names of their own.');
  return [start, ...rules].join(' ');
}

function explainNorwegian(n: number, usual: string): string {
  const start = `${formatNumber(n)} is «${usual}».`;
  const rest = n % 100;
  const rules: string[] = [];
  if (n > 100 && rest > 0) rules.push('There is an «og» before the last part, when it is below a hundred.');
  if (rest > 20 && rest % 10 !== 0) rules.push('The tens come before the units, in one word.');
  if (n >= 200) rules.push('«Hundre» and «tusen» do not change when there are several.');
  if (rest % 10 === 7 && rest !== 17) rules.push('«Sju» can also be written «syv».');
  if (rules.length === 0 && n <= 20) rules.push('The numbers up to 20 have names of their own.');
  return [start, ...rules].join(' ');
}
