import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MapZoom } from './zoom';

const RATIO = 2000 / 1300;
const VIEW = { width: 375, height: 600 };

let scroller: HTMLElement;
let canvas: HTMLElement;
let zoom: MapZoom;
let scroll: { x: number; y: number };

const getWidth = () => canvas.getBoundingClientRect().width;

/** jsdom has no layout, so this imitates how a browser lays out and scrolls the map. */
beforeEach(() => {
  scroller = document.createElement('div');
  canvas = document.createElement('div');
  scroller.append(canvas);
  scroll = { x: 0, y: 0 };

  const getSize = () => {
    const width = parseFloat(canvas.style.width || '1700');
    return { width, height: width / RATIO };
  };
  Object.defineProperties(scroller, {
    offsetWidth: { value: VIEW.width },
    offsetHeight: { value: VIEW.height },
  });
  scroller.getBoundingClientRect = () => ({ left: 0, top: 0, ...VIEW }) as DOMRect;
  scroller.scrollBy = ((x: number, y: number) => {
    const { width, height } = getSize();
    scroll.x = Math.max(0, Math.min(scroll.x + x, width - VIEW.width));
    scroll.y = Math.max(0, Math.min(scroll.y + y, height - VIEW.height));
  }) as typeof scroller.scrollBy;
  canvas.getBoundingClientRect = () => {
    const { width, height } = getSize();
    const left = Math.max(0, (VIEW.width - width) / 2) - scroll.x;
    const top = Math.max(0, (VIEW.height - height) / 2) - scroll.y;
    return { left, top, width, height } as DOMRect;
  };
  zoom = new MapZoom(scroller, canvas, vi.fn(), new AbortController().signal);
});

function touch(type: string, ...points: [x: number, y: number][]): Event {
  const event = new Event(type, { cancelable: true });
  const touches = points.map(([clientX, clientY]) => ({ clientX, clientY }));
  Object.defineProperty(event, 'touches', { value: touches });
  scroller.dispatchEvent(event);
  return event;
}

describe('MapZoom', () => {
  it('fits the whole map on the screen', () => {
    zoom.showWholeMap();

    const { width, height } = canvas.getBoundingClientRect();
    expect(width).toBe(VIEW.width);
    expect(height).toBeLessThanOrEqual(VIEW.height);
    expect(zoom.isWholeMap).toBe(true);
  });

  it('does not zoom out past the whole map, or in past the maximum', () => {
    for (let i = 0; i < 20; i++) zoom.zoomOut();
    expect(getWidth()).toBe(VIEW.width);

    for (let i = 0; i < 20; i++) zoom.zoomIn();
    expect(zoom.isClosest).toBe(true);
  });

  it('keeps the centre of the view in place', () => {
    zoom.centreOn({ x: 0.5, y: 0.5 });
    zoom.zoomIn();

    const { centre } = zoom.getPosition();
    expect(centre.x).toBeCloseTo(0.5);
    expect(centre.y).toBeCloseTo(0.5);
  });

  it('returns to a saved position', () => {
    zoom.zoomOut();
    zoom.centreOn({ x: 0.6, y: 0.5 });
    const saved = zoom.getPosition();
    zoom.showWholeMap();
    zoom.setPosition(saved);

    expect(zoom.getPosition().width).toBeCloseTo(saved.width);
    expect(zoom.getPosition().centre.x).toBeCloseTo(0.6);
  });

  it('zooms with two fingers', () => {
    touch('touchstart', [100, 300], [300, 300]);
    const move = touch('touchmove', [150, 300], [250, 300]);

    expect(getWidth()).toBeCloseTo(850);
    expect(move.defaultPrevented).toBe(true);
  });

  // Away from the edges of the map, where it cannot scroll any further.
  it('keeps the same spot between the fingers', () => {
    zoom.showWholeMap();
    const getShare = () => {
      const { left, top, width, height } = canvas.getBoundingClientRect();
      return { x: (240 - left) / width, y: (280 - top) / height };
    };
    const before = getShare();

    touch('touchstart', [220, 280], [260, 280]);
    for (let reach = 24; reach <= 80; reach += 4) {
      touch('touchmove', [240 - reach, 280], [240 + reach, 280]);
    }

    expect(getWidth()).toBeCloseTo(VIEW.width * 4);
    expect(getShare().x).toBeCloseTo(before.x);
    expect(getShare().y).toBeCloseTo(before.y);
  });

  it('leaves scrolling with one finger to the browser', () => {
    touch('touchstart', [100, 300]);
    const move = touch('touchmove', [150, 300]);

    expect(getWidth()).toBe(1700);
    expect(move.defaultPrevented).toBe(false);
  });
});
