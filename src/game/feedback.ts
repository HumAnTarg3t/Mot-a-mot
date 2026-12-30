import { element } from '../dom';
import { getLanguage } from '../language';
import { compareWords } from '../quiz/compare';
import { markDifferences } from '../quiz/format';
import type { Assessment } from '../quiz/grade';
import type { Reference } from '../sources';
import { createSourceList } from '../sources/source-list';
import { explain } from './explain';
import { formatExplanation } from './format';
import type { Lesson } from './stage';

/** The question that has been answered. */
interface Answered {
  readonly prompt: string;
  readonly why: string;
  readonly sources: readonly Reference[];
}

/** Corrects the answer word by word, and says why. */
export function createFeedback(
  { prompt, why, sources }: Answered,
  answer: string,
  { grade, solution }: Assessment,
): HTMLElement[] {
  const reason = element('p', { class: 'stage__why' }, ...formatExplanation(why));
  const question = element('p', { class: 'stage__cue' }, prompt);
  if (grade === 'correct') {
    return [
      element('p', { class: 'verdict verdict--correct', role: 'status' }, '✓ Correct'),
      question,
      element('p', { class: 'stage__prompt', lang: getLanguage() }, solution),
      reason,
      createSourceList(sources),
    ];
  }

  const mistakes = answer ? explain(answer, solution) : [];
  const isRepeated = mistakes.some(({ text }) => text.startsWith(why.replace(/\.$/, '')));
  const comparison = compareWords(answer, solution);
  const verdict = grade === 'almost' ? '≈ Almost right' : '✗ Not right yet';
  const content: HTMLElement[] = [
    element(
      'p',
      { class: `verdict verdict--${answer ? grade : 'wrong'}`, role: 'status' },
      answer ? verdict : 'Here is the answer',
    ),
    question,
  ];
  if (answer) {
    content.push(
      element(
        'p',
        {},
        'You wrote: ',
        element('span', { lang: getLanguage() }, ...markDifferences(comparison.answer)),
      ),
    );
  }
  content.push(
    element(
      'p',
      { class: 'stage__prompt', lang: getLanguage() },
      ...(answer ? markDifferences(comparison.solution) : [solution]),
    ),
  );
  if (mistakes.length > 0) {
    const items = mistakes.map(({ text }) => element('li', {}, ...formatExplanation(text)));
    content.push(element('ul', { class: 'stage__mistakes' }, ...items));
  }
  if (!isRepeated) content.push(reason);
  const references: Reference[] = [...sources, ...mistakes.flatMap((mistake) => mistake.sources)];
  content.push(createSourceList(references));
  return content;
}

export function createLesson({ text, examples, sources }: Lesson): HTMLElement[] {
  return [
    element('p', {}, ...formatExplanation(text)),
    element(
      'dl',
      { class: 'examples' },
      ...examples.flatMap(([example, en]) => [
        element('dt', { lang: getLanguage() }, example),
        element('dd', {}, en),
      ]),
    ),
    createSourceList(sources),
  ];
}

export function createRule(lesson: Lesson): HTMLElement {
  return element(
    'details',
    { class: 'stage__rule' },
    element('summary', {}, 'Show the rule'),
    ...createLesson(lesson),
  );
}

export function createButtons(...buttons: HTMLElement[]): HTMLElement {
  return element('div', { class: 'stage__buttons' }, ...buttons);
}

export function createButton(
  label: string,
  action: () => void,
  className = 'button button--primary',
): HTMLButtonElement {
  const button = element('button', { type: 'button', class: className }, label);
  button.addEventListener('click', action);
  return button;
}
