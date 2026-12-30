import { getLanguage, type Language } from '../language';
import { createFrenchVerb } from './french';
import { frenchVerbs } from './french-verbs';
import { createNorwegianVerbs } from './norwegian';
import type { Verb } from './verb';

export type { Mood, Tense, Verb, VerbForm } from './verb';

const verbs = new Map<Language, readonly Verb[]>();

/** Every verb in the language one is learning, in alphabetical order. */
export function getVerbs(): readonly Verb[] {
  const language = getLanguage();
  let list = verbs.get(language);
  if (!list) {
    const created =
      language === 'fr'
        ? Object.entries(frenchVerbs).map(([key, verb]) => createFrenchVerb(key, verb))
        : createNorwegianVerbs();
    const collator = new Intl.Collator(language);
    list = created.sort((a, b) => collator.compare(getSortKey(a), getSortKey(b)));
    verbs.set(language, list);
  }
  return list;
}

/** "se lever" is found under L, and "å spise" under S. */
function getSortKey({ infinitive }: Verb): string {
  return infinitive.replace(/^(?:se |s'|å )/, '');
}
