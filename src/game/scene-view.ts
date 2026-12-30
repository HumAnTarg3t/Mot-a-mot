import { createDrawing, onSelect, WORD_SELECTOR } from '../drawing';
import { getPlace } from '../places';
import type { WordId } from '../vocabulary';
import { getSceneSvg } from './scene';
import type { Stage } from './stage';

/** How much of a map is shown around an object, in the units of the drawing. */
const CROP_WIDTH = 760;
const ASPECT_RATIO = 3 / 2;

/** The drawing of a stage, with the object one is working on marked. */
export class SceneView {
  readonly element: HTMLElement;
  readonly #isMap: boolean;
  /** The view box of the whole map. */
  readonly #whole: readonly number[];

  constructor(stage: Stage, onChoose: (object: WordId) => void, signal: AbortSignal) {
    this.element = createDrawing('room__scene scene', getSceneSvg(stage.scene));
    this.#isMap = getPlace(stage.scene.place).kind === 'map';
    this.#whole = this.#svg?.getAttribute('viewBox')?.split(' ').map(Number) ?? [];
    this.element.classList.toggle('scene--map', this.#isMap);
    if (stage.kind === 'name') {
      onSelect(this.element, ({ id }) => onChoose(id), signal);
    } else {
      // Only an illustration when one is writing sentences.
      this.element.inert = true;
    }
  }

  show(current: WordId | undefined, named: ReadonlySet<string>): void {
    for (const item of this.element.querySelectorAll<SVGElement>(WORD_SELECTOR)) {
      const id = item.dataset.word ?? '';
      item.classList.toggle('is-current', id === current);
      item.classList.toggle('is-named', named.has(id));
    }
    // A room of several drawings would not fit on the screen, so only one is shown at a time.
    const drawing = this.element.querySelector(`[data-word="${current}"]`)?.closest('svg');
    for (const svg of this.element.querySelectorAll('svg')) {
      svg.classList.toggle('is-hidden', drawing !== undefined && svg !== drawing);
    }
    this.element.classList.toggle('is-finished', current === undefined);
    if (this.#isMap) this.#zoomTo(current);
  }

  get #svg(): SVGSVGElement | null {
    return this.element.querySelector('svg');
  }

  /** Shows the part of the map that is around the object. */
  #zoomTo(object: WordId | undefined): void {
    const svg = this.#svg;
    const [x = 0, y = 0, width = 0, height = 0] = this.#whole;
    if (!svg) return;

    svg.setAttribute('viewBox', this.#whole.join(' '));
    const target = object && svg.querySelector(`[data-word="${object}"]`)?.getBoundingClientRect();
    const toDrawing = svg.getScreenCTM?.()?.inverse();
    if (!target || !toDrawing) return;

    const start = new DOMPoint(target.left, target.top).matrixTransform(toDrawing);
    const end = new DOMPoint(target.right, target.bottom).matrixTransform(toDrawing);
    const cropWidth = Math.min(
      width,
      height * ASPECT_RATIO,
      Math.max(CROP_WIDTH, (end.x - start.x) * 1.2, (end.y - start.y) * 1.2 * ASPECT_RATIO),
    );
    const cropHeight = cropWidth / ASPECT_RATIO;
    const left = clamp((start.x + end.x - cropWidth) / 2, x, x + width - cropWidth);
    const top = clamp((start.y + end.y - cropHeight) / 2, y, y + height - cropHeight);
    svg.setAttribute('viewBox', [left, top, cropWidth, cropHeight].map(Math.round).join(' '));
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}
