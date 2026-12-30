import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguage } from '../language';
import {
  findBest,
  findLastGrades,
  importResults,
  loadCurrentResults,
  loadResults,
  saveResult,
  type Result,
} from './results';

const first: Result = {
  finishedAt: '2026-12-30T10:00:00.000Z',
  place: 'maison',
  level: 1,
  points: 7.5,
  total: 10,
};
const second: Result = { ...first, finishedAt: '2026-12-31T10:00:00.000Z', points: 6 };

beforeEach(() => localStorage.clear());

describe('results', () => {
  it('are kept apart for each language', () => {
    saveResult(first);
    saveResult({ ...second, language: 'nb' });
    expect(loadResults()).toHaveLength(2);
    // Results from before one could choose a language are in French.
    expect(loadCurrentResults()).toEqual([first]);
    setLanguage('nb');
    expect(loadCurrentResults()).toEqual([{ ...second, language: 'nb' }]);
    setLanguage('fr');
  });

  it('are kept, with the newest first', () => {
    saveResult(first);
    saveResult(second);
    expect(loadResults()).toEqual([second, first]);
  });

  it('finds the best result for a place and level', () => {
    const results = [second, first, { ...first, level: 2 as const, points: 9 }];
    expect(findBest(results, 'maison', 1)).toBe(first);
    expect(findBest(results, 'quartier', 1)).toBeUndefined();
  });

  it('finds how each word went the last time at a level', () => {
    const results: Result[] = [
      { ...second, grades: { chat: 'correct' } },
      { ...second, level: 2, grades: { lit: 'wrong' } },
      { ...first, grades: { chat: 'wrong', lampe: 'almost' } },
    ];
    expect([...findLastGrades(results, 1)]).toEqual([
      ['chat', 'correct'],
      ['lampe', 'almost'],
    ]);
  });

  it('adds results from another browser, without duplicates', () => {
    saveResult(second);
    expect(importResults([first, second, { ...first, points: 11 }])).toBe(1);
    expect(importResults([first])).toBe(0);
    expect(importResults(undefined)).toBe(0);
    expect(loadResults()).toEqual([second, first]);
  });

  it('ignores stored data it does not understand', () => {
    localStorage.setItem('mot-a-mot.results', 'not json');
    expect(loadResults()).toEqual([]);

    localStorage.setItem('mot-a-mot.results', JSON.stringify([{ ...first, place: 'moon' }, null, first]));
    expect(loadResults()).toEqual([first]);
  });

  it('reports when the browser refuses to store anything', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Full', 'QuotaExceededError');
    });
    expect(saveResult(first)).toBe(false);
    setItem.mockRestore();
  });
});
