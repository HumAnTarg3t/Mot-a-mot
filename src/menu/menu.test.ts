import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguage } from '../language';
import { loadPracticeResults } from '../practice/results';
import type { MenuPage } from '../route';
import { exportData, importData } from '../transfer';
import { createMenuPage } from './menu-page';

function find<T extends Element = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Could not find ${selector}`);
  return element;
}

function click(label: string): void {
  const match = [...document.querySelectorAll('button')].find((b) => b.textContent === label);
  if (!match) throw new Error(`Could not find the button "${label}"`);
  match.click();
}

function open(name?: MenuPage): void {
  const { page, onMounted } = createMenuPage({ mode: 'menu', ...(name && { page: name }) });
  document.body.replaceChildren(page);
  onMounted?.();
}

function search(text: string): void {
  const input = find<HTMLInputElement>('.search input');
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

beforeEach(() => localStorage.clear());
afterEach(() => setLanguage('fr'));

describe('the menu', () => {
  it('leads to the lists and to what one can practise', () => {
    open();
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.stage-card')];
    expect(links.map(({ hash }) => hash)).toEqual([
      '#/menu/words',
      '#/menu/verbs',
      '#/menu/numbers',
      '#/menu/weekdays',
      '#/menu/placement',
      '#/menu/conjugation',
    ]);
  });
});

describe('the vocabulary list', () => {
  it('finds words in both languages, without accents', () => {
    open('words');
    expect(document.querySelectorAll('.list')).toHaveLength(9);
    search('canape');
    expect(find('.search [role="status"]').textContent).toBe('1 word');
    expect(find('.words tbody tr').textContent).toContain('le canapé');
    search('sofa');
    expect(find('.words tbody tr').textContent).toContain('le canapé');
    search('xyz');
    expect(document.querySelectorAll('.list')).toHaveLength(0);
  });

  it('shows the endings and the source in Norwegian', () => {
    setLanguage('nb');
    open('words');
    search('ei seng');
    expect(find('.words__definite').textContent).toBe('senga / sengen');
    expect(find<HTMLAnchorElement>('.words a').href).toBe('https://ordbokene.no/nob/bm/seng');
  });
});

describe('the verb list', () => {
  it('can be searched and filtered', () => {
    open('verbs');
    const all = document.querySelectorAll('.list').length;
    click('Irregular');
    const irregular = document.querySelectorAll('.list').length;
    click('Regular');
    expect(document.querySelectorAll('.list').length + irregular).toBe(all);
    click('All');
    search('to eat');
    expect(document.querySelectorAll('.list')).toHaveLength(1);
  });

  it('shows every form of a verb when one opens it', () => {
    open('verbs');
    search('manger');
    const entry = find<HTMLDetailsElement>('.list');
    expect(entry.textContent).not.toContain('mangeons');
    entry.open = true;
    entry.dispatchEvent(new Event('toggle'));
    for (const form of ['mangeons', 'ai mangé', 'mangerai', 'mangeât', 'en mangeant']) {
      expect(entry.textContent).toContain(form);
    }
    expect(find<HTMLAnchorElement>('.verb .sources a').href).toContain('Conjugaison');
  });
});

describe('practice', () => {
  function answer(text: string): void {
    find<HTMLInputElement>('.answer__input').value = text;
    find('.answer').dispatchEvent(new Event('submit', { cancelable: true }));
  }

  it('gives points, saves the result and lets one repeat the mistakes', () => {
    open('weekdays');
    click('Start');
    for (let i = 0; i < 10; i++) {
      expect(find('.stage__count').textContent).toBe(`Question ${i + 1} of 10`);
      answer('machin');
      expect(find('.stage__panel').textContent).toContain('Not right yet');
      click(i < 9 ? 'Next' : 'See the result');
    }
    expect(find('.stage__panel h2').textContent).toBe('0/10 points');
    expect(loadPracticeResults()).toMatchObject([{ topic: 'weekdays', language: 'fr', points: 0, total: 10 }]);

    click('Practise the mistakes');
    for (let i = 0; i < 10; i++) {
      click('I don’t know');
      const solution = find('.stage__prompt[lang]').textContent;
      expect(solution).toBeTruthy();
      click(i < 9 ? 'Next' : 'See the result');
    }
    // Only the first round counts.
    expect(loadPracticeResults()).toHaveLength(1);

    const file = exportData();
    localStorage.clear();
    expect(importData(file).message).toBe('Added 1 practice result.');
    open();
    expect(document.body.textContent).toContain('Best: 0/10');
  });

  it('remembers what one has chosen, and keeps at least one tense', () => {
    open('conjugation');
    const press = (label: string): string | null | undefined => {
      click(label);
      return [...document.querySelectorAll('button')].find((b) => b.textContent === label)?.getAttribute('aria-pressed');
    };
    for (const label of ['présent', 'passé composé', 'imparfait']) expect(press(label)).toBe('false');
    expect(press('futur simple')).toBe('true');
    open('conjugation');
    click('Start');
    expect(find('.stage__prompt').textContent).toContain('futur simple');
  });
});
