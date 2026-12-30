import { element } from './dom';
import { GROUND_SELECTOR, type Point, type Selection } from './drawing';

const GAP = 14;
const EDGE = 8;
const ARROW_INSET = 22;
/** Objects larger than this share of the view get the sign where they were tapped, as do surfaces. */
const LARGE = 0.6;

export interface SignContent {
  /** Announced by screen readers. */
  readonly text: readonly Node[];
  readonly controls: readonly Node[];
}

export interface Box {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

/** The street sign that appears next to the selected object. */
export class Sign {
  readonly #canvas: HTMLElement;
  readonly #scroller: HTMLElement | undefined;
  readonly #text = element('div', { role: 'status' });
  readonly #controls = element('div', { class: 'sign__controls' });
  readonly #element = element('div', { class: 'sign' }, this.#text, this.#controls);
  #target: Element | undefined;
  /** As a share of the canvas, so that it stays correct when scrolling and zooming. */
  #point: Point | undefined;

  /** `canvas` holds the objects. `scroller` is the element that scrolls it, if not the page. */
  constructor(canvas: HTMLElement, scroller: HTMLElement | undefined, signal: AbortSignal) {
    this.#canvas = canvas;
    this.#scroller = scroller;
    canvas.append(this.#element);

    // Covers both zooming and changes to the size of the window.
    const observer = new ResizeObserver(() => this.#position());
    observer.observe(canvas);
    if (scroller) observer.observe(scroller);
    // The sign grows when one looks up the source.
    observer.observe(this.#element);
    signal.addEventListener('abort', () => observer.disconnect());
  }

  /** Whether one is writing in the sign. */
  get isActive(): boolean {
    return this.#element.contains(document.activeElement);
  }

  show({ target, point }: Selection, content: SignContent): void {
    this.hide();

    this.#text.replaceChildren(...content.text);
    this.#controls.replaceChildren(...content.controls);
    this.#controls.hidden = content.controls.length === 0;

    const canvas = this.#canvas.getBoundingClientRect();
    this.#point = point && {
      x: (point.x - canvas.left) / canvas.width,
      y: (point.y - canvas.top) / canvas.height,
    };
    this.#target = target;
    target.classList.add('is-selected');
    this.#element.classList.add('is-open');
    this.#position();
  }

  hide(): void {
    this.#target?.classList.remove('is-selected');
    this.#target = undefined;
    this.#element.classList.remove('is-open');
    // A hidden sign would otherwise still take up space that can be scrolled to.
    this.#element.style.left = '0';
    this.#element.style.top = '0';
  }

  /**
   * Scrolls until both the sign and the object can be seen. `obscured` is the height of whatever
   * covers the bottom of the view.
   */
  reveal(obscured = 0): void {
    if (!this.#target) return;

    const view = this.#view;
    const object = this.#anchor(this.#target);
    const top = object.top - GAP - this.#element.offsetHeight - EDGE;
    const bottom = object.bottom + EDGE;
    const space = view.bottom - obscured - view.top;

    const isVisible =
      object.left >= view.left &&
      object.right <= view.right &&
      top >= view.top &&
      bottom <= view.bottom - obscured;
    if (!isVisible) {
      const across = (object.left + object.right) / 2 - (view.left + view.right) / 2;
      // When there is too little room for both, the sign matters the most.
      const down = top - view.top - Math.max(0, (space - (bottom - top)) / 2);
      (this.#scroller ?? window).scrollBy({ left: across, top: down, behavior: 'instant' });
    }
    this.#position();
  }

  /** Places the sign above the object, or below it when there is no room. */
  #position(): void {
    if (!this.#target) return;

    const canvas = this.#canvas.getBoundingClientRect();
    const view = { ...intersect(canvas, this.#view), top: this.#view.top };
    const anchor = this.#anchor(this.#target);
    const { offsetWidth: width, offsetHeight: height } = this.#element;

    const centre = (anchor.left + anchor.right) / 2;
    const left = clamp(centre - width / 2, view.left + EDGE, view.right - width - EDGE);
    const arrow = clamp(centre - left, ARROW_INSET, width - ARROW_INSET);

    const isBelow = anchor.top - height - GAP < view.top;
    const top = isBelow ? anchor.bottom + GAP : anchor.top - height - GAP;

    this.#element.classList.toggle('is-below', isBelow);
    this.#element.style.left = `${left - canvas.left}px`;
    this.#element.style.top = `${top - canvas.top}px`;
    this.#element.style.setProperty('--arrow', `${arrow}px`);
  }

  /** The part of the screen in which the canvas is shown. */
  get #view(): Box {
    return getView(this.#scroller);
  }

  /** What the arrow points at. */
  #anchor(target: Element): Box {
    const box = target.getBoundingClientRect();
    const view = intersect(this.#canvas.getBoundingClientRect(), this.#view);
    const isLarge =
      box.right - box.left > (view.right - view.left) * LARGE ||
      box.bottom - box.top > (view.bottom - view.top) * LARGE;

    // The middle of a winding road is seldom on the road itself.
    if (this.#point && (isLarge || target.matches(GROUND_SELECTOR))) {
      const canvas = this.#canvas.getBoundingClientRect();
      const x = canvas.left + this.#point.x * canvas.width;
      const y = canvas.top + this.#point.y * canvas.height;
      return { left: x, right: x, top: y, bottom: y };
    }
    return isLarge ? centreOf(intersect(box, view)) : box;
  }
}

/** The visible area of the element that scrolls, or of the window. */
export function getView(scroller: HTMLElement | undefined): Box {
  return (
    scroller?.getBoundingClientRect() ?? {
      left: 0,
      top: 0,
      right: document.documentElement.clientWidth,
      bottom: window.innerHeight,
    }
  );
}

function centreOf({ left, right, top, bottom }: Box): Box {
  const x = (left + right) / 2;
  const y = (top + bottom) / 2;
  return { left: x, right: x, top: y, bottom: y };
}

export function intersect(a: Box, b: Box): Box {
  return {
    left: Math.max(a.left, b.left),
    right: Math.min(a.right, b.right),
    top: Math.max(a.top, b.top),
    bottom: Math.min(a.bottom, b.bottom),
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}
