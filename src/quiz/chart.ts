import { element } from '../dom';
import { getPlace } from '../places';
import { formatDate, formatScore } from './format';
import type { Result } from './results';

const MOST_ROUNDS = 30;
const GRID_LINES = [100, 50, 0];

/** The score of the latest rounds, from the oldest to the newest. Takes results newest first. */
export function createChart(results: readonly Result[]): HTMLElement {
  const rounds = results.slice(0, MOST_ROUNDS).reverse();
  const points = rounds.map((result, index) => ({
    result,
    x: rounds.length > 1 ? (index / (rounds.length - 1)) * 100 : 50,
    y: Math.round((result.points / result.total) * 100),
  }));
  const last = points.at(-1);
  if (!last || points.length < 2) {
    return element('p', { class: 'chart__empty' }, 'Play another round at this level to see a graph.');
  }

  const tip = element('div', { class: 'chart__tip' });
  tip.hidden = true;
  const plot = element(
    'div',
    {
      class: 'chart__plot',
      role: 'img',
      tabindex: '0',
      'aria-label': `Score in the last ${rounds.length} rounds, from ${points[0]?.y}% to ${last.y}%. The table has every result.`,
    },
    ...GRID_LINES.map((value) =>
      element('div', { class: 'chart__line', style: `bottom: ${value}%` }, element('span', {}, `${value}%`)),
    ),
    createLine(points),
    ...points.map(({ x, y }) =>
      element('div', { class: 'chart__point', style: `left: ${x}%; bottom: ${y}%` }),
    ),
    element('div', { class: 'chart__value', style: `left: 100%; bottom: ${last.y}%` }, `${last.y}%`),
    tip,
  );

  // --- Reading a single round ---

  let selected: number | undefined;

  const select = (index: number | undefined): void => {
    selected = index;
    const point = index === undefined ? undefined : points[index];
    for (const [i, dot] of plot.querySelectorAll('.chart__point').entries()) {
      dot.classList.toggle('is-selected', i === index);
    }
    tip.hidden = !point;
    if (!point) return;

    const { result, x, y } = point;
    tip.replaceChildren(
      element('strong', {}, `${y}%`),
      element('span', {}, `${formatScore(result)} · ${getPlace(result.place).title}`),
      element('span', {}, formatDate(result.finishedAt)),
    );
    // Slides along the box, so that it never sticks out at the ends.
    tip.style.left = `${x}%`;
    tip.style.translate = `${-x}% 0`;
    tip.style.bottom = `calc(${y}% + 12px)`;
    tip.classList.toggle('is-below', y > 50);
  };

  const selectNearest = ({ clientX }: PointerEvent): void => {
    const { left, width } = plot.getBoundingClientRect();
    const share = Math.max(0, Math.min((clientX - left) / width, 1));
    select(Math.round(share * (points.length - 1)));
  };
  plot.addEventListener('pointermove', selectNearest);
  plot.addEventListener('pointerdown', selectNearest);
  plot.addEventListener('pointerleave', ({ pointerType }) => {
    // A finger always leaves when it is lifted, and the tip should then stay.
    if (pointerType === 'mouse') select(undefined);
  });
  plot.addEventListener('blur', () => select(undefined));
  plot.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const from = selected ?? (step > 0 ? -1 : points.length);
    select(Math.max(0, Math.min(from + step, points.length - 1)));
  });

  return element(
    'figure',
    { class: 'chart' },
    element(
      'figcaption',
      {},
      results.length > MOST_ROUNDS ? `Score in the last ${MOST_ROUNDS} rounds` : 'Score in each round',
    ),
    plot,
    element(
      'div',
      { class: 'chart__dates' },
      element('span', {}, formatDate(rounds[0]?.finishedAt ?? '', 'date')),
      element('span', {}, formatDate(last.result.finishedAt, 'date')),
    ),
  );
}

/** Stretched to the size of the plot, while the width of the line stays the same. */
function createLine(points: readonly { x: number; y: number }[]): SVGSVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  line.setAttribute('points', points.map(({ x, y }) => `${x},${100 - y}`).join(' '));
  line.setAttribute('vector-effect', 'non-scaling-stroke');
  svg.append(line);
  return svg;
}
