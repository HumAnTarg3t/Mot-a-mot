import { element } from '../dom';
import { getLanguage } from '../language';
import { getPlace, getTitle, places, type PlaceId } from '../places';
import { simplify } from '../quiz/text';
import { getSources } from '../sources';
import { canSpeak, speak } from '../speech';
import { getWord, isWordId, type Word, type WordId } from '../vocabulary';
import { describeGender, getDefiniteForms } from '../word-card';
import { createSearch } from './search';

interface Group {
  readonly place: PlaceId;
  /** The room or the department. Missing for a map. */
  readonly section?: WordId;
  readonly words: readonly Word[];
}

/** The objects in every place, room by room, in alphabetical order. */
export function getGroups(): Group[] {
  return (Object.keys(places) as PlaceId[]).flatMap((id): Group[] => {
    const place = getPlace(id);
    return place.kind === 'map'
      ? [{ place: id, words: getWords(place.svg) }]
      : place.sections.map(({ id: section, svg }) => ({ place: id, section, words: getWords(svg) }));
  });
}

function getWords(svg: string): Word[] {
  const ids = [...svg.matchAll(/data-word="([^"]+)"/g)].map(([, id]) => id).filter(isWordId);
  const collator = new Intl.Collator(getLanguage());
  return [...new Set(ids)]
    .map(getWord)
    .sort((a, b) => collator.compare(getSortKey(a), getSortKey(b)));
}

/** Without the article. */
function getSortKey({ name }: Word): string {
  return name.replace(/^(?:les |le |la |l'|en |ei |et )/, '');
}

export function countWords(): number {
  return new Set(getGroups().flatMap(({ words }) => words)).size;
}

/** Every object in the app, by where it is. */
export function createWordList(): HTMLElement {
  const groups = getGroups();
  const list = element('div', { class: 'lists' });
  const search = createSearch('Search for a word', (query) => {
    const wanted = simplify(query);
    const found = groups
      .map((group) => ({ ...group, words: group.words.filter((word) => matches(word, wanted)) }))
      .filter(({ words }) => words.length > 0);
    const total = new Set(found.flatMap(({ words }) => words)).size;
    list.replaceChildren(...createPlaces(found, wanted !== ''));
    return `${total} ${total === 1 ? 'word' : 'words'}`;
  });
  return element('main', { class: 'game' }, element('h1', { tabindex: '-1' }, 'Vocabulary list'), search, list);
}

function matches({ name, en, definite = '', also }: Word, wanted: string): boolean {
  return [name, en, definite, ...also].some((text) => simplify(text).includes(wanted));
}

function createPlaces(groups: readonly Group[], isSearching: boolean): HTMLElement[] {
  const ids = [...new Set(groups.map(({ place }) => place))];
  return ids.map((id, index) => {
    const own = groups.filter(({ place }) => place === id);
    const count = own.reduce((sum, { words }) => sum + words.length, 0);
    const details = element(
      'details',
      { class: 'list' },
      element(
        'summary',
        {},
        element('span', { class: 'list__name', lang: getLanguage() }, getTitle(id)),
        element('span', {}, String(count)),
      ),
    );
    // Most of the lists are closed, so their content waits until it is needed.
    const fill = (): void => {
      if (details.open && details.childElementCount === 1) details.append(...own.flatMap(createGroup));
    };
    details.addEventListener('toggle', fill);
    details.open = isSearching || index === 0;
    fill();
    return details;
  });
}

function createGroup({ section, words }: Group): HTMLElement[] {
  const headings = ['Word', 'English', 'Gender', 'Source'].map((heading) => element('th', { scope: 'col' }, heading));
  const table = element(
    'table',
    { class: 'words' },
    element('thead', {}, element('tr', {}, ...headings)),
    element('tbody', {}, ...words.map(createRow)),
  );
  if (section === undefined) return [table];

  const { name, en } = getWord(section);
  return [element('h2', { class: 'list__section' }, element('span', { lang: getLanguage() }, name), ` ${en}`), table];
}

function createRow(word: Word): HTMLElement {
  const definite = getDefiniteForms(word);
  const [source] = getSources(word.sources);
  const name = canSpeak() ? createHearButton(word.name) : element('strong', { lang: getLanguage() }, word.name);
  return element(
    'tr',
    {},
    element(
      'td',
      {},
      name,
      ...(definite.length > 0
        ? [element('span', { class: 'words__definite', lang: getLanguage() }, definite.join(' / '))]
        : []),
    ),
    element('td', {}, word.en),
    element('td', { class: 'words__gender' }, describeGender(word)),
    element(
      'td',
      {},
      ...(source
        ? [
            element(
              'a',
              { href: source.url, target: '_blank', rel: 'noopener', 'aria-label': `${source.publisher}: ${source.title} (opens in a new tab)` },
              source.publisher,
            ),
          ]
        : []),
    ),
  );
}

/** Reads the word out loud when it is tapped. */
function createHearButton(name: string): HTMLElement {
  const button = element(
    'button',
    { type: 'button', class: 'words__hear', lang: getLanguage(), title: 'Hear pronunciation' },
    name,
  );
  button.addEventListener('click', () => speak(name));
  return button;
}
