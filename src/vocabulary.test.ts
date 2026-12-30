import { afterEach, describe, expect, it } from 'vitest';
import { LANGUAGES, setLanguage } from './language';
import { places, type Place } from './places';
import { getSources } from './sources';
import { getVocabulary, isWordId, WORD_IDS } from './vocabulary';

const allPlaces: Place[] = Object.values(places);

const drawings = allPlaces.flatMap((place) =>
  place.kind === 'map' ? [place.svg] : place.sections.map(({ svg }) => svg),
);
const drawnIds = drawings.flatMap((svg) =>
  [...svg.matchAll(/data-word="([^"]+)"/g)].map((match) => match[1]),
);

afterEach(() => setLanguage('fr'));

describe('the French vocabulary', () => {
  it.each([...getVocabulary('fr')])('%s has an article matching its gender and number', (_id, word) => {
    const article = /^(les |le |la |l')/.exec(word.name)?.[1];

    if (word.plural) expect(article).toBe('les ');
    else if (article !== "l'") expect(article).toBe(word.gender === 'm' ? 'le ' : 'la ');
  });
});

describe('the Norwegian vocabulary', () => {
  it.each([...getVocabulary('nb')])('%s has an article and an ending matching its gender', (_id, word) => {
    const article = /^(en|ei|et) /.exec(word.name)?.[1];
    // Plurals and what one does not count have no article.
    if (word.plural) expect(article).toBeUndefined();
    else if (article === 'ei') expect(word.gender).toBe('mf');
    else if (article === 'et') expect(word.gender).toBe('n');
    else if (article === 'en') expect(['m', 'mf']).toContain(word.gender);

    const endings = { m: /n$/, f: /a$/, mf: /(?:n|a)$/, n: /t$/ };
    // Only the first word has the ending in "kartet over Frankrike".
    expect(word.definite?.split(/ (?:med|over) /)[0]).toMatch(word.plural ? /(?:ne|na|a)$/ : endings[word.gender]);
  });

  it('accepts a feminine noun as masculine too, and with “the”', () => {
    expect(getVocabulary('nb').get('lit')?.accepted).toEqual(
      expect.arrayContaining(['ei seng', 'en seng', 'senga', 'sengen']),
    );
  });
});

describe('the drawings', () => {
  it('have a word for everything', () => {
    expect(drawnIds.filter((id) => !isWordId(id))).toEqual([]);
  });

  it('show every word', () => {
    const headings = allPlaces.flatMap((place) =>
      place.kind === 'building' ? place.sections.map(({ id }) => id) : [],
    );
    const used = new Set<string | undefined>([...drawnIds, ...headings, ...Object.keys(places)]);
    expect(WORD_IDS.filter((id) => !used.has(id))).toEqual([]);
  });

  it('do not give answers away', () => {
    expect(drawings.filter((svg) => svg.includes('<text'))).toEqual([]);
  });
});

describe('the sources', () => {
  it.each(LANGUAGES)('exist for every word (%s)', (language) => {
    setLanguage(language);
    for (const { sources } of getVocabulary().values()) {
      const pages = getSources(sources);
      expect(pages.length).toBeGreaterThan(0);
      for (const { url } of pages) expect(url).toMatch(/^https:\/\/[^\s"]+$/);
    }
  });
});

describe('isWordId', () => {
  it('rejects unknown keys', () => {
    expect(isWordId('does-not-exist')).toBe(false);
    expect(isWordId('toString')).toBe(false);
    expect(isWordId(undefined)).toBe(false);
  });
});
