import { element } from '../dom';
import { getLanguage, getRules } from '../language';
import type { Page } from '../page';
import { formatRoute, type GameRoute } from '../route';
import { createTopBar } from '../top-bar';
import { createTransfer } from '../transfer';
import { joinEndings } from './format';
import { loadProgress } from './progress';
import { createStageView } from './stage-view';
import { cefrLevels, type CefrLevel, type Stage } from './stage';
import { getStages } from './stages';

export function createGamePage(route: GameRoute, signal: AbortSignal): Page {
  const stage = getStages().find(({ id }) => id === route.stage);
  const topBar = createTopBar(stage ? route : { mode: 'game' });
  if (!stage) {
    const page = element('div', { class: 'page' }, topBar, createOverview());
    return { page, title: 'Game' };
  }

  const view = createStageView(stage, signal);
  return {
    page: element('div', { class: 'page' }, topBar, view.main),
    title: formatStageNumber(stage),
    onMounted: view.onMounted,
  };
}

export function formatStageNumber(stage: Stage): string {
  return `Level ${getStages().indexOf(stage) + 1}`;
}

/** Every stage, by language level. */
function createOverview(): HTMLElement {
  const groups = element('div', { class: 'stage-groups' });
  const update = (): void => {
    groups.replaceChildren(
      ...(Object.keys(cefrLevels) as CefrLevel[]).map((cefr) =>
        createGroup(
          cefr,
          getStages().filter((stage) => stage.cefr === cefr),
        ),
      ),
    );
  };
  update();

  return element(
    'main',
    { class: 'game' },
    element('h1', { tabindex: '-1' }, `Learn ${getRules().name}: choose where to start`),
    element(
      'p',
      {},
      'You can start at any language level, from A1 for beginners to C1. Every level is open, and a level is completed when every answer in it has been right.',
    ),
    groups,
    createTransfer(update),
  );
}

function createGroup(cefr: CefrLevel, group: readonly Stage[]): HTMLElement {
  const progress = loadProgress();
  const doneCount = group.filter(({ id }) => progress.completed.has(id)).length;
  const next = group.find(({ id }) => !progress.completed.has(id));

  const cards = group.map((stage) => {
    const isDone = progress.completed.has(stage.id);
    let status = progress.solved.has(stage.id) ? 'Continue' : 'Start';
    if (isDone) status = 'Completed';

    const content = [
      element('span', { class: 'stage-card__number' }, formatStageNumber(stage)),
      element('strong', {}, stage.title),
      ...(stage.kind === 'write' ? [element('span', { lang: getLanguage() }, joinEndings(stage.grammar))] : []),
      element('span', { class: 'stage-card__status' }, isDone ? `✓ ${status}` : status),
    ];
    const card = element('a', { class: 'stage-card', href: formatRoute({ mode: 'game', stage: stage.id }) }, ...content);
    card.classList.toggle('is-next', stage === next);
    card.classList.toggle('is-done', isDone);
    return element('li', {}, card);
  });

  return element(
    'section',
    {},
    element(
      'h2',
      {},
      `${cefr} ${cefrLevels[cefr]}`,
      element('span', {}, `${doneCount} of ${group.length} completed`),
    ),
    element('ol', { class: 'stages' }, ...cards),
  );
}
