import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguage } from '../language';
import { gradeForm } from '../quiz/grade';
import { getSources } from '../sources';
import { getVerbs } from '../verbs';
import { createVerbQuestion, findTense } from './conjugation';
import { getTopic, TOPICS } from './index';
import { createNumberQuestion } from './numbers';
import { createPlacementQuestion, prepositions } from './placement';
import type { Relation } from './scene';
import { spellFrench, spellNorwegian } from './spell-number';
import type { Choices, PracticeQuestion } from './topic';
import { createAll } from './weekdays';

afterEach(() => setLanguage('fr'));

const grade = (answer: string, { solutions }: PracticeQuestion): string => gradeForm(answer, solutions).grade;

describe('French numbers', () => {
  it.each([
    [0, 'zéro'],
    [16, 'seize'],
    [17, 'dix-sept'],
    [21, 'vingt et un'],
    [22, 'vingt-deux'],
    [70, 'soixante-dix'],
    [71, 'soixante et onze'],
    [77, 'soixante-dix-sept'],
    [80, 'quatre-vingts'],
    [81, 'quatre-vingt-un'],
    [91, 'quatre-vingt-onze'],
    [99, 'quatre-vingt-dix-neuf'],
    [100, 'cent'],
    [101, 'cent un'],
    [200, 'deux cents'],
    [280, 'deux cent quatre-vingts'],
    [201, 'deux cent un'],
    [1000, 'mille'],
    [1999, 'mille neuf cent quatre-vingt-dix-neuf'],
    [2000, 'deux mille'],
    [80_000, 'quatre-vingt mille'],
    [200_000, 'deux cent mille'],
    [234_567, 'deux cent trente-quatre mille cinq cent soixante-sept'],
  ])('%i is %s', (n, words) => {
    expect(spellFrench(n)[0]).toBe(words);
  });

  it('can have hyphens everywhere, and the short names from Switzerland and Belgium', () => {
    expect(spellFrench(201)).toContain('deux-cent-un');
    expect(spellFrench(71)).toContain('septante et un');
    expect(spellFrench(80)).toContain('huitante');
    expect(spellFrench(95)).toContain('nonante-cinq');
  });

  it('are different from each other', () => {
    const all = Array.from({ length: 1001 }, (_, n) => spellFrench(n)).flat();
    expect(new Set(all).size).toBe(all.length);
  });
});

describe('Norwegian numbers', () => {
  it.each([
    [7, 'sju'],
    [21, 'tjueen'],
    [40, 'førti'],
    [55, 'femtifem'],
    [100, 'hundre'],
    [101, 'hundre og en'],
    [266, 'to hundre og sekstiseks'],
    [1048, 'tusen og førtiåtte'],
    [1234, 'ett tusen to hundre og trettifire'],
    [2804, 'to tusen åtte hundre og fire'],
    [21_500, 'tjueen tusen fem hundre'],
  ])('%i is %s', (n, words) => {
    expect(spellNorwegian(n)[0]).toBe(words);
  });

  it('have other forms that are right as well', () => {
    expect(spellNorwegian(27)).toContain('tjuesyv');
    expect(spellNorwegian(100)).toContain('ett hundre');
    expect(spellNorwegian(200)).toContain('tohundre');
  });

  it('are different from each other', () => {
    const all = Array.from({ length: 1001 }, (_, n) => spellNorwegian(n)).flat();
    expect(new Set(all).size).toBe(all.length);
  });
});

describe('number questions', () => {
  it('accept digits with and without a space', () => {
    const question = createNumberQuestion(2345, false);
    for (const answer of ['2345', '2 345', '2.345']) expect(grade(answer, question)).toBe('correct');
    expect(grade('2354', question)).toBe('wrong');
  });

  it('see a missing hyphen as a slip, but not a missing "s"', () => {
    expect(grade('vingt deux', createNumberQuestion(22, true))).toBe('almost');
    expect(grade('quatre-vingt', createNumberQuestion(80, true))).toBe('wrong');
  });
});

describe('weekday questions', () => {
  const findQuestion = (prompt: string): PracticeQuestion => {
    const question = createAll().find((candidate) => candidate.prompt === prompt);
    if (!question) throw new Error(`There is no "${prompt}"`);
    return question;
  };

  it('go around at the end of the week', () => {
    expect(grade('lundi', findQuestion('Which day comes after dimanche?'))).toBe('correct');
    expect(grade('dimanche', findQuestion('Which day comes before lundi?'))).toBe('correct');
    expect(grade('mardi', findQuestion('Today is dimanche. Which day is it the day after tomorrow?'))).toBe('correct');
  });

  it('know the difference between once and every week', () => {
    expect(grade('le mardi', findQuestion('on Tuesdays (every week)'))).toBe('correct');
    expect(grade('tous les mardis', findQuestion('on Tuesdays (every week)'))).toBe('correct');
    expect(grade('tous les mardi', findQuestion('on Tuesdays (every week)'))).toBe('wrong');
    expect(grade('le mardi', findQuestion('on Tuesday (this week)'))).toBe('wrong');
    setLanguage('nb');
    expect(grade('på tirsdag', findQuestion('on Tuesday (this week)'))).toBe('correct');
    expect(grade('på tirsdager', findQuestion('on Tuesdays (every week)'))).toBe('correct');
  });
});

describe('placement questions', () => {
  it('melt "de" and "le" together', () => {
    const question = createPlacementQuestion('next-to', 'ball', 'bench');
    expect(question.prompt).toBe('The ball is next to the bench.');
    expect(grade('à côté du banc', question)).toBe('correct');
    expect(grade('La balle est à côté du banc.', question)).toBe('correct');
    expect(grade('à côté de le banc', question)).toBe('wrong');
    expect(grade("à côté de l'arbre", createPlacementQuestion('next-to', 'cat', 'tree'))).toBe('correct');
  });

  it('accept what means the same', () => {
    const between = createPlacementQuestion('between', 'cat', 'tree');
    expect(grade('entre les deux arbres', between)).toBe('correct');
    expect(grade('entre les arbres', between)).toBe('correct');
    setLanguage('nb');
    expect(grade('mellom trærne', createPlacementQuestion('between', 'cat', 'tree'))).toBe('correct');
    expect(grade('ved siden av huset', createPlacementQuestion('next-to', 'ball', 'house'))).toBe('correct');
  });

  it('have a drawing for everything', () => {
    for (const [relation, { scenes }] of Object.entries(prepositions)) {
      for (const [thing, other] of scenes) {
        const { drawing = '' } = createPlacementQuestion(relation as Relation, thing, other);
        const svg = new DOMParser().parseFromString(drawing, 'image/svg+xml');
        expect(svg.querySelector('parsererror'), relation).toBeNull();
        expect(drawing, relation).not.toContain('undefined');
        expect(drawing, relation).not.toContain('NaN');
      }
    }
  });
});

describe('verb questions', () => {
  function ask(infinitive: string, id: string, person?: string): PracticeQuestion {
    const verb = getVerbs().find((candidate) => candidate.infinitive === infinitive);
    const tense = verb && findTense(verb, id);
    const form = tense?.forms.find((candidate) => candidate.person === person);
    if (!verb || !tense || !form) throw new Error(`There is no ${infinitive}, ${id}, ${person}`);
    return createVerbQuestion(verb, tense, form);
  }

  it('can be answered with and without the pronoun', () => {
    const question = ask('manger', 'present', 'nous');
    expect(grade('nous mangeons', question)).toBe('correct');
    expect(grade('mangeons', question)).toBe('correct');
    expect(grade('mangons', question)).toBe('wrong');
    expect(grade("j'ai mangé", ask('manger', 'passe-compose', "j'"))).toBe('correct');
    expect(grade("qu'ils soient", ask('être', 'subjonctif', 'ils / elles'))).toMatch(/correct|wrong/);
  });

  it('ask for either "il" or "elle", and the participle has to agree', () => {
    for (let i = 0; i < 20; i++) {
      const question = ask('aller', 'passe-compose', 'il / elle');
      const isFeminine = question.prompt.endsWith('elle');
      expect(grade('est allée', question)).toBe(isFeminine ? 'correct' : 'wrong');
      expect(grade('est allé', question)).toBe(isFeminine ? 'wrong' : 'correct');
    }
  });

  it('accept both spellings when there are two', () => {
    const question = ask('payer', 'present', 'il / elle');
    expect(grade('paie', question)).toBe('correct');
    expect(grade('paye', question)).toBe('correct');
    setLanguage('nb');
    expect(grade('kasta', ask('å kaste', 'preteritum'))).toBe('correct');
    expect(grade('jeg har kastet', ask('å kaste', 'presens-perfektum'))).toBe('correct');
  });
});

describe.each(['fr', 'nb'] as const)('every topic in %s', (language) => {
  beforeEach(() => setLanguage(language));

  const getInitial = (id: (typeof TOPICS)[number]): Choices =>
    Object.fromEntries(getTopic(id).settings.map((setting) => [setting.id, setting.initial]));

  it.each(TOPICS)('%s has questions with answers and sources', (id) => {
    for (let round = 0; round < 10; round++) {
      const questions = getTopic(id).createQuestions(10, getInitial(id));
      expect(questions).toHaveLength(10);
      expect(new Set(questions.map(({ prompt, cue }) => prompt + cue)).size).toBe(10);
      for (const question of questions) {
        for (const solution of question.solutions) expect(grade(solution, question), solution).toBe('correct');
        expect(question.why).toContain('«');
        expect(getSources(question.sources).length).toBeGreaterThan(0);
      }
    }
    expect(getSources(getTopic(id).lesson.sources).length).toBeGreaterThan(0);
  });

  it('keeps to what one has chosen', () => {
    const { createQuestions, settings } = getTopic('conjugation');
    for (const [tense, name] of settings[1]?.options ?? []) {
      const questions = createQuestions(10, { kind: ['irregular'], tenses: [tense] });
      expect(questions.length, name).toBe(10);
      expect(questions.every(({ prompt }) => prompt.includes(name)), name).toBe(true);
    }
    const small = getTopic('numbers').createQuestions(10, { range: ['20'], direction: ['words'] });
    expect(small.every(({ prompt }) => Number(prompt) <= 20)).toBe(true);
  });
});
