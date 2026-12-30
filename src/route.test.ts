import { describe, expect, it } from 'vitest';
import { formatRoute, parseRoute } from './route';

describe('routes', () => {
  it('starts in the neighbourhood in exploration mode', () => {
    expect(parseRoute('')).toEqual({ place: 'quartier', mode: 'explore' });
  });

  it('falls back to the neighbourhood for unknown places', () => {
    expect(parseRoute('#/toString')).toEqual({ place: 'quartier', mode: 'explore' });
  });

  it.each(['#/quartier', '#/maison', '#/supermarche/quiz', '#/game', '#/game/a1-1'])('reads back %s', (hash) => {
    expect(formatRoute(parseRoute(hash))).toBe(hash);
  });
});

describe('the menu', () => {
  it.each(['#/menu', '#/menu/words', '#/menu/conjugation'])('reads and writes %s', (hash) => {
    expect(formatRoute(parseRoute(hash))).toBe(hash);
  });

  it('shows everything when the page does not exist', () => {
    expect(parseRoute('#/menu/unknown')).toEqual({ mode: 'menu' });
  });
});
