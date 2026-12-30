import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createQuestion, type Level } from './quiz/question';
import { getVocabulary, getWord, type WordId } from './vocabulary';

const speak = vi.fn();
let voices: { lang: string; localService: boolean }[] = [];

function find<T extends Element = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Could not find ${selector}`);
  return element;
}

const item = (name: string) => find(`svg [aria-label="${name}"]`);
const sign = () => find('.sign');
const bar = () => find('.quiz-bar');

function button(label: string): HTMLButtonElement {
  const match = [...document.querySelectorAll('button')].find((b) => b.textContent === label);
  if (!match) throw new Error(`Could not find the button "${label}"`);
  return match;
}

function click(element: Element): void {
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
}

function press(element: Element, key: string): void {
  element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
}

function type(text: string): void {
  const input = find<HTMLInputElement | HTMLTextAreaElement>('.answer__input');
  input.value = text;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

/** jsdom fires hashchange asynchronously. */
async function goTo(hash: string): Promise<void> {
  if (location.hash === hash) return;
  const changed = new Promise((resolve) =>
    window.addEventListener('hashchange', resolve, { once: true }),
  );
  location.hash = hash;
  await changed;
}

async function startApp(hash: string): Promise<void> {
  await goTo(hash);
  vi.resetModules();
  document.body.innerHTML = '<div id="app"></div>';
  await import('./main');
}

beforeEach(() => {
  localStorage.clear();
  speak.mockClear();
  voices = [];
  Element.prototype.scrollIntoView = vi.fn();
  Element.prototype.scrollBy = vi.fn();
  window.scrollTo = vi.fn() as typeof window.scrollTo;
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.stubGlobal('speechSynthesis', { getVoices: () => voices, cancel: vi.fn(), speak });
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      constructor(readonly text: string) {}
    },
  );
});

describe('exploration mode', () => {
  beforeEach(() => startApp('#/maison'));

  it('shows the French name when an object is clicked', () => {
    click(item('sofa'));

    expect(sign().classList).toContain('is-open');
    expect(sign().textContent).toContain('le canapé');
    expect(sign().textContent).toContain('sofa · masculine');
  });

  it('also works when a part inside the object is clicked', () => {
    click(item('fridge').querySelector('rect')!);
    expect(sign().textContent).toContain('le réfrigérateur');
  });

  it('switches objects and highlights only the latest', () => {
    click(item('sofa'));
    click(item('cat'));

    expect(sign().textContent).toContain('le chat');
    expect(document.querySelectorAll('.is-selected')).toHaveLength(1);
  });

  it('shows the name of a room', () => {
    click(find('h2 [data-word="cuisine"]'));
    expect(sign().textContent).toContain('kitchen');
  });

  it.each(['Enter', ' '])('can be used with the keyboard (%j)', (key) => {
    press(item('bed'), key);
    expect(sign().textContent).toContain('le lit');
  });

  it('closes the sign on Escape and on clicks outside', () => {
    click(item('sofa'));
    press(document.body, 'Escape');
    expect(sign().classList).not.toContain('is-open');

    click(item('sofa'));
    click(document.body);
    expect(sign().classList).not.toContain('is-open');
  });

  it('keeps the sign open while zooming on the map', async () => {
    await startApp('#/quartier');
    click(item('supermarket'));
    click(button('+'));

    expect(sign().classList).toContain('is-open');
  });

  it('has no pronunciation button without a French voice', () => {
    click(item('sofa'));
    expect(() => button('Hear pronunciation')).toThrow();
  });

  it('speaks the word without closing the sign', () => {
    voices = [{ lang: 'fr-FR', localService: true }];
    click(item('sofa'));
    click(button('Hear pronunciation'));

    expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text: 'le canapé' }));
    expect(sign().classList).toContain('is-open');
  });
});

describe('neighbourhood', () => {
  beforeEach(() => startApp('#/quartier'));

  it.each([
    ['house', '#/maison', 'La maison'],
    ['supermarket', '#/supermarche', 'Le supermarché'],
    ['café', '#/cafe', 'Le café'],
    ['school', '#/ecole', "L'école"],
    ['climbing gym', '#/salle-d-escalade', "La salle d'escalade"],
    ['crag', '#/falaise', 'La falaise'],
  ])('lets you go inside the %s', async (name, hash, title) => {
    click(item(name));
    const entrance = find<HTMLAnchorElement>('.sign a');
    expect(entrance.textContent).toBe('Go inside');
    expect(entrance.hash).toBe(hash);

    await goTo(hash);
    expect(find('h1').textContent).toBe(title);
    expect(document.title).toBe(`${title} – Mot à Mot`);
    expect(find<HTMLAnchorElement>('.topbar__back').hash).toBe('#/quartier');
  });

  it('has no entrance to other buildings', () => {
    click(item('church'));
    expect(sign().textContent).toContain("l'église");
    expect(sign().querySelector('a[href^="#"]')).toBeNull();
  });
});

describe('the neighbourhood around CERN', () => {
  beforeEach(() => startApp('#/cern'));

  it('can be reached from the other neighbourhood, and back', async () => {
    const getTabs = () => [...document.querySelectorAll<HTMLAnchorElement>('.map-tabs a')];
    expect(find('h1').textContent).toBe('Autour du CERN');
    expect(getTabs().map(({ hash }) => hash)).toEqual(['#/quartier', '#/cern']);

    await goTo('#/quartier');
    expect(find('h1').textContent).toBe('Le quartier');
    expect(find('.map-tabs [aria-current]').textContent).toBe('Le quartier');
  });

  it('tells what the object is in real life', () => {
    click(item('globe'));
    expect(sign().textContent).toContain('le globe');
    expect(sign().textContent).toContain('Globe of Science and Innovation');
  });

  it('leads to CERN Science Gateway', () => {
    click(item('museum'));
    expect(find<HTMLAnchorElement>('.sign a').hash).toBe('#/science-gateway');
  });

  it('leads back here from the supermarket', async () => {
    click(item('supermarket'));
    expect(find<HTMLAnchorElement>('.sign a').hash).toBe('#/supermarche');
    await goTo('#/supermarche');
    expect(find<HTMLAnchorElement>('.topbar__back').hash).toBe('#/cern');
  });
});

describe('the language switch', () => {
  beforeEach(() => startApp('#/maison'));

  it('changes the names, the headings and the explanations', () => {
    click(button('Norwegian'));
    expect(button('Norwegian').getAttribute('aria-pressed')).toBe('true');
    expect(find('h1').textContent).toBe('Huset');
    click(item('bed'));
    expect(sign().textContent).toContain('ei seng');
    expect(sign().textContent).toContain('“the” is an ending: senga or sengen');
    // The source is folded away behind a button.
    expect(find('.sign .source-line').hidden).toBe(true);
    find('.sign .info').click();
    expect(find('.sign .source-line').hidden).toBe(false);
    expect(find('.sign .info').getAttribute('aria-expanded')).toBe('true');
    expect(find<HTMLAnchorElement>('.sign .source-line a').href).toBe(
      'https://ordbokene.no/nob/bm/seng',
    );

    click(button('French'));
    expect(find('h1').textContent).toBe('La maison');
    click(item('bed'));
    expect(sign().textContent).toContain('le lit');
  });

  it('leaves a level of the game, which the other language does not have', async () => {
    await goTo('#/game/a1-1');
    const changed = new Promise((resolve) => window.addEventListener('hashchange', resolve, { once: true }));
    click(button('Norwegian'));
    await changed;
    expect(location.hash).toBe('#/game');
    expect(find('h1').textContent).toContain('Norwegian');
  });
});

describe('game mode', () => {
  it('leads back to the place one came from', async () => {
    await startApp('#/maison');
    await goTo('#/game');
    expect(document.title).toBe('Game – Mot à Mot');
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.modes a')];
    expect(links.map(({ hash }) => hash)).toEqual(['#/maison', '#/maison/quiz', '#/game', '#/menu']);

    await goTo('#/game/a1-1');
    expect(document.title).toBe('Level 1 – Mot à Mot');
    expect(find<HTMLAnchorElement>('.topbar__back').hash).toBe('#/game');
  });
});

describe('quiz mode', () => {
  const step = (number: number) => find(`.steps li:nth-child(${number}) button`);
  const start = (level: Level) => click(find(`.level:nth-child(${level})`));

  /** The answer to the question that is open. */
  function solve(level: Level): string {
    const id = find('.is-selected').dataset.word as WordId;
    return createQuestion(id, level).solutions[0];
  }

  function submit(): void {
    find('.answer').dispatchEvent(new Event('submit', { cancelable: true }));
  }

  beforeEach(() => startApp('#/maison/quiz'));

  it('asks for a level first, and does not show the answers', () => {
    expect(document.querySelectorAll('.level')).toHaveLength(4);
    click(item('sofa'));
    expect(sign().textContent).toContain('Choose a level');
    expect(find('.building .rooms').textContent).not.toContain('cuisine');
    expect(document.body.textContent).not.toContain('canapé');
  });

  it('gives ten objects to name and opens the first', () => {
    start(1);

    const ids = [...document.querySelectorAll<HTMLElement>('.is-question')].map(
      ({ dataset }) => dataset.word,
    );
    expect(new Set(ids).size).toBe(10);
    expect(document.querySelectorAll('.steps button')).toHaveLength(10);
    expect(sign().classList).toContain('is-open');
    expect(bar().textContent).toContain('0 of 10');
    expect(button('Done').disabled).toBe(true);
  });

  it('counts correct as one point and almost as half', () => {
    start(1);
    type(solve(1));
    submit();
    type(solve(1).replace(/^(les? |la |l')/, ''));
    submit();
    type('quelque chose');
    expect(bar().textContent).toContain('3 of 10');
    expect(document.querySelectorAll('.is-correct, .is-wrong')).toHaveLength(0);

    click(button('Done'));
    expect(bar().textContent).toContain('1.5/10 points');
    expect(bar().textContent).toContain('1 correct, 1 almost, 8 wrong');
    expect(bar().textContent).toContain('You wrote: quelque chose');
    expect(bar().textContent).toContain('No answer');
  });

  it.each([2, 3] as const)('asks for a sentence in English on level %i', (level) => {
    start(level);
    const id = find('.is-selected').dataset.word as WordId;
    const { prompt, tense } = createQuestion(id, level);

    expect(sign().textContent).toContain(prompt);
    expect(sign().textContent).not.toContain(getWord(id).name);
    if (tense) expect(sign().textContent).toContain(`Use the ${tense}`);

    type(solve(level));
    press(find('.answer__input'), 'Enter');
    expect(find('.is-selected').dataset.word).not.toBe(id);

    click(button('Done'));
    expect(bar().textContent).toContain('1/10 points');
  });

  it('goes to a question from its number, with the answer kept', () => {
    start(1);
    type('un');
    click(step(4));
    type('quatre');
    click(step(1));

    expect(sign().classList).toContain('is-open');
    expect(find<HTMLInputElement>('.answer__input').value).toBe('un');
    expect(step(4).classList).toContain('is-filled');
  });

  it('stores the result with the time and the score', () => {
    vi.useFakeTimers({ now: new Date('2026-12-30T12:00:00Z'), toFake: ['Date'] });
    start(1);
    type(solve(1));
    click(button('Done'));
    vi.useRealTimers();

    expect(find<HTMLTimeElement>('.history time').dateTime).toBe('2026-12-30T12:00:00.000Z');
    expect(find('.history tbody').textContent).toContain('La maison');
    expect(find('.history tbody').textContent).toContain('1/10');

    click(button('Change level'));
    expect(find('.level:first-child').textContent).toContain('Best: 1/10');
  });

  it('marks the words that are wrong', () => {
    start(2);
    const [solution] = createQuestion(find('.is-selected').dataset.word as WordId, 2).solutions;
    const words = solution.replace('.', '').split(' ');
    type([...words.slice(0, -1), 'zut'].join(' '));
    click(button('Done'));

    const row = find('.answers__row--wrong:has(mark)');
    const marked = [...row.querySelectorAll('mark')].map((mark) => mark.textContent);
    expect(marked.at(-1)).toBe('zut');
    // The article can be marked on its own: "l'" and "étagère".
    expect(marked.slice(0, -1).join('')).toContain(words.at(-1)?.split("'").at(-1));
  });

  it('writes letters that are missing from the keyboard', () => {
    start(1);
    type('le caf');
    click(button('é'));
    expect(find<HTMLInputElement>('.answer__input').value).toBe('le café');
    expect(bar().textContent).toContain('1 of 10');
  });

  it('moves results to another browser with a file', async () => {
    start(1);
    type(solve(1));
    click(button('Done'));
    click(button('Change level'));
    const results = JSON.parse(localStorage.getItem('mot-a-mot.results') ?? '') as unknown;
    const file = JSON.stringify({ app: 'mot-a-mot', results, completed: ['a1-1', 'unknown'] });

    localStorage.clear();
    await startApp('#/maison/quiz');
    expect(bar().textContent).toContain('Your results (0)');
    const picker = find<HTMLInputElement>('input[type="file"]');
    const choose = async (content: string) => {
      Object.defineProperty(picker, 'files', {
        value: [{ text: () => Promise.resolve(content) }],
        configurable: true,
      });
      picker.dispatchEvent(new Event('change'));
      await new Promise((resolve) => setTimeout(resolve));
    };
    await choose('not json');
    expect(bar().textContent).toContain('Could not read any results');
    await choose(file);
    expect(bar().textContent).toContain('Added 1 quiz result and 1 game level.');
    expect(bar().textContent).toContain('Your results (1)');
    expect(find('.level').textContent).toContain('Best: 1/10');
    await choose(file);
    expect(bar().textContent).toContain('already here');
  });

  it('shows a graph once there are two results at a level', () => {
    start(1);
    type(solve(1));
    click(button('Done'));
    expect(find('.chart__empty').textContent).toContain('another round');

    click(button('New round'));
    type(solve(1));
    submit();
    type(solve(1));
    click(button('Done'));
    expect(document.querySelectorAll('.chart__point')).toHaveLength(2);
    expect(find('.chart__plot').getAttribute('aria-label')).toContain('from 10% to 20%');

    press(find('.chart__plot'), 'ArrowLeft');
    expect(find('.chart__tip').textContent).toContain('2/10');
    press(find('.chart__plot'), 'ArrowLeft');
    expect(find('.chart__tip').textContent).toContain('1/10');
  });

  describe('listening', () => {
    it('needs a French voice', () => {
      expect(find<HTMLButtonElement>('.level:nth-child(4)').disabled).toBe(true);
      expect(find('.level:nth-child(4)').textContent).toContain('Needs a French voice');
    });

    it('says the word, without showing which object it is', async () => {
      voices = [{ lang: 'fr-FR', localService: true }];
      await startApp('#/maison/quiz');
      start(4);
      const { text } = speak.mock.lastCall?.[0] as { text: string };
      expect([...getVocabulary().values()].map(({ name }) => name)).toContain(text);
      expect(document.querySelectorAll('.is-question, .is-selected')).toHaveLength(0);
      expect(bar().textContent).not.toContain(text);

      click(button('Play again'));
      expect(speak).toHaveBeenCalledTimes(2);

      type(text);
      expect(find<HTMLInputElement>('.answer__input').value).toBe(text);
      submit();
      expect(speak).toHaveBeenCalledTimes(3);
      expect(bar().textContent).toContain('Word 2 of 10');

      click(button('Done'));
      expect(bar().textContent).toContain('1/10 points');
      expect(bar().textContent).toContain('Listening: 1 correct');
      expect(document.querySelectorAll('.heard > *')).toHaveLength(0);
    });
  });

  it('starts a new round on the same level', () => {
    start(2);
    type('Je ne sais pas.');
    click(button('Done'));
    click(button('New round'));

    expect(bar().textContent).toContain('Level 2: 0 of 10');
    expect(document.querySelectorAll('.is-wrong, .is-filled')).toHaveLength(0);
  });

  it('can be left without storing a result', () => {
    start(3);
    click(button('Change level'));
    expect(document.querySelectorAll('.level')).toHaveLength(4);
    expect(document.querySelectorAll('.is-question')).toHaveLength(0);
    expect(bar().textContent).toContain('Your results (0)');
  });

  it('keeps the round when visiting another place', async () => {
    start(1);
    type('le canapé');
    await goTo('#/quartier/quiz');
    expect(document.querySelectorAll('.level')).toHaveLength(4);
    await goTo('#/maison/quiz');

    expect(bar().textContent).toContain('1 of 10');
    click(step(1));
    expect(find<HTMLInputElement>('.answer__input').value).toBe('le canapé');
  });
});
