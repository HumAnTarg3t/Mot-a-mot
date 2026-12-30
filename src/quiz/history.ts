import { element } from '../dom';
import { getLanguage } from '../language';
import { getTitle } from '../places';
import { createTransfer } from '../transfer';
import { createChart } from './chart';
import { formatDate, formatScore } from './format';
import { levels, LEVELS, type Level } from './question';
import { loadCurrentResults, type Result } from './results';

/** Earlier results as a graph and a table, for one level at a time. */
export function createHistory(onImported: () => void): HTMLElement {
  const summary = element('summary', {});
  const content = element('div', { class: 'history' });
  let level: Level | undefined;

  update();
  // The shared name makes the browser keep only one of them open at a time.
  return element(
    'details',
    { name: 'quiz-details' },
    summary,
    content,
    createTransfer(() => {
      update();
      onImported();
    }),
  );

  function update(): void {
    const results = loadCurrentResults();
    summary.textContent = `Your results (${results.length})`;

    const played = LEVELS.filter((option) => results.some((result) => result.level === option));
    // The level one played last is the most interesting.
    level ??= results[0]?.level;
    const shown = results.filter((result) => result.level === level);
    if (level === undefined) {
      content.replaceChildren(element('p', {}, 'Your results are saved here when you finish a round.'));
      return;
    }
    content.replaceChildren(createFilter(played, level), createChart(shown), createTable(shown));
  }

  function createFilter(options: readonly Level[], current: Level): HTMLElement {
    const filter = element('div', { class: 'filter', role: 'group', 'aria-label': 'Level' });
    for (const option of options) {
      const isCurrent = option === current;
      const button = element(
        'button',
        { type: 'button', 'aria-pressed': String(isCurrent) },
        levels[option].name,
      );
      button.addEventListener('click', () => {
        level = option;
        update();
        content.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
      });
      filter.append(button);
    }
    return filter;
  }
}

function createTable(results: readonly Result[]): HTMLElement {
  const rows = results.map((result) =>
    element(
      'tr',
      {},
      element(
        'td',
        {},
        element('time', { datetime: result.finishedAt }, formatDate(result.finishedAt)),
      ),
      element('td', { lang: getLanguage() }, getTitle(result.place)),
      element('td', {}, formatScore(result)),
    ),
  );
  const headings = ['Date', 'Place', 'Points'].map((heading) =>
    element('th', { scope: 'col' }, heading),
  );
  return element(
    'table',
    {},
    element('thead', {}, element('tr', {}, ...headings)),
    element('tbody', {}, ...rows),
  );
}
