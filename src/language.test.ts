import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getLanguage, onLanguageChange, setLanguage } from './language';

beforeEach(() => localStorage.clear());
afterEach(() => setLanguage('fr'));

describe('the language one is learning', () => {
  it('is French to begin with', () => {
    expect(getLanguage()).toBe('fr');
  });

  it('is remembered', async () => {
    setLanguage('nb');
    vi.resetModules();
    const { getLanguage: getStored } = await import('./language');
    expect(getStored()).toBe('nb');
  });

  it('tells when it changes, and only then', () => {
    const handler = vi.fn();
    onLanguageChange(handler);
    setLanguage('fr');
    expect(handler).not.toHaveBeenCalled();
    setLanguage('nb');
    expect(handler).toHaveBeenCalledOnce();
  });

  it('ignores a stored language it does not know', async () => {
    localStorage.setItem('mot-a-mot.language', 'toString');
    vi.resetModules();
    const { getLanguage: getStored } = await import('./language');
    expect(getStored()).toBe('fr');
  });
});
