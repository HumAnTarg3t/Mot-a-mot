import { getLanguage, type Language } from '../language';
import { shuffle } from '../random';
import type { Reference } from '../sources';
import { createSolutions, type PracticeQuestion, type Topic } from './topic';

const ENGLISH = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const weekdays: Readonly<Record<Language, readonly string[]>> = {
  fr: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  nb: ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag', 'søndag'],
};

interface Phrases {
  /** "On Monday", about a single day. */
  readonly once: (day: string) => readonly string[];
  /** "On Mondays", about every week. */
  readonly always: (day: string) => readonly string[];
  readonly onceRule: (day: string) => string;
  readonly alwaysRule: (day: string) => string;
  readonly smallLetter: string;
  readonly sources: readonly [Reference, ...Reference[]];
}

const phrases: Readonly<Record<Language, Phrases>> = {
  fr: {
    once: (day) => [day],
    always: (day) => [`le ${day}`, `tous les ${day}s`, `les ${day}s`, `chaque ${day}`],
    onceRule: (day) => `About a single day there is no word for “on”: «${day}».`,
    alwaysRule: (day) => `About every week it is «le ${day}» or «tous les ${day}s». The days take «-s» in the plural.`,
    smallLetter: 'The days are written with a small letter in French.',
    sources: ['weekdays'],
  },
  nb: {
    once: (day) => [`på ${day}`],
    always: (day) => [`på ${day}er`, `hver ${day}`, `om ${day}en`, `på ${day}ene`],
    onceRule: (day) => `“On” is «på» with days: «på ${day}».`,
    alwaysRule: (day) => `About every week it is «på ${day}er» or «hver ${day}».`,
    smallLetter: 'The days are written with a small letter in Norwegian.',
    sources: ['time'],
  },
};

export function createWeekdayTopic(): Topic {
  const language = getLanguage();
  const days = weekdays[language];
  const { once, always, sources } = phrases[language];
  const [first = ''] = days;
  return {
    title: 'Weekdays',
    description: 'The days of the week, what comes before and after, and “on Mondays”.',
    settings: [],
    lesson: {
      text: `${phrases[language].smallLetter} The week starts on «${first}».`,
      examples: [
        ...days.map((day, index) => [day, ENGLISH[index] ?? ''] as const),
        [once(first)[0] ?? '', 'on Monday (one day)'],
        [always(first).slice(0, 2).join(' / '), 'on Mondays (every week)'],
      ],
      sources: [...sources, `word:${first}`],
    },
    createQuestions: (count) => shuffle(createAll()).slice(0, count),
  };
}

/** Every question there is. */
export function createAll(): PracticeQuestion[] {
  const language = getLanguage();
  const days = weekdays[language];
  const { once, always, onceRule, alwaysRule, smallLetter, sources } = phrases[language];
  return days.flatMap((day, index): PracticeQuestion[] => {
    const en = ENGLISH[index] ?? '';
    const at = (distance: number): string => days[(index + distance + 7) % 7] ?? '';
    const own: Reference[] = [`word:${day}`, ...sources];
    const order = `The order is ${[-1, 0, 1].map((distance) => `«${at(distance)}»`).join(', ')}.`;
    const ask = (question: string, answer: string, why = order): PracticeQuestion => ({
      prompt: question,
      cue: 'Write the day',
      solutions: createSolutions([answer]),
      why,
      sources: [`word:${answer}`, ...sources],
    });
    return [
      { prompt: en, cue: 'Write the day', solutions: createSolutions([day]), why: `“${en}” is «${day}». ${smallLetter}`, sources: own },
      ask(`Which day comes after ${day}?`, at(1)),
      ask(`Which day comes before ${day}?`, at(-1)),
      ask(`Today is ${day}. Which day is it the day after tomorrow?`, at(2), `Tomorrow is «${at(1)}», and the day after that is «${at(2)}».`),
      { prompt: `on ${en} (this week)`, cue: 'About a single day', solutions: createSolutions(once(day)), why: onceRule(day), sources: own },
      { prompt: `on ${en}s (every week)`, cue: 'About something that is repeated', solutions: createSolutions(always(day)), why: alwaysRule(day), sources: own },
    ];
  });
}
