import { describe, expect, it } from 'vitest';
import { gradeName, gradeSentence, type Grade } from './grade';
import { createQuestion } from './question';

const names: [answer: string, name: string, Grade][] = [
  ['le canapé', 'le canapé', 'correct'],
  ['  Le   Canapé ', 'le canapé', 'correct'],
  ['l’école', "l'école", 'correct'],
  ["l' école", "l'école", 'correct'],
  ['les oeufs', 'les œufs', 'correct'],
  ['le canape', 'le canapé', 'almost'],
  ['la canapé', 'le canapé', 'almost'],
  ['canapé', 'le canapé', 'almost'],
  ['un canapé', 'le canapé', 'almost'],
  ['ecole', "l'école", 'almost'],
  ['le rond point', 'le rond-point', 'almost'],
  ['le chat', 'le canapé', 'wrong'],
  ['le', 'le canapé', 'wrong'],
  ['le lait', 'le lit', 'wrong'],
];

describe('gradeName', () => {
  it.each(names)('grades "%s" for "%s" as %s', (answer, name, grade) => {
    expect(gradeName(answer, [name]).grade).toBe(grade);
  });

  it.each([
    ['le frigo', 'refrigerateur', 'correct'],
    ['la salle de bain', 'salle-de-bains', 'correct'],
    ['la tele', 'television', 'almost'],
    ['le four', 'refrigerateur', 'wrong'],
  ] as const)('grades "%s", another name for %s, as %s', (answer, id, grade) => {
    expect(gradeName(answer, createQuestion(id, 1).solutions).grade).toBe(grade);
  });
});

const sentences: [answer: string, Grade][] = [
  ['Nous avons traversé le pont.', 'correct'],
  ['nous avons traversé le pont', 'correct'],
  ['On a traversé le pont !', 'correct'],
  ['Nous avons traverse le pont', 'almost'],
  ['Nous avons traversé la pont', 'almost'],
  ['Nous sommes traversé le pont', 'almost'],
  ['Nous traversé le pont', 'wrong'],
  ['Nous avons bien traversé le pont', 'wrong'],
  ['Nous avons traversé pont', 'almost'],
  ['Nous avons traversée le pont', 'almost'],
  ['Nous avons traversé le parc', 'wrong'],
  ['Nous avons mangé le pont', 'wrong'],
  ['Nous sommes traversés le pont', 'wrong'],
  ['le pont', 'wrong'],
];

describe('gradeSentence', () => {
  const solutions = ['Nous avons traversé le pont.', 'On a traversé le pont.'] as const;

  it.each(sentences)('grades "%s" as %s', (answer, grade) => {
    expect(gradeSentence(answer, solutions).grade).toBe(grade);
  });

  it.each([
    ['Le chien dort.', 'wrong'],
    ['Le chats dort.', 'almost'],
    ['Le bain dort.', 'wrong'],
  ])('knows a slip from another word: %s', (answer, grade) => {
    expect(gradeSentence(answer, ['Le chat dort.']).grade).toBe(grade);
  });

  it('does not take one object for another with a similar name', () => {
    expect(gradeSentence('La poule est noire.', ['La moule est noire.']).grade).toBe('almost');
    expect(gradeSentence('Le bateau est grand.', ['Le gâteau est grand.']).grade).toBe('wrong');
  });

  it('shows the accepted sentence closest to the answer', () => {
    expect(gradeSentence('On a traverse le pont', solutions).solution).toBe(solutions[1]);
  });
});
