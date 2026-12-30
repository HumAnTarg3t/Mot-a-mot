import { element } from '../dom';
import { formatExplanation, joinEndings } from '../game/format';
import { getLanguage } from '../language';
import { simplify } from '../quiz/text';
import { createSourceList } from '../sources/source-list';
import { getVerbs, type Mood, type Tense, type Verb } from '../verbs';
import { createSpeakButton } from '../word-card';
import { createChoice, createSearch } from './search';

type Kind = 'all' | 'regular' | 'irregular';

/** Every verb with every form. The forms are worked out when one opens a verb. */
export function createVerbList(): HTMLElement {
  let kind: Kind = 'all';
  const list = element('div', { class: 'lists' });
  const search = createSearch('Search for a verb', (query) => {
    const wanted = simplify(query);
    const found = getVerbs().filter(
      ({ infinitive, en, isRegular }) =>
        (kind === 'all' || isRegular === (kind === 'regular')) &&
        [infinitive, en].some((text) => simplify(text).includes(wanted)),
    );
    list.replaceChildren(...found.map(createEntry));
    return `${found.length} ${found.length === 1 ? 'verb' : 'verbs'}`;
  });
  const choice = createChoice<Kind>(
    'Which verbs',
    [
      ['all', 'All'],
      ['regular', 'Regular'],
      ['irregular', 'Irregular'],
    ],
    kind,
    (chosen) => {
      kind = chosen;
      search.querySelector('input')?.dispatchEvent(new Event('refresh'));
    },
  );
  search.append(choice);
  return element('main', { class: 'game' }, element('h1', { tabindex: '-1' }, 'Verb list'), search, list);
}

function createEntry(verb: Verb): HTMLElement {
  const { infinitive, en, isRegular } = verb;
  const details = element(
    'details',
    { class: 'list' },
    element(
      'summary',
      {},
      element('span', { class: 'list__name', lang: getLanguage() }, infinitive),
      element('span', {}, en),
      element('span', { class: 'list__kind' }, isRegular ? 'regular' : 'irregular'),
    ),
  );
  details.addEventListener('toggle', () => {
    if (details.open && details.childElementCount === 1) details.append(createForms(verb));
  });
  return details;
}

function createForms({ infinitive, note, conjugate }: Verb): HTMLElement {
  const moods = conjugate();
  const sources = moods.flatMap(({ tenses }) => tenses.flatMap((tense) => tense.sources));
  return element(
    'div',
    { class: 'verb' },
    ...(note ? [element('p', {}, ...formatExplanation(note))] : []),
    ...createSpeakButton(infinitive),
    ...moods.map(createMood),
    createSourceList(sources),
  );
}

function createMood({ name, tenses }: Mood): HTMLElement {
  return element(
    'section',
    {},
    element('h2', { lang: getLanguage() }, name),
    element('div', { class: 'tenses' }, ...tenses.map(createTense)),
  );
}

export function createTense(tense: Tense): HTMLElement {
  return element(
    'div',
    { class: 'tense' },
    element('h3', { lang: getLanguage() }, tense.name),
    element('p', { class: 'tense__use' }, ...formatExplanation(tense.use)),
    createTenseTable(tense),
    element('p', { class: 'tense__rule' }, ...formatExplanation(tense.rule)),
  );
}

export function createTenseTable({ forms }: Tense): HTMLElement {
  const rows = forms.map(({ person, text }) =>
    element(
      'tr',
      {},
      ...(person === undefined ? [] : [element('th', { scope: 'row' }, person)]),
      element('td', {}, joinEndings(text)),
    ),
  );
  return element('table', { lang: getLanguage() }, element('tbody', {}, ...rows));
}
