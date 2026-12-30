import { element } from '../dom';
import { getLanguage, getRules } from '../language';
import type { PlaceId } from '../places';
import { createSourceLine } from '../sources/source-list';
import { canSpeak } from '../speech';
import { compareWords } from './compare';
import { formatScore, markDifferences } from './format';
import type { Grade } from './grade';
import { createHistory } from './history';
import { levels, LEVELS, LISTENING, type Level, type Question } from './question';
import { findBest, loadCurrentResults } from './results';
import type { Outcome, Round } from './round';

const SYMBOLS: Record<Grade, string> = { correct: '✓', almost: '≈', wrong: '✗' };

/** Before a round: choose a level and look at earlier results. */
export function createStartPanel(place: PlaceId, onStart: (level: Level) => void): HTMLElement[] {
  let choices = createLevels(place, onStart);
  const history = createHistory(() => {
    // The best results may have changed.
    const updated = createLevels(place, onStart);
    choices.replaceWith(updated);
    choices = updated;
  });
  return [
    element('p', { role: 'status' }, 'Choose a level'),
    element('p', { class: 'quiz-panel__hint' }, 'What you get wrong comes back more often.'),
    choices,
    history,
  ];
}

function createLevels(place: PlaceId, onStart: (level: Level) => void): HTMLElement {
  const results = loadCurrentResults();
  const buttons = LEVELS.map((level) => {
    const { name, task } = levels[level];
    const best = findBest(results, place, level);
    const isPossible = level !== LISTENING || canSpeak();
    const button = element(
      'button',
      { type: 'button', class: 'level' },
      element('strong', {}, name),
      element('span', {}, isPossible ? task : `Needs a ${getRules().name} voice, which this device does not have`),
    );
    button.disabled = !isPossible;
    if (best) button.append(element('span', { class: 'level__best' }, `Best: ${formatScore(best)}`));
    button.addEventListener('click', () => onStart(level));
    return button;
  });
  return element('div', { class: 'levels' }, ...buttons);
}

interface ProgressActions {
  readonly onOpen: (question: Question) => void;
  readonly onDone: () => void;
  readonly onQuit: () => void;
}

/** During a round: one numbered button for each question. */
export function createProgressPanel(round: Round, actions: ProgressActions): HTMLElement[] {
  const steps = element('ol', { class: 'steps' });
  for (const [index, question] of round.questions.entries()) {
    const isFilled = round.getAnswer(question.id) !== '';
    const label = `Question ${index + 1}${isFilled ? ', filled in' : ''}`;
    const step = element('button', { type: 'button', 'aria-label': label }, String(index + 1));
    step.classList.toggle('is-filled', isFilled);
    step.addEventListener('click', () => actions.onOpen(question));
    steps.append(element('li', {}, step));
  }

  const done = createButton('Done', 'button button--primary', actions.onDone);
  done.disabled = round.answeredCount === 0;
  return [
    element(
      'p',
      { role: 'status' },
      `${levels[round.level].name}: ${round.answeredCount} of ${round.total}`,
      element('span', { class: 'wide-only' }, ' filled in'),
    ),
    createButton('Change level', 'link', actions.onQuit),
    steps,
    done,
  ];
}

interface ResultActions {
  readonly onRepeat: () => void;
  readonly onQuit: () => void;
}

/** After a round: the score, the answers and earlier results. */
export function createResultPanel(
  round: Round,
  isSaved: boolean,
  actions: ResultActions,
): HTMLElement[] {
  const outcomes = round.getOutcomes();
  const count = (grade: Grade): number =>
    outcomes.filter((outcome) => outcome.grade === grade).length;

  const panel = [
    element(
      'p',
      { role: 'status' },
      element('strong', { class: 'score' }, `${formatScore(round)} points`),
      ` ${levels[round.level].name}: ${count('correct')} correct, ${count('almost')} almost, ${count('wrong')} wrong`,
    ),
    createButton('Change level', 'link', actions.onQuit),
    createButton('New round', 'button button--primary', actions.onRepeat),
  ];
  if (!isSaved) {
    panel.push(element('p', { class: 'warning' }, 'Your browser did not allow the result to be saved.'));
  }
  return [
    ...panel,
    element(
      'details',
      { name: 'quiz-details' },
      element('summary', {}, 'See your answers'),
      element('ul', { class: 'answers' }, ...outcomes.map(createAnswerRow)),
    ),
    createHistory(() => {}),
  ];
}

const GRADE_NAMES: Record<Grade, string> = {
  correct: 'Correct',
  almost: 'Almost – look at the marked words',
  wrong: 'Wrong',
};

export function describeOutcome({ answer, grade }: Outcome): string {
  return answer ? GRADE_NAMES[grade] : 'No answer';
}

/** The solution, and the answer if it was not correct, with the words that differ marked. */
export function createCorrection({ answer, grade, solution }: Outcome): {
  solution: (Node | string)[];
  answer: (Node | string)[];
} {
  if (!answer || grade === 'correct') return { solution: [solution], answer: [] };

  const comparison = compareWords(answer, solution);
  return {
    solution: markDifferences(comparison.solution),
    answer: ['You wrote: ', element('span', { lang: getLanguage() }, ...markDifferences(comparison.answer))],
  };
}

function createAnswerRow(outcome: Outcome): HTMLElement {
  const { question, answer, grade } = outcome;
  const correction = createCorrection(outcome);
  const row = element(
    'li',
    { class: `answers__row answers__row--${grade}` },
    element('span', { class: 'answers__symbol', role: 'img', 'aria-label': grade }, SYMBOLS[grade]),
    element('strong', { lang: getLanguage() }, ...correction.solution),
    element('span', {}, question.prompt),
  );
  if (!answer) row.append(element('span', {}, 'No answer'));
  if (correction.answer.length > 0) row.append(element('span', {}, ...correction.answer));
  row.append(createSourceLine(question.sources));
  return row;
}

function createButton(label: string, className: string, action: () => void): HTMLButtonElement {
  const button = element('button', { type: 'button', class: className }, label);
  button.addEventListener('click', action);
  return button;
}
