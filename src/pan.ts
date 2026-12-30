/** Movement in pixels before a press counts as a drag instead of a click. */
const THRESHOLD = 5;

/** Lets a mouse drag the content around. Touch screens already scroll on their own. */
export function enableDragToPan(scroller: HTMLElement, signal: AbortSignal): void {
  let last: { x: number; y: number } | undefined;
  let isDragging = false;

  scroller.addEventListener(
    'pointerdown',
    (event) => {
      isDragging = false;
      if (event.pointerType === 'mouse' && event.button === 0) {
        last = { x: event.clientX, y: event.clientY };
      }
    },
    { signal },
  );

  window.addEventListener(
    'pointermove',
    (event) => {
      if (!last) return;

      const dx = event.clientX - last.x;
      const dy = event.clientY - last.y;
      if (!isDragging && Math.hypot(dx, dy) < THRESHOLD) return;

      isDragging = true;
      scroller.classList.add('is-dragging');
      scroller.scrollBy(-dx, -dy);
      last = { x: event.clientX, y: event.clientY };
    },
    { signal },
  );

  const stop = (): void => {
    last = undefined;
    scroller.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', stop, { signal });
  window.addEventListener('pointercancel', stop, { signal });

  // The browser also sends a click when a drag ends. It should not select anything.
  scroller.addEventListener(
    'click',
    (event) => {
      if (!isDragging) return;
      isDragging = false;
      event.stopPropagation();
    },
    { signal, capture: true },
  );
}
