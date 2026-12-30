import { element } from '../dom';
import { getRules } from '../language';
import type { Page } from '../page';
import { getTopic, TOPICS } from '../practice';
import { createPracticeView } from '../practice/practice-view';
import { loadTopicResults } from '../practice/results';
import type { TopicId } from '../practice/topic';
import { formatScore } from '../quiz/format';
import { formatRoute, type MenuPage, type MenuRoute } from '../route';
import { createTopBar } from '../top-bar';
import { getVerbs } from '../verbs';
import { createVerbList } from './verb-list';
import { countWords, createWordList } from './word-list';

export function createMenuPage(route: MenuRoute): Page {
  const topBar = createTopBar(route);
  const create = (main: HTMLElement, title: string): Page => ({
    page: element('div', { class: 'page' }, topBar, main),
    title,
  });
  const { page } = route;
  if (page === undefined) return create(createOverview(), 'Menu');
  if (page === 'words') return create(createWordList(), 'Vocabulary list');
  if (page === 'verbs') return create(createVerbList(), 'Verb list');

  const topic = getTopic(page);
  const { main, onMounted } = createPracticeView(page, topic);
  return { ...create(main, topic.title), onMounted };
}

function createOverview(): HTMLElement {
  const { name } = getRules();
  return element(
    'main',
    { class: 'game' },
    element('h1', { tabindex: '-1' }, 'Menu'),
    element(
      'div',
      { class: 'stage-groups' },
      createSection('Look it up', [
        createCard('words', 'Vocabulary list', `Every object in the app, place by place, in ${name} and English.`, `${countWords()} words`),
        createCard('verbs', 'Verb list', 'Regular and irregular verbs with all their forms.', `${getVerbs().length} verbs`),
      ]),
      createSection('Practise and test yourself', TOPICS.map(createTopicCard)),
    ),
  );
}

function createSection(title: string, cards: HTMLElement[]): HTMLElement {
  return element(
    'section',
    {},
    element('h2', {}, title),
    element('ul', { class: 'stages menu' }, ...cards.map((card) => element('li', {}, card))),
  );
}

function createTopicCard(id: TopicId): HTMLElement {
  const { title, description } = getTopic(id);
  const results = loadTopicResults(id);
  const [best] = [...results].sort((a, b) => b.points / b.total - a.points / a.total);
  return createCard(id, title, description, best ? `Best: ${formatScore(best)}` : 'Start');
}

function createCard(page: MenuPage, title: string, description: string, status: string): HTMLElement {
  return element(
    'a',
    { class: 'stage-card', href: formatRoute({ mode: 'menu', page }) },
    element('strong', {}, title),
    element('span', {}, description),
    element('span', { class: 'stage-card__status' }, status),
  );
}
