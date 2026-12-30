import { element } from './dom';
import { getWord, isWordId, type WordId } from './vocabulary';

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Selection {
  readonly id: WordId;
  readonly target: HTMLElement | SVGElement;
  /** Where the pointer was. Missing when the keyboard was used. */
  readonly point?: Point;
}

export const WORD_SELECTOR = '[data-word]';
/** Roads, water and other surfaces, which other objects stand on. */
export const GROUND_SELECTOR = '.ground';

/** Inlines a drawing and makes the objects in it usable with keyboard and screen reader. */
export function createDrawing(className: string, svg: string): HTMLElement {
  const drawing = element('div', { class: className });
  drawing.innerHTML = svg; // Safe: our own static files, bundled with the app.

  for (const item of drawing.querySelectorAll<SVGElement>(WORD_SELECTOR)) {
    const id = item.dataset.word;
    if (!isWordId(id)) throw new Error(`Unknown word in drawing: "${id}"`);

    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', getWord(id).en);
  }
  return drawing;
}

/** Reports when an object inside `root` is selected with pointer or keyboard. */
export function onSelect(
  root: HTMLElement,
  handler: (selection: Selection) => void,
  signal: AbortSignal,
): void {
  root.addEventListener(
    'click',
    (event) => {
      const usedKeyboard = event.detail === 0;
      const point = usedKeyboard ? undefined : { x: event.clientX, y: event.clientY };
      select(event.target, point);
    },
    { signal },
  );

  // Unlike <button>, SVG elements have no built-in keyboard support.
  root.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (!(event.target instanceof SVGElement)) return;
      event.preventDefault();
      select(event.target);
    },
    { signal },
  );

  function select(origin: EventTarget | null, point?: Point): void {
    if (!(origin instanceof Element)) return;

    const target = origin.closest<HTMLElement | SVGElement>(WORD_SELECTOR);
    const id = target?.dataset.word;
    if (target && isWordId(id)) handler({ id, target, ...(point && { point }) });
  }
}
