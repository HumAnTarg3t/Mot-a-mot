import { element } from '../dom';
import { getLanguage, getRules } from '../language';
import { createAnswerForm } from '../quiz/answer-form';
import { formatRoute } from '../route';
import type { WordId } from '../vocabulary';
import { createSpeakButton } from '../word-card';
import { createButton, createButtons, createFeedback, createLesson, createRule } from './feedback';
import { joinEndings } from './format';
import { loadProgress, saveCompleted, saveSolved } from './progress';
import { StageRun, type Exercise } from './run';
import { SceneView } from './scene-view';
import type { Lesson, Stage } from './stage';
import { getStages } from './stages';

export function createStageView(stage: Stage, signal: AbortSignal): { main: HTMLElement; onMounted: () => void } {
  let run = new StageRun(stage, loadProgress().solved.get(stage.id));
  const stages = getStages();
  const number = stages.indexOf(stage) + 1;

  const chooseObject = (object: WordId): void => {
    if (run.choose(object)) ask();
  };
  const scene = new SceneView(stage, chooseObject, signal);
  const bar = element('progress', { 'aria-label': 'Right answers' });
  const count = element('p', { class: 'stage__count' });
  const panel = element('div', { class: 'stage__panel' });
  const main = element(
    'main',
    { class: 'game stage' },
    element(
      'div',
      { class: 'stage__heading' },
      element('p', {}, `Level ${number} · ${stage.cefr}`),
      element('h1', { tabindex: '-1' }, stage.title),
    ),
    element('div', { class: 'stage__progress' }, bar, count),
    element('div', { class: 'stage__content' }, scene.element, panel),
  );
  return { main, onMounted: start };

  function start(): void {
    if (stage.kind === 'write' && run.solved.size === 0) showLesson(stage.grammar, stage.lesson);
    else ask();
  }

  function update(current: Exercise | undefined): void {
    bar.max = run.total;
    bar.value = run.solved.size;
    count.textContent = `${run.solved.size} of ${run.total} right`;
    scene.show(current?.object, stage.kind === 'name' ? run.solved : new Set());
  }

  function show(...content: HTMLElement[]): void {
    panel.replaceChildren(...content);
  }

  function showLesson(grammar: string, lesson: Lesson): void {
    update(run.current);
    const begin = createButton('Start', ask);
    show(element('h2', { lang: getLanguage() }, capitalise(joinEndings(grammar))), ...createLesson(lesson), begin);
  }

  function ask(): void {
    const exercise = run.current;
    if (!exercise) {
      complete();
      return;
    }
    update(exercise);

    const { form, input } = createForm(exercise, (answer) => check(exercise, answer));
    const giveUp = createButton('I don’t know', () => check(exercise, ''), 'link');

    show(
      element('p', { class: 'stage__prompt' }, exercise.prompt),
      element('p', { class: 'stage__cue' }, exercise.cue),
      form,
      giveUp,
      ...(stage.kind === 'write' ? [createRule(stage.lesson)] : []),
    );
    input.focus({ preventScroll: true });
  }

  function createForm(
    { prompt }: Exercise,
    onAnswer: (answer: string) => void,
  ): ReturnType<typeof createAnswerForm> {
    const { form, input } = createAnswerForm({
      isSentence: stage.kind === 'write',
      label: `${prompt} In ${getRules().name}`,
      placeholder: `In ${getRules().name}…`,
      submitLabel: 'Check',
      value: '',
      onInput: () => {},
      onSubmit: () => {
        if (input.value.trim()) onAnswer(input.value.trim());
      },
    });
    return { form, input };
  }

  /** Lets one repeat something as many times as one likes. Nothing here is counted or saved. */
  function practise(exercise: Exercise): void {
    const solution = element('p', { class: 'stage__prompt', lang: getLanguage() }, exercise.solutions[0]);
    solution.hidden = true;
    const reveal = createButton('Show the answer', () => {
      solution.hidden = !solution.hidden;
      reveal.textContent = solution.hidden ? 'Show the answer' : 'Hide the answer';
      input.focus({ preventScroll: true });
    }, 'link');

    const { form, input } = createForm(exercise, (answer) => {
      const assessment = run.grade(answer, exercise);
      const again = createButton('Practise again', () => practise(exercise));
      show(
        createPracticeLabel(),
        ...createFeedback(exercise, answer, assessment),
        createButtons(again, createNextButton('button'), ...createSpeakButton(assessment.solution)),
      );
      again.focus({ preventScroll: true });
    });
    show(
      createPracticeLabel(),
      element('p', { class: 'stage__prompt' }, exercise.prompt),
      element('p', { class: 'stage__cue' }, exercise.cue),
      form,
      reveal,
      solution,
      createButtons(createNextButton('button')),
    );
    input.focus({ preventScroll: true });
  }

  function createNextButton(className?: string): HTMLButtonElement {
    return createButton(run.current ? 'Next' : 'Finish', ask, className);
  }

  function check(exercise: Exercise, answer: string): void {
    const assessment = run.answer(answer);
    saveSolved(stage.id, run.solved);
    const next = createNextButton();
    const isMissed = assessment.grade !== 'correct';
    update(exercise);
    show(
      ...createFeedback(exercise, answer, assessment),
      ...(isMissed
        ? [element('p', { class: 'stage__cue' }, 'This one comes back later in the level. You can practise it first.')]
        : []),
      createButtons(
        next,
        ...(isMissed ? [createButton('Practise', () => practise(exercise), 'button')] : []),
        ...createSpeakButton(assessment.solution),
      ),
    );
    next.focus({ preventScroll: true });
  }

  function complete(): void {
    saveCompleted(stage.id);
    update(undefined);

    const next = stages[stages.indexOf(stage) + 1];
    const rightAtOnce = run.total - run.missedCount;
    const again = createButton(
      'Play this level again',
      () => {
        run = new StageRun(stage);
        start();
      },
      'link',
    );
    const onwards = next
      ? element(
          'a',
          { class: 'button button--primary', href: formatRoute({ mode: 'game', stage: next.id }) },
          `Go to level ${number + 1}`,
        )
      : element('a', { class: 'button button--primary', href: formatRoute({ mode: 'game' }) }, 'All levels');
    show(
      element('h2', { role: 'status' }, `Level ${number} is completed`),
      element('p', {}, `You got ${rightAtOnce} of ${run.total} right at the first try.`),
      element(
        'p',
        {},
        next ? `Next: ${next.title} (${next.cefr}).` : `That was the last level. ${getRules().congratulations}`,
      ),
      createButtons(onwards, again),
    );
    onwards.focus({ preventScroll: true });
  }
}

function createPracticeLabel(): HTMLElement {
  return element('p', { class: 'stage__practice' }, 'Practice: this does not count');
}

function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
