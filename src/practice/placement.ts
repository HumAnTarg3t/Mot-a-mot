import { getLanguage, type Language } from '../language';
import { shuffle } from '../random';
import type { Reference } from '../sources';
import { drawScene, type Relation, type Thing } from './scene';
import { createSolutions, type PracticeQuestion, type Topic } from './topic';

/** A name in each language. "two" is for what one is between. */
interface Names {
  readonly en: string;
  readonly fr: string;
  readonly nb: string;
  readonly two?: { readonly en: string; readonly fr: string; readonly nb: string };
}

const things: Readonly<Record<Thing, Names>> = {
  cat: { en: 'the cat', fr: 'le chat', nb: 'katten' },
  ball: { en: 'the ball', fr: 'la balle', nb: 'ballen' },
  bird: { en: 'the bird', fr: "l'oiseau", nb: 'fuglen' },
  box: {
    en: 'the box',
    fr: 'la boîte',
    nb: 'boksen',
    two: { en: 'the two boxes', fr: 'les deux boîtes', nb: 'de to boksene' },
  },
  table: { en: 'the table', fr: 'la table', nb: 'bordet' },
  bench: { en: 'the bench', fr: 'le banc', nb: 'benken' },
  house: { en: 'the house', fr: 'la maison', nb: 'huset' },
  tree: {
    en: 'the tree',
    fr: "l'arbre",
    nb: 'treet',
    two: { en: 'the two trees', fr: 'les deux arbres', nb: 'de to trærne' },
  },
};

interface Preposition {
  readonly en: string;
  /** The usual one comes first. */
  readonly fr: readonly [string, ...string[]];
  readonly nb: readonly [string, ...string[]];
  /** Where to look them up. */
  readonly entries: Readonly<Record<Language, readonly string[]>>;
  /** What the drawings can show. */
  readonly scenes: readonly (readonly [Thing, Thing])[];
}

export const prepositions: Readonly<Record<Relation, Preposition>> = {
  on: {
    en: 'on',
    fr: ['sur'],
    nb: ['på', 'oppå'],
    entries: { fr: ['sur'], nb: ['på', 'oppå'] },
    scenes: [['cat', 'box'], ['cat', 'table'], ['ball', 'bench'], ['ball', 'table']],
  },
  under: {
    en: 'under',
    fr: ['sous', 'en dessous de', 'au-dessous de'],
    nb: ['under'],
    entries: { fr: ['sous'], nb: ['under'] },
    scenes: [['cat', 'table'], ['ball', 'table'], ['ball', 'bench']],
  },
  above: {
    en: 'above',
    fr: ['au-dessus de'],
    nb: ['over'],
    entries: { fr: ['au-dessus de'], nb: ['over'] },
    scenes: [['bird', 'table'], ['bird', 'bench'], ['bird', 'box']],
  },
  below: {
    en: 'below',
    fr: ['au-dessous de', 'en dessous de', 'sous'],
    nb: ['under', 'nedenfor'],
    entries: { fr: ['au-dessous de', 'en dessous de'], nb: ['under', 'nedenfor'] },
    scenes: [['cat', 'bird'], ['ball', 'bird']],
  },
  in: {
    en: 'in',
    fr: ['dans', "à l'intérieur de"],
    nb: ['i', 'inni', 'oppi', 'inne i', 'oppe i'],
    entries: { fr: ['dans'], nb: ['i', 'inni'] },
    scenes: [['cat', 'box'], ['bird', 'tree']],
  },
  'in-front': {
    en: 'in front of',
    fr: ['devant'],
    nb: ['foran'],
    entries: { fr: ['devant'], nb: ['foran'] },
    scenes: [['cat', 'house'], ['ball', 'box'], ['cat', 'tree'], ['ball', 'bench']],
  },
  behind: {
    en: 'behind',
    fr: ['derrière'],
    nb: ['bak'],
    entries: { fr: ['derrière'], nb: ['bak'] },
    scenes: [['cat', 'box'], ['cat', 'tree'], ['cat', 'house'], ['cat', 'bench']],
  },
  'next-to': {
    en: 'next to',
    fr: ['à côté de'],
    nb: ['ved siden av'],
    entries: { fr: ['à côté de'], nb: ['side'] },
    scenes: [['cat', 'box'], ['ball', 'bench'], ['cat', 'tree'], ['ball', 'house']],
  },
  between: {
    en: 'between',
    fr: ['entre'],
    nb: ['mellom', 'imellom'],
    entries: { fr: ['entre'], nb: ['mellom'] },
    scenes: [['cat', 'tree'], ['ball', 'box'], ['ball', 'tree'], ['cat', 'box']],
  },
  left: {
    en: 'to the left of',
    fr: ['à gauche de'],
    nb: ['til venstre for'],
    entries: { fr: ['gauche'], nb: ['venstre'] },
    scenes: [['cat', 'box'], ['ball', 'house'], ['cat', 'bench'], ['ball', 'tree']],
  },
  right: {
    en: 'to the right of',
    fr: ['à droite de'],
    nb: ['til høyre for'],
    entries: { fr: ['droite'], nb: ['høyre'] },
    scenes: [['cat', 'tree'], ['ball', 'bench'], ['cat', 'house'], ['ball', 'box']],
  },
  opposite: {
    en: 'opposite',
    fr: ['en face de'],
    nb: ['overfor', 'rett overfor', 'tvers overfor'],
    entries: { fr: ['en face de'], nb: ['overfor'] },
    scenes: [['bench', 'house'], ['cat', 'house']],
  },
  near: {
    en: 'near',
    fr: ['près de', 'proche de'],
    nb: ['nær', 'i nærheten av', 'nær ved'],
    entries: { fr: ['près de'], nb: ['nær', 'nærhet'] },
    scenes: [['cat', 'house'], ['ball', 'tree'], ['cat', 'tree']],
  },
  far: {
    en: 'far from',
    fr: ['loin de'],
    nb: ['langt fra', 'langt unna', 'langt borte fra'],
    entries: { fr: ['loin de'], nb: ['langt'] },
    scenes: [['cat', 'house'], ['ball', 'tree'], ['cat', 'tree']],
  },
  around: {
    en: 'around',
    fr: ['autour de'],
    nb: ['rundt', 'omkring'],
    entries: { fr: ['autour de'], nb: ['rundt'] },
    scenes: [['cat', 'tree'], ['cat', 'house']],
  },
};

const RELATIONS = Object.keys(prepositions) as Relation[];
const COMMON_SOURCES: Readonly<Record<Language, readonly [Reference, ...Reference[]]>> = {
  fr: ['place'],
  nb: ['place-pictures', 'place'],
};

export function createPlacementTopic(): Topic {
  const language = getLanguage();
  return {
    title: 'Where things are',
    description: 'On, under, above, below, next to, between and other prepositions of place.',
    settings: [],
    lesson: {
      text:
        language === 'fr'
          ? 'Many of these end in «de», which melts together with the article after it: «de» and «le» become «du», and «de» and «les» become «des».'
          : 'What the preposition belongs to is usually in the definite form: «på bordet» means “on the table”.',
      examples: RELATIONS.map((relation) => {
        const { en, [language]: words } = prepositions[relation];
        return [words[0], en] as const;
      }),
      sources: language === 'fr' ? ['place', 'contraction'] : COMMON_SOURCES.nb,
    },
    createQuestions,
  };
}

/** A new preposition each time, until all of them have been asked about. */
function createQuestions(count: number): PracticeQuestion[] {
  const rounds = Array.from({ length: Math.ceil(count / RELATIONS.length) }, () => shuffle(RELATIONS));
  return rounds
    .flat()
    .slice(0, count)
    .map((relation) => {
      const [scene = ['cat', 'box'] as const] = shuffle(prepositions[relation].scenes);
      return createPlacementQuestion(relation, ...scene);
    });
}

export function createPlacementQuestion(relation: Relation, thing: Thing, other: Thing): PracticeQuestion {
  const language = getLanguage();
  const { en, [language]: words, entries } = prepositions[relation];
  const [usual, ...alternatives] = words;
  const subject = things[thing][language];
  const { [language]: noun, en: englishNoun } = (relation === 'between' && things[other].two) || things[other];

  const isWalking = relation === 'around';
  const verb = { fr: isWalking ? 'marche' : 'est', nb: isWalking ? 'går' : 'er' }[language];
  const start = `${capitalise(subject)} ${verb}`;
  const endings = words.map((word) => attach(word, noun));
  // After "between" the number can be left out.
  if (relation === 'between') {
    endings.push(...words.map((word) => (language === 'fr' ? `${word} ${noun.replace('deux ', '')}` : `${word} ${noun.replace('de to ', '')}`)));
  }

  const isMelted = endings[0]?.includes(' du ') || endings[0]?.includes(' des ');
  const why = [
    `«${usual}» means “${en}”.`,
    ...(isMelted ? ['«De» and «le» melt together to «du».'] : []),
    ...(alternatives.length > 0 ? [`One can also say ${alternatives.map((word) => `«${word}»`).join(' or ')}.`] : []),
  ].join(' ');
  const sources: Reference[] = [
    ...entries[language].map((entry): Reference => `word:${entry}`),
    ...COMMON_SOURCES[language],
    ...(isMelted ? (['contraction'] as const) : []),
  ];
  return {
    prompt: `${capitalise(things[thing].en)} is ${isWalking ? 'walking ' : ''}${en} ${englishNoun}.`,
    cue: `Finish the sentence that starts with «${start}». ${capitalise(englishNoun)} ${relation === 'between' ? 'are' : 'is'} «${noun}».`,
    drawing: drawScene(relation, thing, other),
    solutions: createSolutions([...endings, ...endings.map((ending) => `${start} ${ending}`)]),
    why,
    sources,
  };
}

/** Puts the preposition before the noun: "à côté de" and "le banc" become "à côté du banc". */
function attach(preposition: string, noun: string): string {
  if (getLanguage() === 'nb' || !preposition.endsWith(' de')) return `${preposition} ${noun}`;
  return `${preposition} ${noun}`.replace(/ de le /, ' du ').replace(/ de les /, ' des ');
}

function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
