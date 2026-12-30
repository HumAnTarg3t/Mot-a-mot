import { getLanguage, type Language } from '../language';
import { frenchTopics, type FrenchTopic } from './french';
import { norwegianTopics, type NorwegianTopic } from './norwegian';
import type { Source } from './source';

export type { Source } from './source';

/**
 * Something one can look up: a topic in the grammar, an entry in a dictionary ("word:lampe"), the
 * forms of a verb ("verb:manger") or an article ("wiki:Sva" and "snl:petanque").
 */
export type Reference =
  | FrenchTopic
  | NorwegianTopic
  | `word:${string}`
  | `verb:${string}`
  | `wiki:${string}`
  | `snl:${string}`;

const topics: Readonly<Record<Language, Readonly<Record<string, readonly Source[]>>>> = {
  fr: frenchTopics,
  nb: norwegianTopics,
};

/** The pages behind the references, for the language one is learning. Each page comes once. */
export function getSources(references: readonly Reference[]): Source[] {
  const sources = references.flatMap(findSources);
  return [...new Map(sources.map((source) => [source.url + source.title, source])).values()];
}

function findSources(reference: Reference): readonly Source[] {
  const [, kind, entry] = /^(word|verb|wiki|snl):(.+)$/.exec(reference) ?? [];
  if (kind === undefined || entry === undefined) {
    const found = topics[getLanguage()][reference];
    if (!found) throw new Error(`There is no source for "${reference}"`);
    return found;
  }
  return [createEntry(kind, entry)];
}

function createEntry(kind: string, entry: string): Source {
  const isFrench = getLanguage() === 'fr';
  if (kind === 'snl') {
    return { title: entry.replaceAll('_', ' '), publisher: 'Store norske leksikon', url: `https://snl.no/${encodeURIComponent(entry)}` };
  }
  if (kind === 'wiki') {
    return { title: entry, publisher: 'Wikipedia', url: `https://${isFrench ? 'fr' : 'no'}.wikipedia.org/wiki/${encodeURIComponent(entry)}` };
  }
  // Without the article of the noun, and with the apostrophe that Wiktionnaire uses.
  const page = encodeURIComponent(entry.replaceAll("'", '’'));
  if (!isFrench) {
    return { title: entry, publisher: 'Bokmålsordboka', url: `https://ordbokene.no/nob/bm/${page}` };
  }
  return kind === 'verb'
    ? {
        title: `Conjugaison de ${entry}`,
        publisher: 'Wiktionnaire',
        url: `https://fr.wiktionary.org/wiki/Conjugaison:fran%C3%A7ais/${page}`,
      }
    : { title: entry, publisher: 'Wiktionnaire', url: `https://fr.wiktionary.org/wiki/${page}` };
}
