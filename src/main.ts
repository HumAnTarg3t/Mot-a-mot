import '@fontsource-variable/bricolage-grotesque';
import './style.css';
import { onSelect, WORD_SELECTOR } from './drawing';
import { createGamePage } from './game/game-page';
import { getLanguage, onLanguageChange } from './language';
import { createMenuPage } from './menu/menu-page';
import type { Page } from './page';
import { getTitle } from './places';
import { startQuizMode } from './quiz/quiz-mode';
import {
  formatRoute,
  isPlaceRoute,
  parseRoute,
  type GameRoute,
  type MenuRoute,
  type PlaceRoute,
} from './route';
import { Sign } from './sign';
import { loadVoices } from './speech';
import { createView } from './views';
import { createWordCard } from './word-card';

const app = document.querySelector<HTMLElement>('#app');
if (!app) throw new Error('Could not find #app in index.html');

/** Clicks here leave the sign open: one may want to zoom in on the object, or go to the next. */
const KEEPS_SIGN_OPEN = `${WORD_SELECTOR}, .sign, .zoom, .quiz-bar`;

/** Where one was, apart from the mode. */
let current: string | undefined;
let page = new AbortController();

function render(container: HTMLElement): void {
  // Removes every listener that belongs to the page we are leaving.
  page.abort();
  page = new AbortController();
  const { signal } = page;

  const route = parseRoute(location.hash);
  const other = isPlaceRoute(route) ? undefined : createPage(route, signal);
  if (other) container.replaceChildren(other.page);
  if (isPlaceRoute(route)) renderPlace(container, route, signal);

  const position = isPlaceRoute(route) ? route.place : formatRoute(route);
  const title = isPlaceRoute(route) ? getTitle(route.place) : other?.title;
  document.title = `${title} – Mot à Mot`;
  if (current !== undefined && current !== position) {
    window.scrollTo(0, 0);
    container.querySelector('h1')?.focus({ preventScroll: true });
  }
  current = position;
  // Can move the focus on to the answer.
  other?.onMounted?.();
}

function createPage(route: GameRoute | MenuRoute, signal: AbortSignal): Page {
  return route.mode === 'game' ? createGamePage(route, signal) : createMenuPage(route);
}

function renderPlace(container: HTMLElement, route: PlaceRoute, signal: AbortSignal): void {
  const view = createView(route, signal);
  container.replaceChildren(view.page);

  const sign = new Sign(view.canvas, view.scroller, signal);
  if (route.mode === 'quiz') {
    startQuizMode(route.place, view, sign, signal);
  } else {
    onSelect(
      view.canvas,
      (selection) => sign.show(selection, createWordCard(selection, route)),
      signal,
    );
  }

  document.addEventListener(
    'click',
    (event) => {
      // The path also covers buttons that were replaced when they were clicked.
      const path = event.composedPath();
      if (!path.some((node) => node instanceof Element && node.matches(KEEPS_SIGN_OPEN))) sign.hide();
    },
    { signal },
  );
  document.addEventListener(
    'keydown',
    ({ key }) => {
      if (key === 'Escape') sign.hide();
    },
    { signal },
  );

  view.onMounted?.();
}

loadVoices();
window.addEventListener('hashchange', () => render(app));
onLanguageChange(() => {
  const route = parseRoute(location.hash);
  // Each language has levels of its own, so the one that is open does not exist in the other.
  if (route.mode === 'game' && route.stage) location.hash = formatRoute({ mode: 'game' });
  else render(app);
  app.querySelector<HTMLElement>(`[data-language="${getLanguage()}"]`)?.focus();
});
render(app);
