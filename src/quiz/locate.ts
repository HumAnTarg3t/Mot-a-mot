import { WORD_SELECTOR, type Point } from '../drawing';
import { getView, intersect, type Box } from '../sign';
import { isWordId, type WordId } from '../vocabulary';

export type Item = HTMLElement | SVGElement;

const GRID = 24;
/** The arrow should land well inside the object, not on the edge of it. */
const MARGIN = 9;

export function getId(item: Item): WordId {
  const id = item.dataset.word;
  if (!isWordId(id)) throw new Error(`Unknown word: "${id}"`);
  return id;
}

/** Some words are drawn several times, such as the trees. */
export function findNearest(
  items: readonly Item[],
  scroller: HTMLElement | undefined,
): Item | undefined {
  const centre = getCentre(getView(scroller));
  const distanceTo = (item: Item): number =>
    getDistance(getCentre(item.getBoundingClientRect()), centre);
  return [...items].sort((a, b) => distanceTo(a) - distanceTo(b))[0];
}

/** A point where the object can be seen, as other objects can cover parts of it. */
export function findVisiblePoint(item: Item, scroller: HTMLElement | undefined): Point | undefined {
  const view = getView(scroller);
  const { left, right, top, bottom } = intersect(item.getBoundingClientRect(), view);
  if (left >= right || top >= bottom) return undefined;

  const isOnItem = (x: number, y: number): boolean =>
    document.elementFromPoint(x, y)?.closest(WORD_SELECTOR) === item;

  const points: (Point & { isInside: boolean })[] = [];
  for (let row = 0.5; row < GRID; row++) {
    for (let column = 0.5; column < GRID; column++) {
      const x = left + ((right - left) * column) / GRID;
      const y = top + ((bottom - top) * row) / GRID;
      if (!isOnItem(x, y)) continue;
      const isInside =
        isOnItem(x - MARGIN, y) &&
        isOnItem(x + MARGIN, y) &&
        isOnItem(x, y - MARGIN) &&
        isOnItem(x, y + MARGIN);
      points.push({ x, y, isInside });
    }
  }
  const centre = getCentre(view);
  return points.sort(
    (a, b) =>
      Number(b.isInside) - Number(a.isInside) || getDistance(a, centre) - getDistance(b, centre),
  )[0];
}

function getCentre({ left, right, top, bottom }: Box): Point {
  return { x: (left + right) / 2, y: (top + bottom) / 2 };
}

function getDistance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
