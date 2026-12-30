import { element } from '../dom';
import { createButton, createButtons, createFeedback, createLesson, createRule } from '../game/feedback';
import { formatExplanation } from '../game/format';
import { getLanguage, getRules } from '../language';
import { createTenseTable } from '../menu/verb-list';
import { createAnswerForm } from '../quiz/answer-form';
import { formatDate, formatScore } from '../quiz/format';
import { gradeForm, POINTS, type Assessment } from '../quiz/grade';
import { createSpeakButton } from '../word-card';
import { loadTopicResults, savePracticeResult } from './results';
import type { Choices, PracticeQuestion, Setting, Topic, TopicId } from './topic';

const LENGTH = 10;

interface Answer extends Assessment {
  readonly question: PracticeQuestion;
  readonly answer: string;
}

/** Kept while the app is open, so that one does not have to choose again for each round. */
const remembered = new Map<string, Choices>();

export function createPracticeView(id: TopicId, topic: Topic): { main: HTMLElement; onMounted: () => void } {
  const key = `${getLanguage()} ${id}`;
  let choices: Choices =
    remembered.get(key) ?? Object.fromEntries(topic.settings.map((setting) => [setting.id, setting.initial]));

  const bar = element('progress', { 'aria-label': 'Questions answered' });
  const count = element('p', { class: 'stage__count' });
  const progress = element('div', { class: 'stage__progress' }, bar, count);
  const panel = element('div', { class: 'stage__panel' });
  const main = element(
    'main',
    { class: 'game stage practice' },
    element('div', { class: 'stage__heading' }, element('h1', { tabindex: '-1' }, topic.title)),
    progress,
    panel,
  );
  return { main, onMounted: showStart };

  function show(...content: HTMLElement[]): void {
    panel.replaceChildren(...content);
  }

  // --- Before a round ---

  function showStart(): void {
    progress.hidden = true;
    const start = createButton('Start', () => startRound(topic.createQuestions(LENGTH, choices), true));
    const [last] = loadTopicResults(id);
    show(
      element('p', {}, topic.description),
      ...topic.settings.map(createSetting),
      createButtons(start),
      ...(last ? [element('p', { class: 'stage__cue' }, `Last time: ${formatScore(last)}, ${formatDate(last.finishedAt)}.`)] : []),
      element('h2', {}, 'What you need to know'),
      ...createLesson(topic.lesson),
    );
  }

  function createSetting({ id: setting, label, allowsSeveral, options }: Setting): HTMLElement {
    const chosen = new Set(choices[setting]);
    const buttons = options.map(([value, name]) => {
      const button = element('button', { type: 'button', 'aria-pressed': String(chosen.has(value)) }, name);
      button.addEventListener('click', () => {
        if (!allowsSeveral) {
          chosen.clear();
          chosen.add(value);
        } else if (chosen.has(value) && chosen.size > 1) chosen.delete(value);
        else chosen.add(value);

        for (const [index, other] of buttons.entries()) {
          other.setAttribute('aria-pressed', String(chosen.has(options[index]?.[0] ?? '')));
        }
        choices = { ...choices, [setting]: [...chosen] };
        remembered.set(key, choices);
      });
      return button;
    });
    return element(
      'div',
      { class: 'setting' },
      element('p', {}, label, ...(allowsSeveral ? [element('span', {}, ' (one or more)')] : [])),
      element('div', { class: 'filter', role: 'group', 'aria-label': label }, ...buttons),
    );
  }

  // --- During a round ---

  /** The questions one got wrong can be practised afterwards, and that does not count. */
  function startRound(questions: readonly PracticeQuestion[], counts: boolean): void {
    const answers: Answer[] = [];
    ask();

    function update(): void {
      progress.hidden = false;
      bar.max = questions.length;
      bar.value = answers.length;
      const position = Math.min(answers.length + 1, questions.length);
      count.textContent = `Question ${position} of ${questions.length}`;
    }

    function ask(): void {
      const question = questions[answers.length];
      if (!question) {
        finish();
        return;
      }
      update();
      const { form, input } = createAnswerForm({
        isSentence: false,
        label: `${question.prompt} ${question.cue}`,
        placeholder: 'Your answer…',
        submitLabel: 'Check',
        value: '',
        onInput: () => {},
        onSubmit: () => {
          if (input.value.trim()) check(question, input.value.trim());
        },
      });
      show(
        ...createQuestion(question),
        form,
        createButton('I don’t know', () => check(question, ''), 'link'),
        createRule(topic.lesson),
      );
      input.focus({ preventScroll: true });
    }

    function check(question: PracticeQuestion, answer: string): void {
      const assessment = gradeForm(answer, question.solutions);
      answers.push({ question, answer, ...assessment });
      bar.value = answers.length;
      const next = createButton(answers.length < questions.length ? 'Next' : 'See the result', ask);
      show(
        ...createDrawing(question),
        ...createFeedback(question, answer, assessment),
        ...createOtherForms(question),
        createButtons(next, ...createSpeakButton(assessment.solution)),
      );
      next.focus({ preventScroll: true });
    }

    function finish(): void {
      const points = answers.reduce((sum, { grade }) => sum + POINTS[grade], 0);
      const score = { points, total: answers.length };
      const isSaved =
        !counts ||
        savePracticeResult({ finishedAt: new Date().toISOString(), language: getLanguage(), topic: id, ...score });
      const mistakes = answers.filter(({ grade }) => grade !== 'correct');

      progress.hidden = true;
      const again = createButton('New round', () => startRound(topic.createQuestions(LENGTH, choices), true));
      show(
        element('h2', { role: 'status' }, `${formatScore(score)} points`),
        element('p', {}, describe(mistakes)),
        ...(isSaved ? [] : [element('p', {}, 'Your browser did not allow the result to be saved.')]),
        ...(mistakes.length > 0 ? [element('ul', { class: 'answers' }, ...mistakes.map(createMistake))] : []),
        createButtons(
          again,
          ...(mistakes.length > 0
            ? [createButton('Practise the mistakes', () => startRound(mistakes.map(({ question }) => question), false), 'button')]
            : []),
          createButton('Change the settings', showStart, 'link'),
        ),
      );
      again.focus({ preventScroll: true });
    }
  }
}

function describe(mistakes: readonly Answer[]): string {
  if (mistakes.length === 0) return `Everything was right. ${getRules().congratulations}`;
  const hasSlips = mistakes.some(({ grade }) => grade === 'almost');
  const list = 'This is what was not right:';
  return hasSlips ? `Accents and hyphens that are off give half a point. ${list}` : list;
}

function createDrawing({ drawing, prompt }: PracticeQuestion): HTMLElement[] {
  if (drawing === undefined) return [];
  const figure = element('div', { class: 'practice__drawing', role: 'img', 'aria-label': prompt });
  figure.innerHTML = drawing; // Safe: made by the app itself.
  return [figure];
}

function createOtherForms({ tense }: PracticeQuestion): HTMLElement[] {
  if (tense === undefined) return [];
  return [
    element(
      'details',
      { class: 'stage__rule tense' },
      element('summary', {}, 'Show every person'),
      createTenseTable(tense),
    ),
  ];
}

function createQuestion(question: PracticeQuestion): HTMLElement[] {
  const { prompt, cue, isForeign } = question;
  return [
    ...createDrawing(question),
    element('p', { class: 'stage__prompt', ...(isForeign && { lang: getLanguage() }) }, prompt),
    element('p', { class: 'stage__cue' }, ...formatExplanation(cue)),
  ];
}

function createMistake({ question, answer, grade }: Answer): HTMLElement {
  return element(
    'li',
    { class: `answers__row answers__row--${grade}` },
    element('span', { class: 'answers__symbol', role: 'img', 'aria-label': grade }, grade === 'almost' ? '≈' : '✗'),
    element('strong', { lang: getLanguage() }, question.solutions[0]),
    element('span', {}, question.prompt),
    element('span', {}, answer ? `You wrote: ${answer}` : 'No answer'),
  );
}
