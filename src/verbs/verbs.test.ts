import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguage } from '../language';
import { getSources } from '../sources';
import { getVerbs, type Verb } from './index';

afterEach(() => setLanguage('fr'));

function find(infinitive: string): Verb {
  const verb = getVerbs().find((candidate) => candidate.infinitive === infinitive);
  if (!verb) throw new Error(`There is no "${infinitive}"`);
  return verb;
}

function getForms(infinitive: string, tense: string): string[] {
  const found = find(infinitive)
    .conjugate()
    .flatMap(({ tenses }) => tenses)
    .find(({ id }) => id === tense);
  if (!found) throw new Error(`"${infinitive}" has no ${tense}`);
  return found.forms.map(({ person, text }) => (person === "j'" ? `j'${text}` : text));
}

describe('the French verbs', () => {
  it.each([
    ['parler', 'present', 'parle parles parle parlons parlez parlent'],
    ['finir', 'present', 'finis finis finit finissons finissez finissent'],
    ['attendre', 'present', "j'attends attends attend attendons attendez attendent"],
    ['manger', 'imparfait', 'mangeais mangeais mangeait mangions mangiez mangeaient'],
    ['commencer', 'passe-simple', 'commençai commenças commença commençâmes commençâtes commencèrent'],
    ['préférer', 'present', 'préfère préfères préfère préférons préférez préfèrent'],
    ['appeler', 'futur', "j'appellerai appelleras appellera appellerons appellerez appelleront"],
    ['être', 'subjonctif', 'sois sois soit soyons soyez soient'],
    ['venir', 'passe-simple', 'vins vins vint vînmes vîntes vinrent'],
    ['pouvoir', 'conditionnel', 'pourrais pourrais pourrait pourrions pourriez pourraient'],
    ['boire', 'subjonctif', 'boive boives boive buvions buviez boivent'],
    ['parler', 'imperatif', 'parle parlons parlez'],
    ['devoir', 'participe-passe', 'dû due dus dues'],
  ])('%s, %s', (infinitive, tense, forms) => {
    expect(getForms(infinitive, tense).join(' ')).toBe(forms);
  });

  it('use the right auxiliary, and agree after "être"', () => {
    expect(getForms('manger', 'passe-compose')[0]).toBe("j'ai mangé");
    expect(getForms('aller', 'passe-compose')).toEqual([
      'suis allé(e)',
      'es allé(e)',
      'est allé(e)',
      'sommes allé(e)s',
      'êtes allé(e)(s)',
      'sont allé(e)s',
    ]);
    expect(getForms('se lever', 'passe-compose')[0]).toBe('me suis levé(e)');
    expect(getForms("s'asseoir", 'passe-compose')[3]).toBe('nous sommes assis(es)');
  });

  it('have both spellings when there are two', () => {
    expect(getForms('payer', 'present')[0]).toBe('paie / paye');
    expect(getForms('se lever', 'imperatif')).toEqual(['lève-toi', 'levons-nous', 'levez-vous']);
  });

  it('only use "il" for the weather', () => {
    expect(getForms('pleuvoir', 'present')).toEqual(['pleut']);
    expect(getForms('falloir', 'futur')).toEqual(['faudra']);
    expect(() => getForms('falloir', 'imperatif')).toThrow();
  });

  it('know which ones are regular', () => {
    expect(find('manger').isRegular).toBe(true);
    expect(find('manger').note).toContain('mangeons');
    expect(find('parler').note).toBeUndefined();
    expect(find('faire').isRegular).toBe(false);
  });
});

describe('the Norwegian verbs', () => {
  beforeEach(() => setLanguage('nb'));

  it.each([
    ['å spise', 'spiste', 'har spist'],
    ['å kaste', 'kastet / kasta', 'har kastet / har kasta'],
    ['å bo', 'bodde', 'har bodd'],
    ['å gå', 'gikk', 'har gått'],
    ['å synge', 'sang', 'har sunget'],
  ])('%s, %s, %s', (infinitive, past, perfect) => {
    expect(getForms(infinitive, 'preteritum')).toEqual([past]);
    expect(getForms(infinitive, 'presens-perfektum')).toEqual([perfect]);
  });

  it('have a passive only when somebody can be affected', () => {
    expect(getForms('å skrive', 's-passiv')).toEqual(['skrives']);
    expect(getForms('å skrive', 'bli-passiv')).toContain('ble skrevet');
    expect(() => getForms('å sove', 's-passiv')).toThrow();
    expect(() => getForms('å kunne', 'imperativ')).toThrow();
  });
});

describe.each(['fr', 'nb'] as const)('every verb in %s', (language) => {
  beforeEach(() => setLanguage(language));

  it('has forms, explanations and sources for every tense', () => {
    const verbs = getVerbs();
    expect(verbs.length).toBeGreaterThan(150);
    expect(new Set(verbs.map(({ infinitive }) => infinitive)).size).toBe(verbs.length);
    for (const verb of verbs) {
      const tenses = verb.conjugate().flatMap((mood) => mood.tenses);
      expect(tenses.length, verb.infinitive).toBeGreaterThan(4);
      for (const { id, forms, rule, use, sources } of tenses) {
        const name = `${verb.infinitive}, ${id}`;
        expect(forms.length, name).toBeGreaterThan(0);
        expect(rule.length, name).toBeGreaterThan(5);
        expect(use.length, name).toBeGreaterThan(3);
        expect(getSources(sources).length, name).toBeGreaterThan(0);
        for (const { accepted } of forms) {
          for (const form of accepted) expect(form, name).toMatch(/^[\p{L}' -]+$/u);
        }
      }
    }
  });
});
