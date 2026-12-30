import { element } from './dom';
import { getLanguage, LANGUAGES, languages, setLanguage } from './language';
import { getPlace, type PlaceId } from './places';
import { formatRoute, HOME, isPlaceRoute, type PlaceRoute, type Route } from './route';

/** Where one was last, which is where the game leads back to. */
let lastPlace: PlaceRoute = { mode: 'explore', place: HOME };
/** The neighbourhood one was last in, which is where one ends up when leaving a building. */
let lastMap: PlaceId = HOME;

export function createTopBar(route: Route): HTMLElement {
  if (isPlaceRoute(route)) {
    lastPlace = route;
    if (getPlace(route.place).kind === 'map') lastMap = route.place;
  }
  const { place } = lastPlace;

  const modes = element('nav', { class: 'modes', 'aria-label': 'Mode' });
  for (const [target, label, addition] of [
    [{ mode: 'explore', place }, 'Exploration', ' mode'],
    [{ mode: 'quiz', place }, 'Quiz', ' mode'],
    [{ mode: 'game' }, 'Game', ' mode'],
    [{ mode: 'menu' }, 'Menu', ''],
  ] as const) {
    // A phone only has room for the first word.
    const link = element('a', { href: formatRoute(target) }, label, element('span', { class: 'wide-only' }, addition));
    if (target.mode === route.mode) link.setAttribute('aria-current', 'page');
    modes.append(link);
  }

  const home: Route = isPlaceRoute(route) ? { mode: route.mode, place: HOME } : { mode: route.mode };
  const bar = element(
    'header',
    { class: 'topbar' },
    element('a', { href: formatRoute(home), class: 'topbar__brand', lang: 'fr' }, 'Mot à Mot'),
  );
  if (route.mode === 'game') {
    if (route.stage) bar.append(createBackLink({ mode: 'game' }, '← All levels'));
  } else if (route.mode === 'menu') {
    if (route.page) bar.append(createBackLink({ mode: 'menu' }, '← Back to the menu'));
  } else if (getPlace(route.place).kind === 'building') {
    bar.append(createBackLink({ mode: route.mode, place: lastMap }, '← Back to the neighbourhood'));
  }
  bar.append(element('div', { class: 'topbar__controls' }, createLanguageSwitch(), modes));
  return bar;
}

function createLanguageSwitch(): HTMLElement {
  const buttons = LANGUAGES.map((language) => {
    const isCurrent = language === getLanguage();
    const button = element(
      'button',
      { type: 'button', 'aria-pressed': String(isCurrent), 'data-language': language },
      languages[language].name,
    );
    button.addEventListener('click', () => setLanguage(language));
    return button;
  });
  return element(
    'div',
    { class: 'languages', role: 'group', 'aria-label': 'Language to learn' },
    ...buttons,
  );
}

function createBackLink(route: Route, label: string): HTMLElement {
  return element('a', { href: formatRoute(route), class: 'topbar__back' }, label);
}
