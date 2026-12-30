interface LanguageRules {
  /** In English. */
  readonly name: string;
  /** The letters in the answers that are missing from many keyboards. */
  readonly letters: readonly string[];
  /** An article at the start of a name that has been simplified. */
  readonly article: RegExp;
  /** How to answer when one is asked for the name of something. */
  readonly nameCue: string;
  readonly congratulations: string;
}

/** The languages one can learn. The keys are also used as `lang` in the page. */
export const languages = {
  fr: {
    name: 'French',
    letters: ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù', 'œ'],
    article: /^(?:les?|la|une?|des|l') /,
    nameCue: "with le, la, l' or les",
    congratulations: 'Félicitations !',
  },
  nb: {
    name: 'Norwegian',
    letters: ['æ', 'ø', 'å', 'é'],
    article: /^(?:en|ei|et|den|det|de) /,
    nameCue: 'with en, ei or et if it has one',
    congratulations: 'Gratulerer!',
  },
} as const satisfies Record<string, LanguageRules>;

export type Language = keyof typeof languages;
export const LANGUAGES = Object.keys(languages) as Language[];

const KEY = 'mot-a-mot.language';
const DEFAULT: Language = 'fr';

let current = load();
const handlers = new Set<() => void>();

export function getLanguage(): Language {
  return current;
}

export function getRules(): LanguageRules {
  return languages[current];
}

export function setLanguage(language: Language): void {
  if (language === current) return;

  current = language;
  try {
    localStorage.setItem(KEY, language);
  } catch {
    // Without storage the choice only lasts until the page is reloaded.
  }
  for (const handler of handlers) handler();
}

export function onLanguageChange(handler: () => void): void {
  handlers.add(handler);
}

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && Object.hasOwn(languages, value);
}

function load(): Language {
  try {
    const stored = localStorage.getItem(KEY);
    return isLanguage(stored) ? stored : DEFAULT;
  } catch {
    return DEFAULT;
  }
}
