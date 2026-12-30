import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { LANGUAGES, setLanguage } from '../language';
import { expandAlternatives } from '../quiz/sentences/sentence';
import { getSources } from '../sources';
import { isWordId } from '../vocabulary';
import { explain } from './explain';
import { getSceneSvg } from './scene';
import { ALL_STAGES, stages } from './stages';

it('no two stages have the same id', () => {
  expect(new Set(ALL_STAGES.map(({ id }) => id)).size).toBe(ALL_STAGES.length);
});

describe.each(LANGUAGES)('stages in %s', (language) => {
  const own = stages[language];
  const writing = own.flatMap((stage) => (stage.kind === 'write' ? [stage] : []));

  beforeEach(() => setLanguage(language));
  afterEach(() => setLanguage('fr'));

  it('have an id that starts with the language level', () => {
    const prefix = language === 'fr' ? '' : `${language}-`;
    for (const { id, cefr } of own) {
      expect(id).toMatch(new RegExp(`^${prefix}${cefr.toLowerCase()}-\\d$`));
    }
  });

  it.each(own.map((stage) => [stage.id, stage] as const))('%s has a drawing', (_id, stage) => {
    expect(getSceneSvg(stage.scene)).toContain('data-word=');
  });

  it.each(writing.map((stage) => [stage.id, stage] as const))('%s has valid tasks', (_id, stage) => {
    const svg = getSceneSvg(stage.scene);
    expect(stage.tasks).toHaveLength(8);
    expect(stage.lesson.examples.length).toBeGreaterThanOrEqual(3);
    expect(getSources(stage.lesson.sources).length).toBeGreaterThan(0);

    for (const { object, en, cue, answers, why, sources } of stage.tasks) {
      expect(isWordId(object)).toBe(true);
      expect(svg, `${object} is not in the drawing`).toContain(`data-word="${object}"`);
      expect(cue).not.toBe('');
      expect(why).toMatch(/\.$/);
      // Every «word» is closed again.
      expect(why.replace(/«[^«»]+»/g, '')).not.toMatch(/[«»]/);
      expect(getSources(sources).length).toBeGreaterThan(0);
      for (const text of [en, ...answers.flatMap(expandAlternatives)]) {
        expect(text).toMatch(/^[\p{Lu}«][^[\]{}|;]*[.?!]$/u);
        expect(text).not.toMatch(/ {2}|[’…]/);
      }
    }
    expect(new Set(stage.tasks.map(({ en }) => en)).size).toBe(8);
  });

  it('can say what is wrong with every answer', () => {
    for (const { tasks } of writing) {
      for (const { answers } of tasks) {
        const [solution = ''] = expandAlternatives(answers[0]);
        const explanations = explain(solution.replace(/\S+$/, 'zut'), solution);
        expect(explanations.length).toBeGreaterThan(0);
        for (const { sources } of explanations) getSources(sources);
      }
    }
  });
});
