import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguage } from '../language';
import { getWord, type WordId } from '../vocabulary';
import { createGamePage } from './game-page';
import { loadProgress, saveCompleted, saveSolved } from './progress';
import { createExercises } from './run';
import type { WritingStage } from './stage';
import { stages } from './stages';

const own = stages.fr;
const [first, second] = own;
if (first?.kind !== 'name' || second?.kind !== 'write') throw new Error('The first stages have changed');
const naming = first;
const writing: WritingStage = second;

function find<T extends Element = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Could not find ${selector}`);
  return element;
}

const panel = () => find('.stage__panel');

function click(label: string): void {
  const match = [...document.querySelectorAll('button')].find((b) => b.textContent === label);
  if (!match) throw new Error(`Could not find the button "${label}"`);
  match.click();
}

function open(stage?: string): void {
  const { page, onMounted } = createGamePage(
    { mode: 'game', ...(stage && { stage }) },
    new AbortController().signal,
  );
  document.body.replaceChildren(page);
  onMounted?.();
}

function answer(text: string): void {
  find<HTMLInputElement>('.answer__input').value = text;
  find('.answer').dispatchEvent(new Event('submit', { cancelable: true }));
}

const getCurrent = () => find('.is-current').dataset.word as WordId;

beforeEach(() => localStorage.clear());

describe('the list of levels', () => {
  it('has every level open from the start', () => {
    open();
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.stage-groups a')];
    expect(links.map(({ hash }) => hash)).toEqual(own.map(({ id }) => `#/game/${id}`));
    open(own.at(-1)?.id);
    expect(document.querySelectorAll('.stage__panel')).toHaveLength(1);
  });

  it('points out the next level when one is completed', () => {
    saveCompleted(naming.id);
    open();
    expect(find('.stage-card').textContent).toContain('Completed');
    expect(find('.stage-groups h2').textContent).toContain('1 of 9 completed');
    expect(find<HTMLAnchorElement>('.stage-card.is-next').hash).toBe(`#/game/${writing.id}`);
  });

  it('is shown instead of a level that does not exist', () => {
    open('unknown');
    expect(document.querySelectorAll('.stage-card')).toHaveLength(own.length);
  });
});

describe('the levels in Norwegian', () => {
  afterEach(() => setLanguage('fr'));

  it('are others than those in French', () => {
    saveCompleted(naming.id);
    setLanguage('nb');
    open();
    expect(find('h1').textContent).toContain('Norwegian');
    expect(document.querySelectorAll('.stage-card')).toHaveLength(stages.nb.length);
    expect(find<HTMLAnchorElement>('.stage-card.is-next').hash).toBe('#/game/nb-a1-1');
    open('nb-a1-1');
    answer(getWord(getCurrent()).name);
    expect(panel().textContent).toContain('Correct');
  });
});

describe('naming everything', () => {
  beforeEach(() => open(naming.id));

  it('goes on until every object has been named correctly', () => {
    const total = createExercises(naming).length;
    const missed = getCurrent();
    answer('le machin');
    expect(panel().textContent).toContain('Not right yet');
    expect(panel().textContent).toContain(getWord(missed).name);
    click('Next');

    for (let i = 0; i < total; i++) {
      expect(document.querySelectorAll('.stage__panel h2')).toHaveLength(0);
      answer(getWord(getCurrent()).name);
      expect(panel().textContent).toContain('Correct');
      click(i < total - 1 ? 'Next' : 'Finish');
    }
    expect(panel().textContent).toContain('Level 1 is completed');
    expect(panel().textContent).toContain(`You got ${total - 1} of ${total} right at the first try`);
    expect(find<HTMLAnchorElement>('.stage__panel a').hash).toBe(`#/game/${writing.id}`);
    expect(loadProgress().completed).toEqual(new Set([naming.id]));
  });

  it('remembers what has been named', () => {
    const named = getCurrent();
    answer(getWord(named).name);
    open(naming.id);
    expect(find('.stage__count').textContent).toMatch(/^1 of /);
    expect(find(`[data-word="${named}"]`).classList).toContain('is-named');
  });

  it('shows the answer when one does not know it', () => {
    const current = getCurrent();
    click('I don’t know');
    expect(panel().textContent).toContain('Here is the answer');
    expect(panel().textContent).toContain(getWord(current).name);
    expect(find('.stage__count').textContent).toMatch(/^0 of /);
  });

  it('ignores an empty answer', () => {
    answer('  ');
    expect(document.querySelectorAll('.answer')).toHaveLength(1);
  });

  it('lets one choose the object in the drawing', () => {
    const other = find('.scene [data-word]:not(.is-current)');
    other.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(getCurrent()).toBe(other.dataset.word);
  });
});

describe('practice', () => {
  const answerOf = (id: WordId) => getWord(id).name;

  it('is offered after a mistake, and does not count', () => {
    open(naming.id);
    const missed = getCurrent();
    answer('le machin');
    const stored = localStorage.getItem('mot-a-mot.game');

    click('Practise');
    expect(panel().textContent).toContain('this does not count');
    expect(getCurrent()).toBe(missed);
    answer('le truc');
    expect(panel().textContent).toContain('Not right yet');
    click('Practise again');
    answer(answerOf(missed));
    expect(panel().textContent).toContain('Correct');

    expect(localStorage.getItem('mot-a-mot.game')).toBe(stored);
    expect(find('.stage__count').textContent).toMatch(/^0 of /);
    click('Next');
    expect(getCurrent()).not.toBe(missed);

    const total = createExercises(naming).length;
    for (let i = 0; i < total; i++) {
      answer(answerOf(getCurrent()));
      click(i < total - 1 ? 'Next' : 'Finish');
    }
    // Only the first mistake counts, and the word came back.
    expect(panel().textContent).toContain(`You got ${total - 1} of ${total} right at the first try`);
  });

  it('can show the answer', () => {
    open(naming.id);
    const missed = getCurrent();
    click('I don’t know');
    click('Practise');
    expect(find('.stage__prompt[lang="fr"]').hidden).toBe(true);
    click('Show the answer');
    expect(find('.stage__prompt[lang="fr"]').hidden).toBe(false);
    expect(find('.stage__prompt[lang="fr"]').textContent).toBe(answerOf(missed));
  });

  it('is not offered after a correct answer', () => {
    open(naming.id);
    answer(answerOf(getCurrent()));
    expect(panel().textContent).not.toContain('Practise');
  });
});

describe('a room of several drawings', () => {
  it('shows the one with the object in question', () => {
    saveCompleted('a1-9');
    open('a2-1');
    expect(document.querySelectorAll('.scene svg')).toHaveLength(2);
    const shown = [...document.querySelectorAll('.scene svg:not(.is-hidden)')];
    expect(shown).toHaveLength(1);
    expect(shown[0]?.querySelector('.is-current')).not.toBeNull();
  });
});

describe('writing sentences', () => {
  beforeEach(() => {
    saveCompleted(naming.id);
    open(writing.id);
  });

  it('explains the grammar first', () => {
    expect(panel().textContent).toContain(writing.lesson.examples[0]?.[0]);
    click('Start');
    expect(panel().textContent).toContain(writing.tasks[0]?.en);
    expect(find('.stage__rule').textContent).toContain('Show the rule');
  });

  it('corrects and explains the answer', () => {
    click('Start');
    const [exercise] = createExercises(writing);
    const solution = exercise?.solutions[0] ?? '';
    answer(solution.replace(/\S+$/, 'zut'));

    expect([...document.querySelectorAll('.stage__panel mark')].at(0)?.textContent).toBe('zut');
    expect(document.querySelectorAll('.stage__mistakes li')).toHaveLength(1);
    expect(panel().textContent).toContain('This one comes back later');
    expect(find('.stage__count').textContent).toBe('0 of 8 right');
  });

  it('tells where one can check the rule and the explanation', () => {
    expect(document.querySelectorAll('.sources a').length).toBeGreaterThan(0);
    click('Start');
    answer('Je ne sais pas.');
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.sources a')];
    expect(links.length).toBeGreaterThan(0);
    for (const { href, target } of links) {
      expect(href).toMatch(/^https:/);
      expect(target).toBe('_blank');
    }
  });
});

describe('progress', () => {
  it('survives stored data it does not understand', () => {
    for (const stored of ['not json', 'null', '[]', '{"completed":[1],"solved":{"a1-1":3}}']) {
      localStorage.setItem('mot-a-mot.game', stored);
      expect(loadProgress().completed.size).toBe(0);
    }
  });

  it('forgets the single answers when a level is completed', () => {
    saveSolved('a1-1', ['chat']);
    saveCompleted('a1-1');
    expect(loadProgress().solved.size).toBe(0);
  });

  it('does not stop the game when nothing can be stored', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Full', 'QuotaExceededError');
    });
    expect(() => saveCompleted('a1-1')).not.toThrow();
    setItem.mockRestore();
  });
});
