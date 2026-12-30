import { afterEach, describe, expect, it, vi } from 'vitest';
import { LANGUAGES, setLanguage } from '../language';
import { getSources } from '../sources';
import { getWord, WORD_IDS } from '../vocabulary';
import { createQuestion, LEVELS, pickQuestions } from './question';
import { expandAlternatives } from './sentences';

const ids = WORD_IDS;

const simplify = (text: string): string =>
  text.toLowerCase().replaceAll('œ', 'oe').normalize('NFD').replace(/\p{Diacritic}/gu, '');

describe('expandAlternatives', () => {
  it('leaves a sentence without alternatives alone', () => {
    expect(expandAlternatives('Le chat dort.')).toEqual(['Le chat dort.']);
  });

  it('writes out every combination', () => {
    expect(expandAlternatives('[Ils|Elles] ont [fini|terminé].')).toEqual([
      'Ils ont fini.',
      'Ils ont terminé.',
      'Elles ont fini.',
      'Elles ont terminé.',
    ]);
  });
});

describe('sentences', () => {
  afterEach(() => setLanguage('fr'));

  it.each(ids)('use the name of the object: %s', (id) => {
    // Without the article, and without the ending that changes in the plural.
    const name = simplify(getWord(id).name).replace(/^(les? |la |l')/, '').split(/[ -]/)[0] ?? '';
    const stem = name.replace(/[sx]$/, '');

    for (const level of [2, 3] as const) {
      const [solution] = createQuestion(id, level).solutions;
      expect(simplify(solution)).toMatch(new RegExp(`\\b${stem}`));
    }
  });

  it.each(ids)('use the name of the object in Norwegian: %s', (id) => {
    setLanguage('nb');
    const { name, definite = '', also } = getWord(id);
    // The first letters are the same in nearly every form: "en potet", "poteten" and "poteter".
    const stems = [name, definite, ...also].map((form) =>
      simplify(form.replace(/^(en|ei|et) /, '')).slice(0, 3),
    );
    if (id === 'canard') stems.push('ender', 'endene');
    for (const level of [2, 3] as const) {
      const [solution] = createQuestion(id, level).solutions;
      expect(stems.some((stem) => simplify(solution).includes(stem)), solution).toBe(true);
    }
  });

  it.each(LANGUAGES)('are complete and have sources (%s)', (language) => {
    setLanguage(language);
    const complete = /^\p{Lu}[^[\]|{};]*[.?]$/u;
    for (const level of [2, 3] as const) {
      for (const { prompt, solutions, sources } of ids.map((id) => createQuestion(id, level))) {
        for (const text of [prompt, ...solutions]) expect(text).toMatch(complete);
        expect(getSources(sources).length).toBeGreaterThan(1);
      }
    }
  });
});

describe('pickQuestions', () => {
  it.each(LEVELS)('picks ten different objects on level %i', (level) => {
    const picked = pickQuestions(ids, level).map(({ id }) => id);
    expect(new Set(picked).size).toBe(10);
    expect(picked).toEqual(ids.filter((id) => picked.includes(id)));
  });

  afterEach(() => vi.restoreAllMocks());

  it('prefers what went wrong the last time', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const some = ids.slice(0, 20);
    const lastGrades = new Map(some.map((id, index) => [id, index < 10 ? 'correct' : 'wrong'] as const));
    expect(pickQuestions(some, 1, lastGrades).map(({ id }) => id)).toEqual(some.slice(10));
  });
});
