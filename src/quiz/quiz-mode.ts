import { element } from '../dom';
import { onSelect, WORD_SELECTOR, type Selection } from '../drawing';
import { getLanguage, getRules } from '../language';
import type { PlaceId } from '../places';
import type { Sign, SignContent } from '../sign';
import { createSourceButton } from '../sources/source-list';
import { onVoicesChanged, speak } from '../speech';
import type { View } from '../views';
import { getWord, type WordId } from '../vocabulary';
import { createEntrance, createSpeakButton } from '../word-card';
import { createAnswerForm } from './answer-form';
import type { Grade } from './grade';
import { findNearest, findVisiblePoint, getId, type Item } from './locate';
import {
  createCorrection,
  createProgressPanel,
  createResultPanel,
  createStartPanel,
  describeOutcome,
} from './panels';
import { pickQuestions, type Level, type Question } from './question';
import { findLastGrades, loadCurrentResults, saveResult } from './results';
import { Round } from './round';

const MARKS = ['is-question', 'is-filled', 'is-correct', 'is-almost', 'is-wrong'];

/** Kept while the app is open, so that a round survives a trip to another place. */
const rounds = new Map<string, Round>();

export function startQuizMode(place: PlaceId, view: View, sign: Sign, signal: AbortSignal): void {
  const language = getLanguage();
  const { name: languageName } = getRules();
  const roundKey = `${language} ${place}`;
  let round = rounds.get(roundKey);
  let isSaved = true;

  const items = [...view.canvas.querySelectorAll<Item>(WORD_SELECTOR)];
  const ids = [...new Set(items.map(getId))];
  /** Holds the question when listening. Kept apart, so that typing does not redraw it. */
  const heard = element('div', { class: 'heard' });
  const panel = element('div', { class: 'quiz-panel' });
  const bar = element('section', { class: 'quiz-bar', 'aria-label': 'Quiz' }, heard, panel);
  view.page.append(bar);

  onSelect(view.canvas, open, signal);
  // The keyboard of a phone makes the page smaller while one is answering.
  window.addEventListener(
    'resize',
    () => {
      if (sign.isActive) sign.reveal(getObscuredHeight());
    },
    { signal },
  );
  onVoicesChanged(() => {
    if (!round) update();
  }, signal);

  update();
  if (round?.isListening && !round.isFinished && round.firstUnanswered) {
    showHeard(round, round.firstUnanswered);
  }

  // --- The course of a round ---

  function start(level: Level): void {
    round = new Round(level, pickQuestions(ids, level, findLastGrades(loadCurrentResults(), level)));
    rounds.set(roundKey, round);
    clear();

    const [first] = round.questions;
    if (first) goTo(first);
  }

  function finish(current: Round): void {
    current.finish();
    const grades: Partial<Record<WordId, Grade>> = {};
    for (const { question, grade } of current.getOutcomes()) grades[question.id] = grade;
    isSaved = saveResult({
      finishedAt: new Date().toISOString(),
      language,
      place,
      level: current.level,
      points: current.points,
      total: current.total,
      grades,
    });
    clear();
  }

  function quit(): void {
    round = undefined;
    rounds.delete(roundKey);
    clear();
  }

  function clear(): void {
    sign.hide();
    heard.replaceChildren();
    update();
  }

  function goTo(question: Question): void {
    if (round?.isListening) {
      showHeard(round, question);
      speak(question.solutions[0]);
      return;
    }
    const target = findNearest(items.filter((item) => getId(item) === question.id), view.scroller);
    if (!target) return;

    sign.hide(); // It could cover the object.
    let point = findVisiblePoint(target, view.scroller);
    if (!point) {
      target.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      point = findVisiblePoint(target, view.scroller);
    }
    open({ id: question.id, target, ...(point && { point }) });
    sign.reveal(getObscuredHeight());
  }

  function goToNext(current: Round, { id }: Question): void {
    const next = current.getNextUnanswered(id);
    if (next) {
      goTo(next);
      return;
    }
    sign.hide();
    panel.querySelector<HTMLElement>('.button--primary')?.focus();
  }

  // --- Asking ---

  function open(selection: Selection): void {
    const question = round?.getQuestion(selection.id);
    if (!round || !question || (round.isListening && !round.isFinished)) {
      sign.show(selection, createOtherCard(selection));
    } else if (round.isFinished) {
      sign.show(selection, createAnswerCard(selection, round, question));
    } else {
      ask(selection, round, question);
    }
  }

  function ask(selection: Selection, current: Round, question: Question): void {
    const { form, input } = createForm(current, question, `${question.prompt} In ${languageName}`, `In ${languageName}…`);
    sign.show(selection, {
      text: createPrompt(question, current.level),
      controls: [form, ...createEntrance(selection.target, 'quiz')],
    });
    input.focus({ preventScroll: true });
  }

  function showHeard(current: Round, question: Question): void {
    const position = current.questions.indexOf(question) + 1;
    const play = element('button', { type: 'button', class: 'button button--primary' }, 'Play again');
    play.addEventListener('click', () => speak(question.solutions[0]));

    const { form, input } = createForm(
      current,
      question,
      `Word ${position}, in ${languageName}`,
      'What do you hear?',
    );
    heard.replaceChildren(
      element('p', { role: 'status' }, `Word ${position} of ${current.total}`),
      play,
      form,
    );
    input.focus({ preventScroll: true });
  }

  function createForm(
    current: Round,
    question: Question,
    label: string,
    placeholder: string,
  ): ReturnType<typeof createAnswerForm> {
    return createAnswerForm({
      isSentence: current.level === 2 || current.level === 3,
      label,
      placeholder,
      value: current.getAnswer(question.id),
      onInput: (answer) => {
        current.setAnswer(question.id, answer);
        update();
      },
      submitLabel: 'Next',
      onSubmit: () => goToNext(current, question),
    });
  }

  function createAnswerCard({ target }: Selection, current: Round, question: Question): SignContent {
    const outcome = current.getOutcome(question);
    const correction = createCorrection(outcome);
    const text = [
      element('p', { class: getTitleClass(current.level), lang: language }, ...correction.solution),
      element('p', { class: 'sign__details' }, question.prompt),
      element('p', { class: 'sign__details' }, describeOutcome(outcome)),
    ];
    if (correction.answer.length > 0) {
      text.push(element('p', { class: 'sign__details' }, ...correction.answer));
    }
    return {
      text,
      controls: [
        ...createSpeakButton(outcome.solution),
        ...createEntrance(target, 'quiz'),
        ...createSourceButton(question.sources),
      ],
    };
  }

  /** For objects that are not being asked about. Buildings can still be entered. */
  function createOtherCard({ id, target }: Selection): SignContent {
    let status = 'Choose a level to start';
    if (round) status = 'Not in this round';
    // Must not reveal which of the objects one is going to hear.
    if (round?.isListening && !round.isFinished) status = 'Listen, and write the words below';
    return {
      text: [
        element('p', { class: 'sign__title' }, getWord(id).en),
        element('p', { class: 'sign__details' }, status),
      ],
      controls: createEntrance(target, 'quiz'),
    };
  }

  // --- Showing the state ---

  function update(): void {
    const showsObjects = round !== undefined && (round.isFinished || !round.isListening);
    view.canvas.classList.toggle('is-quizzing', showsObjects);
    for (const item of items) {
      const id = getId(item);
      item.classList.remove(...MARKS);
      if (showsObjects) item.classList.add(...getMarks(id));

      // Room names are written out, so they have to hide their answer.
      if (item instanceof HTMLElement) {
        const { en, name } = getWord(id);
        item.lang = round?.isFinished ? language : 'en';
        item.textContent = round?.isFinished ? name : en;
      }
    }
    panel.replaceChildren(...createPanel());
  }

  function getMarks(id: WordId): string[] {
    const question = round?.getQuestion(id);
    if (!round || !question) return [];
    if (round.isFinished) return ['is-question', `is-${round.getOutcome(question).grade}`];
    return round.getAnswer(id) ? ['is-question', 'is-filled'] : ['is-question'];
  }

  function createPanel(): HTMLElement[] {
    if (!round) return createStartPanel(place, start);

    const current = round;
    return current.isFinished
      ? createResultPanel(current, isSaved, { onRepeat: () => start(current.level), onQuit: quit })
      : createProgressPanel(current, { onOpen: goTo, onDone: () => finish(current), onQuit: quit });
  }

  /** In a building the page scrolls behind the bar. The map ends where the bar begins. */
  function getObscuredHeight(): number {
    return view.scroller ? 0 : bar.offsetHeight;
  }
}

function getTitleClass(level: Level): string {
  return level === 2 || level === 3 ? 'sign__title sign__title--sentence' : 'sign__title';
}

function createPrompt({ prompt, tense }: Question, level: Level): HTMLElement[] {
  const text = [element('p', { class: getTitleClass(level) }, prompt)];
  if (tense) {
    text.push(element('p', { class: 'sign__details' }, 'Use the ', element('em', { lang: getLanguage() }, tense)));
  }
  return text;
}
