import { isPlaceId, type PlaceId } from './places';

/** What one can do in a place. */
export type PlaceMode = 'explore' | 'quiz';

export interface PlaceRoute {
  readonly mode: PlaceMode;
  readonly place: PlaceId;
}

/** Without a stage, the game shows every stage. */
export interface GameRoute {
  readonly mode: 'game';
  readonly stage?: string;
}

/** The lists one can look things up in, and what one can practise. */
export const MENU_PAGES = ['words', 'verbs', 'numbers', 'weekdays', 'placement', 'conjugation'] as const;
export type MenuPage = (typeof MENU_PAGES)[number];

/** Without a page, the menu shows what there is. */
export interface MenuRoute {
  readonly mode: 'menu';
  readonly page?: MenuPage;
}

export type Route = PlaceRoute | GameRoute | MenuRoute;
export type Mode = Route['mode'];

export function isPlaceRoute(route: Route): route is PlaceRoute {
  return route.mode === 'explore' || route.mode === 'quiz';
}

export const HOME: PlaceId = 'quartier';

/** Reads routes such as `#/maison`, `#/maison/quiz`, `#/game/a1-1` and `#/menu/verbs`. */
export function parseRoute(hash: string): Route {
  const [first, second] = hash.replace(/^#\/?/, '').split('/');
  if (first === 'game') return { mode: 'game', ...(second && { stage: second }) };
  if (first === 'menu') {
    const page = MENU_PAGES.find((name) => name === second);
    return { mode: 'menu', ...(page && { page }) };
  }
  return {
    place: isPlaceId(first) ? first : HOME,
    mode: second === 'quiz' ? 'quiz' : 'explore',
  };
}

export function formatRoute(route: Route): string {
  if (route.mode === 'game') return route.stage ? `#/game/${route.stage}` : '#/game';
  if (route.mode === 'menu') return route.page ? `#/menu/${route.page}` : '#/menu';
  return route.mode === 'quiz' ? `#/${route.place}/quiz` : `#/${route.place}`;
}
