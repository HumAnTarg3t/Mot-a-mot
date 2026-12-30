import { afterEach, describe, expect, it } from 'vitest';
import { setLanguage } from '../language';
import { explain as explainWithSources } from './explain';

const explain = (answer: string, solution: string): string[] =>
  explainWithSources(answer, solution).map(({ text }) => text);

afterEach(() => setLanguage('fr'));

describe('explain', () => {
  it('has nothing to say about a correct answer', () => {
    expect(explain('je mange une baguette', 'Je mange une baguette.')).toEqual([]);
  });

  it.each([
    ['Je mange un baguette', 'Je mange une baguette.', '«baguette» is feminine, so it is «une», not «un».'],
    ['le école', "l'école", "«le» becomes «l'» before a vowel sound: «l'école»."],
    ['le bus sont pleins', 'Les bus sont pleins.', '«bus» is plural, so it is «les», not «le».'],
    ['Je vois les bus', 'Je vois le bus.', '«bus» is singular, so it is «le», not «les».'],
    ['la fleurs', 'les fleurs', '«fleurs» is plural, so it is «les», not «la».'],
    ['Nous avons mange', 'Nous avons mangé.', 'Look at the accents: «mange» is written «mangé».'],
    ['la grand mère', 'la grand-mère', '«grand-mère» is written with a hyphen.'],
    ['Je sors de le café', 'Je sors du café.', '«de» and «le» always melt together to «du».'],
    ['Je ne mange le pain', 'Je ne mange pas le pain.', '«pas» is missing after «mange».'],
    ['Je mange du pain pas', 'Je mange du pain.', '«pas» does not belong here.'],
    ['Le chien dort', 'Le chat dort.', '«chien» means “dog”. Here it is «chat».'],
    ['Ils mange une pomme', 'Ils mangent une pomme.', 'Look at the ending: it should be «mangent», not «mange».'],
    ['la boulangrie', 'la boulangerie', '«boulangrie» is spelt «boulangerie».'],
    ['Je bois un croissant', 'Je veux un croissant.', 'It should be «veux», not «bois».'],
    ['Une rouge pomme', 'Une pomme rouge.', 'All the words are right, but not the order.'],
  ])('%s → %s', (answer, solution, explanation) => {
    expect(explain(answer, solution)).toEqual([explanation]);
  });

  it('explains every word when several in a row are wrong', () => {
    expect(explain('Je voudrai un crepe', 'Je voudrais une crêpe.')).toEqual([
      'Look at the ending: it should be «voudrais», not «voudrai».',
      '«crêpe» is feminine, so it is «une», not «un».',
      'Look at the accents: «crepe» is written «crêpe».',
    ]);
  });

  it('keeps to the most important when almost everything is wrong', () => {
    expect(explain('a b c d e f sept', 'Un deux trois quatre cinq six sept.')).toHaveLength(4);
  });

  it('does not go through something else altogether word by word', () => {
    expect(explain('sur le banc', 'loin de la maison')).toEqual([]);
  });

  it('tells where one can check it', () => {
    const [explanation] = explainWithSources('Je mange un baguette', 'Je mange une baguette.');
    expect(explanation?.sources).toEqual(['word:baguette']);
  });

  it.each([
    ['Jeg har en hus', 'Jeg har et hus.', '«hus» is neuter, so it is «et», not «en».'],
    ['Det er et stol', 'Det er en stol.', '«stol» is masculine, so it is «en», not «et».'],
    ['Han går pa skolen', 'Han går på skolen.', 'Look at the letters: «pa» is written «på».'],
    ['Hunden sover', 'Katten sover.', '«Hunden» means “dog”. Here it is «Katten».'],
    ['I går jeg spiste', 'I går spiste jeg.', 'All the words are right, but not the order.'],
    ['Jeg spise brød', 'Jeg spiser brød.', 'Look at the ending: it should be «spiser», not «spise».'],
  ])('in Norwegian: %s → %s', (answer, solution, explanation) => {
    setLanguage('nb');
    expect(explain(answer, solution)).toEqual([explanation]);
  });
});
