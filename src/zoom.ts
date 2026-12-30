import type { Point } from './drawing';

const STEP = 1.5;
const MAX_WIDTH = 4250;

/** What the user is looking at, independent of the size of the screen. */
export interface MapPosition {
  readonly width: number;
  /** Centre of the view as a share of the map, from 0 to 1. */
  readonly centre: Point;
}

/** Zooms by changing the width of the canvas, so that the browser still handles scrolling. */
export class MapZoom {
  readonly #scroller: HTMLElement;
  readonly #canvas: HTMLElement;
  readonly #onChange: () => void;
  #showsWholeMap = false;

  constructor(
    scroller: HTMLElement,
    canvas: HTMLElement,
    onChange: () => void,
    signal: AbortSignal,
  ) {
    this.#scroller = scroller;
    this.#canvas = canvas;
    this.#onChange = onChange;
    this.#enablePinch(signal);

    // Keeps showing the whole map when the phone is turned.
    window.addEventListener(
      'resize',
      () => {
        if (this.#showsWholeMap) this.showWholeMap();
        else this.#onChange();
      },
      { signal },
    );
  }

  get isWholeMap(): boolean {
    return this.#width <= this.#wholeMapWidth;
  }

  get isClosest(): boolean {
    return this.#width >= MAX_WIDTH;
  }

  zoomIn(): void {
    this.#zoomTo(this.#width * STEP);
  }

  zoomOut(): void {
    this.#zoomTo(this.#width / STEP);
  }

  showWholeMap(): void {
    this.#zoomTo(this.#wholeMapWidth);
  }

  getPosition(): MapPosition {
    return { width: this.#width, centre: this.#toShare(this.#centreOfView) };
  }

  setPosition({ width, centre }: MapPosition): void {
    this.#setWidth(width);
    this.centreOn(centre);
  }

  /** `share` is a point on the map, from 0 to 1 in both directions. */
  centreOn(share: Point): void {
    this.#moveTo(share, this.#centreOfView);
  }

  get #width(): number {
    return this.#canvas.getBoundingClientRect().width;
  }

  /** The largest width at which the map fits both across and down. */
  get #wholeMapWidth(): number {
    const { width, height } = this.#canvas.getBoundingClientRect();
    const { offsetWidth, offsetHeight } = this.#scroller;
    return Math.floor(Math.min(offsetWidth, (offsetHeight * width) / height));
  }

  get #centreOfView(): Point {
    const { left, top, width, height } = this.#scroller.getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2 };
  }

  /** Keeps the middle of the view in the middle. */
  #zoomTo(width: number): void {
    const { centre } = this.getPosition();
    this.#setWidth(width);
    this.centreOn(centre);
  }

  #setWidth(width: number): void {
    const allowed = Math.max(this.#wholeMapWidth, Math.min(width, MAX_WIDTH));
    this.#canvas.style.width = `${allowed}px`;
    this.#showsWholeMap = this.isWholeMap;
    this.#onChange();
  }

  #toShare({ x, y }: Point): Point {
    const { left, top, width, height } = this.#canvas.getBoundingClientRect();
    return { x: (x - left) / width, y: (y - top) / height };
  }

  /** Scrolls so that a point on the map ends up at a point on the screen. */
  #moveTo(share: Point, screen: Point): void {
    const { left, top, width, height } = this.#canvas.getBoundingClientRect();
    this.#scroller.scrollBy(left + share.x * width - screen.x, top + share.y * height - screen.y);
  }

  #enablePinch(signal: AbortSignal): void {
    let start: { width: number; share: Point; pinch: Pinch } | undefined;

    const begin = ({ touches }: TouchEvent): void => {
      const pinch = measurePinch(touches);
      start = pinch && { pinch, width: this.#width, share: this.#toShare(pinch.centre) };
    };
    for (const type of ['touchstart', 'touchend', 'touchcancel'] as const) {
      this.#scroller.addEventListener(type, begin, { signal, passive: true });
    }

    this.#scroller.addEventListener(
      'touchmove',
      (event) => {
        const pinch = measurePinch(event.touches);
        if (!start || !pinch) return;

        if (event.cancelable) event.preventDefault();
        this.#setWidth((start.width * pinch.distance) / start.pinch.distance);
        // What was between the fingers when they landed stays between them.
        this.#moveTo(start.share, pinch.centre);
      },
      { signal, passive: false },
    );
  }
}

interface Pinch {
  readonly distance: number;
  readonly centre: Point;
}

function measurePinch(touches: TouchList): Pinch | undefined {
  const [a, b] = touches;
  if (!a || !b || touches.length !== 2) return undefined;

  return {
    distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
    centre: { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 },
  };
}
