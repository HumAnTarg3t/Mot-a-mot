import type { Source } from './source';

/** Norwegian on the Web, from the university NTNU in Trondheim. In English. */
function now(chapter: number, title: string): Source {
  return {
    title,
    publisher: 'Norwegian on the Web, NTNU',
    url: `https://www.ntnu.edu/now/${chapter}/grammar`,
  };
}

/** The sequel to Norwegian on the Web. In Norwegian. */
function now2(chapter: number, title: string): Source {
  return {
    title,
    publisher: 'NoW 2, NTNU',
    url: `https://www.ntnu.edu/now2/${chapter}/grammatikk`,
  };
}

/** Course plans from the Norwegian Climbing Federation. In Norwegian. */
function climbing(file: string, title: string): Source {
  return {
    title,
    publisher: 'Norges klatreforbund',
    url: `https://klatring.no/siteassets/dokumenter/kursmaler/${file}.pdf`,
  };
}

function wikipedia(page: string, title: string): Source {
  return { title, publisher: 'Wikipedia', url: `https://no.wikipedia.org/wiki/${page}` };
}

function snl(page: string, title: string): Source {
  return { title, publisher: 'Store norske leksikon', url: `https://snl.no/${page}` };
}

/** Where one can read about each part of the Norwegian grammar. */
export const norwegianTopics = {
  // Nouns
  gender: [now(1, 'Nouns: gender and articles'), now2(2, 'Bøying av substantiv')],
  'no-article': [now(1, 'Leaving out en, ei and et'), now2(2, 'Droppe en, ei og et')],
  'definite-form': [now(1, 'Nouns: definite and indefinite'), now2(2, 'Bøying av substantiv')],
  plural: [now(2, 'Plural forms'), now2(2, 'Bøying av substantiv')],
  'plural-irregular': [now(3, 'Special plural forms'), now2(2, 'Andre bøyningsmønstre')],
  genitive: [now(3, 'Genitive')],
  quantity: [now(5, 'Words for quantities')],
  // Adjectives
  adjectives: [now(3, 'Adjectives'), now2(4, 'Adjektiv')],
  'adjectives-other': [now(4, 'Adjectives: other patterns'), now2(4, 'Andre bøyningsmønstre')],
  'double-definite': [now(6, 'Adjectives in the definite form'), now2(4, 'Adjektiv: bestemt form')],
  demonstratives: [now(4, 'Demonstratives'), now2(3, 'Demonstrative pronomen')],
  comparison: [now(8, 'Comparison'), now2(4, 'Adjektivets komparasjon')],
  // Pronouns
  pronouns: [now(1, 'Personal pronouns'), now2(3, 'Personlige pronomen')],
  'object-pronouns': [now(2, 'Personal pronouns: object form'), now2(3, 'Personlige pronomen')],
  'den-det': [now(3, 'Den and det'), now2(8, 'Ulike betydninger av ordet det')],
  'formal-subject': [now2(8, 'Ulike betydninger av ordet det')],
  reflexive: [now(3, 'Reflexive pronouns'), now2(3, 'Personlige pronomen')],
  possessives: [now(7, 'Possessives'), now2(3, 'Eiendomspronomen')],
  'sin-hans': [now(8, 'Possessives: sin, si, sitt and sine'), now2(3, 'Eiendomspronomen')],
  // Verbs
  present: [now(1, 'Verbs'), now2(1, 'Presens')],
  'modal-verbs': [now(2, 'Auxiliary verbs and the infinitive'), now2(1, 'Infinitiv')],
  imperative: [now(2, 'Imperative form')],
  infinitive: [now(4, 'Infinitive'), now2(1, 'Infinitiv')],
  future: [now(2, 'Auxiliary verbs and the infinitive'), snl('futurum', 'Futurum')],
  'be-become': [now2(6, 'Verbene være, bli, ha og få')],
  preteritum: [now(5, 'Past tense'), now2(1, 'Preteritum')],
  'verb-groups': [now(6, 'Regular and irregular verbs'), now2(1, 'Preteritum')],
  'irregular-verbs': [now(6, 'Irregular verbs')],
  perfektum: [now(6, 'Present perfect'), now2(1, 'Presens perfektum')],
  pluskvamperfektum: [
    snl('pluskvamperfektum', 'Pluskvamperfektum'),
    now2(8, 'Etter at, når og da'),
  ],
  conditional: [wikipedia('Kondisjonalis', 'Kondisjonalis')],
  condition: [now2(8, 'Betingelse: hvis, om og dersom')],
  passive: [now2(6, 'Passiv')],
  's-passive': [now2(6, 'S-passiv')],
  'bli-passive': [now2(6, 'Bli-passiv')],
  'present-participle': [snl('presens_partisipp', 'Presens partisipp')],
  // Sentences
  'word-order': [now(9, 'Word order'), now2(5, 'Helsetninger')],
  questions: [now(1, 'Questions'), now2(5, 'Spørsmål')],
  negation: [now(1, 'Negation'), now2(5, 'Setningsadverb i helsetning')],
  'subordinate-order': [now(9, 'Word order: subordinate clause'), now2(5, 'Leddsetninger')],
  'subordinate-first': [now(9, 'Word order: subordinate clause'), now2(5, 'Leddsetning først')],
  som: [now(7, 'Som = who, which, that'), now2(5, 'Leddsetning med som')],
  'at-som': [now2(8, 'At eller som?')],
  'da-nar': [now(7, 'Da and når = when'), now2(5, 'Leddsetning med da og når')],
  'after-that': [now2(8, 'Etter at, når og da')],
  because: [now(9, 'Fordi and derfor'), now2(5, 'Derfor og fordi')],
  'for-a': [now(4, 'Infinitive'), now2(7, 'Hvorfor? For å')],
  'indirect-question': [now2(8, 'Spørrende leddsetning')],
  'reported-speech': [snl('indirekte_tale', 'Indirekte tale'), now2(8, 'Spørrende leddsetning')],
  // Prepositions
  place: [now(3, 'Prepositions of place'), now2(7, 'Stedspreposisjoner')],
  time: [now(8, 'Prepositions of time'), now2(7, 'Preposisjoner')],
  'fixed-prepositions': [now2(10, 'Uttrykk sortert etter preposisjon')],
  'place-pictures': [
    { title: 'Konkrete stedspreposisjoner', publisher: 'NoW 2, NTNU', url: 'https://www.ntnu.edu/now2/4/yb' },
  ],
  // Numbers
  numbers: [
    { title: 'Tall, matematikk', publisher: 'NoW 2, NTNU', url: 'https://www.ntnu.edu/now2/4/yc' },
    snl('den_nye_tellem%C3%A5ten', 'Den nye tellemåten'),
    {
      title: 'Uttaleråd: tal',
      publisher: 'Språkrådet',
      url: 'https://sprakradet.no/godt-og-korrekt-sprak/praktisk-sprakbruk/uttalerad/',
    },
  ],
  // Climbing
  'climbing-course': [climbing('nkf-kursmal-grunnkurs-ute', 'Grunnkurs klatring ute')],
  'climbing-gear': [climbing('nkf-kursmal---klatrekurs-naturlige-sikringer-', 'Naturlige sikringer')],
} satisfies Record<string, readonly [Source, ...Source[]]>;

export type NorwegianTopic = keyof typeof norwegianTopics;
