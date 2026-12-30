import type { Reference } from '../sources';
import { frenchVerbs, type FrenchVerb, type IrregularForms } from './french-verbs';
import { createForm, type Mood, type Tense, type Verb, type VerbForm } from './verb';

const PERSONS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'] as const;
const REFLEXIVE = ['me', 'te', 'se', 'nous', 'vous', 'se'] as const;
const IMPERATIVE_PERSONS = [1, 3, 4] as const;

const IMPERFECT = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUTURE = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
const SUBJUNCTIVE = ['e', 'es', 'e', 'ions', 'iez', 'ent'];
/** The endings of the passé simple and of the imperfect subjunctive, by the sound of the stem. */
const PAST = {
  a: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
  i: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
  u: ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent'],
  in: ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent'],
};
const PAST_SUBJUNCTIVE = {
  a: ['asse', 'asses', 'ât', 'assions', 'assiez', 'assent'],
  i: ['isse', 'isses', 'ît', 'issions', 'issiez', 'issent'],
  u: ['usse', 'usses', 'ût', 'ussions', 'ussiez', 'ussent'],
  in: ['insse', 'insses', 'înt', 'inssions', 'inssiez', 'inssent'],
};

/** Six persons. Each has every way to write the form, and none when the form does not exist. */
type Paradigm = readonly (readonly string[])[];

/** The forms that consist of one word. */
export interface SimpleForms {
  readonly present: Paradigm;
  readonly imperfect: Paradigm;
  readonly past: Paradigm;
  readonly future: Paradigm;
  readonly conditional: Paradigm;
  readonly subjunctive: Paradigm;
  readonly pastSubjunctive: Paradigm;
  /** "tu", "nous" and "vous". */
  readonly imperative: Paradigm;
  readonly participle: string;
  readonly presentParticiple: readonly string[];
}

const split = (forms: string): string[][] =>
  forms.split(' ').map((form) => (form === '-' ? [] : form.split('|')));
const combine = (stems: readonly string[], ending: string): string[] => stems.map((stem) => stem + ending);

/** Works out every form that consists of one word. The verb is without "se". */
export function getSimpleForms(infinitive: string, { forms, impersonal }: FrenchVerb): SimpleForms {
  const irregular = forms ?? getRegularForms(infinitive);
  const present = split(irregular.present);
  const nous = present[3] ?? [];
  const imperfectStems = irregular.imperfect?.split('|') ?? nous.map((form) => form.slice(0, -3));
  const futureStems = irregular.future?.split('|') ?? [infinitive.replace(/e$/, '')];

  // "-ger" and "-cer" keep their sound: "mangeais" but "mangions".
  const addSoft = (stems: readonly string[], ending: string): string[] =>
    combine(stems, ending).map((form) =>
      /^i/.test(ending) ? form.replace(/geions$/, 'gions').replace(/geiez$/, 'giez').replace(/ç(iez|ions)$/, 'c$1') : form,
    );

  const [, pastStem = '', sound = 'a'] = /^(.*?)(in|i|u|a)(?:s|i)$/.exec(irregular.past) ?? [];
  const pastEndings = PAST[sound as keyof typeof PAST];
  const pastSubjunctiveEndings = PAST_SUBJUNCTIVE[sound as keyof typeof PAST];
  // "nous mangeâmes" but "ils mangèrent".
  const addPast = (ending: string): string =>
    (pastStem + ending).replace(/geè/, 'gè').replace(/çè/, 'cè');

  const imperative =
    irregular.imperative !== undefined
      ? split(irregular.imperative)
      : IMPERATIVE_PERSONS.map((person) =>
          // "tu parles", but "parle !"
          (present[person] ?? []).map((form) => (person === 1 ? form.replace(/es$/, 'e') : form)),
        );

  const all: SimpleForms = {
    present,
    imperfect: IMPERFECT.map((ending) => addSoft(imperfectStems, ending)),
    past: pastEndings.map((ending) => [addPast(ending)]),
    future: FUTURE.map((ending) => combine(futureStems, ending)),
    conditional: IMPERFECT.map((ending) => combine(futureStems, ending)),
    subjunctive: getSubjunctive(irregular, present, imperfectStems, addSoft),
    pastSubjunctive: pastSubjunctiveEndings.map((ending) => [addPast(ending)]),
    imperative,
    participle: irregular.participle,
    presentParticiple: irregular.presentParticiple
      ? [irregular.presentParticiple]
      : nous.map((form) => form.replace(/ons$/, 'ant')),
  };
  if (!impersonal) return all;

  const onlyIl = (paradigm: Paradigm): Paradigm => paradigm.map((form, person) => (person === 2 ? form : []));
  return {
    ...all,
    present: onlyIl(all.present),
    imperfect: onlyIl(all.imperfect),
    past: onlyIl(all.past),
    future: onlyIl(all.future),
    conditional: onlyIl(all.conditional),
    subjunctive: onlyIl(all.subjunctive),
    pastSubjunctive: onlyIl(all.pastSubjunctive),
    imperative: [[], [], []],
  };
}

function getSubjunctive(
  { subjunctive }: IrregularForms,
  present: Paradigm,
  imperfectStems: readonly string[],
  add: (stems: readonly string[], ending: string) => string[],
): Paradigm {
  const parts = subjunctive?.split(' ') ?? [];
  if (subjunctive !== undefined && parts.length === 6) return split(subjunctive);

  // "que je boive" is like "ils boivent", and "que nous buvions" like "nous buvions".
  const strong = parts[0] !== undefined ? [parts[0]] : (present[5] ?? []).map((form) => form.replace(/ent$/, ''));
  const weak = parts[1] !== undefined ? [parts[1]] : imperfectStems;
  return SUBJUNCTIVE.map((ending, person) =>
    person === 3 || person === 4 ? add(weak, ending) : combine(strong, ending),
  );
}

function getRegularForms(infinitive: string): IrregularForms {
  const stem = infinitive.slice(0, -2);
  if (infinitive.endsWith('ir')) {
    return {
      present: `${stem}is ${stem}is ${stem}it ${stem}issons ${stem}issez ${stem}issent`,
      participle: `${stem}i`,
      past: `${stem}is`,
    };
  }
  if (infinitive.endsWith('re')) {
    return {
      present: `${stem}s ${stem}s ${stem} ${stem}ons ${stem}ez ${stem}ent`,
      participle: `${stem}u`,
      past: `${stem}is`,
    };
  }

  const { strong, future } = getSpellings(stem);
  const strongForms = (ending: string): string => strong.map((spelling) => spelling + ending).join('|');
  const soft = stem.replace(/g$/, 'ge').replace(/c$/, 'ç');
  return {
    present: `${strongForms('e')} ${strongForms('es')} ${strongForms('e')} ${soft}ons ${stem}ez ${strongForms('ent')}`,
    participle: `${stem}é`,
    past: `${soft}ai`,
    future: future.map((spelling) => `${spelling}er`).join('|'),
  };
}

/** How the stem of a verb in "-er" is spelt before an "e" that is not heard, and in the future. */
function getSpellings(stem: string): { strong: string[]; future: string[] } {
  if (/(?:pel|jet)$/.test(stem)) {
    const double = stem + stem.slice(-1);
    return { strong: [double], future: [double] };
  }
  if (/ay$/.test(stem)) {
    const both = [stem.replace(/y$/, 'i'), stem];
    return { strong: both, future: both };
  }
  if (/[ou]y$/.test(stem)) {
    const withI = stem.replace(/y$/, 'i');
    return { strong: [withI], future: [withI] };
  }
  // Not "se réveiller" or "arrêter": only a single "e" or "é" before one consonant.
  if (/[^aeiouy]e[^aeiouyrlx]$|(?:^|[^aeiou])e[vnmsrlt]$/.test(stem)) {
    const grave = stem.replace(/e([^e])$/, 'è$1');
    return { strong: [grave], future: [grave] };
  }
  if (/é[^aeiouy]$/.test(stem)) {
    const grave = stem.replace(/é([^é])$/, 'è$1');
    // The spelling with "è" in the future is from 1990.
    return { strong: [grave], future: [stem, grave] };
  }
  return { strong: [stem], future: [stem] };
}

// --- Everything together ---

const startsWithVowel = (word: string): boolean => /^[aeiouyhâêîôûéèœ]/i.test(word);

/** "je" and "ai" become "j'ai". */
export function join(first: string, second: string): string {
  return /^(?:je|me|te|se|que|le|de)$/.test(first) && startsWithVowel(second)
    ? `${first.slice(0, -1)}'${second}`
    : `${first} ${second}`;
}

const getAuxiliary = (name: 'avoir' | 'être'): SimpleForms => getSimpleForms(name, frenchVerbs[name] ?? { en: '' });
const auxiliaries = { avoir: getAuxiliary('avoir'), être: getAuxiliary('être') };

/** The endings of a participle after "être", by person. */
const AGREEMENT: readonly (readonly [text: string, ...endings: string[]])[] = [
  ['(e)', '', 'e'],
  ['(e)', '', 'e'],
  ['(e)', '', 'e'],
  ['(e)s', 's', 'es'],
  ['(e)(s)', '', 'e', 's', 'es'],
  ['(e)s', 's', 'es'],
];

export function createFrenchVerb(key: string, verb: FrenchVerb): Verb {
  const isReflexive = /^s(?:e_|')/.test(key);
  const bare = key.replace(/^s(?:e_|')/, '');
  const infinitive = key.replace('_', ' ');
  const sources: [Reference] = [`verb:${bare}`];
  return {
    infinitive,
    en: verb.en,
    isRegular: verb.forms === undefined,
    ...getNote(infinitive, bare, verb, isReflexive),
    sources,
    conjugate: () => conjugate(bare, verb, isReflexive, sources),
  };
}

function getNote(key: string, bare: string, verb: FrenchVerb, isReflexive: boolean): { note?: string } {
  const { auxiliary, impersonal } = verb;
  const notes: string[] = [];
  if (isReflexive) notes.push(`«${key}» is reflexive, so the compound tenses take «être».`);
  else if (auxiliary === 'both') {
    notes.push('The compound tenses take «être», but «avoir» when there is a direct object.');
  } else if (auxiliary === 'être') notes.push('The compound tenses take «être».');

  if (impersonal) notes.push('Only used with «il».');
  else if (!verb.forms) {
    // E.g. "je préfère" and "nous mangeons". The endings are regular, but not the stem.
    const { present } = getSimpleForms(bare, verb);
    const stem = bare.slice(0, -2);
    const je = present[0]?.[0] ?? '';
    const nous = present[3]?.[0] ?? '';
    const changed = [
      ...(je.startsWith(stem) && je.length <= stem.length + 3 && !/(?:ll|tt)e$/.test(je.slice(stem.length - 1)) ? [] : [je]),
      ...(nous.startsWith(stem) && nous !== `${stem}eons` ? [] : [nous]),
    ];
    if (changed.length > 0) {
      notes.push(`Regular, but the spelling changes to keep the sound: ${changed.map((form) => `«${form}»`).join(' and ')}.`);
    }
  }
  return notes.length > 0 ? { note: notes.join(' ') } : {};
}

function conjugate(infinitive: string, verb: FrenchVerb, isReflexive: boolean, own: readonly [Reference]): Mood[] {
  const simple = getSimpleForms(infinitive, verb);
  const usesEtre = isReflexive || verb.auxiliary !== undefined;
  const helper = auxiliaries[usesEtre ? 'être' : 'avoir'];
  const { participle } = simple;

  const addPronoun = (person: number, form: string): string =>
    isReflexive ? join(REFLEXIVE[person] ?? 'se', form) : form;

  const createForms = (paradigm: Paradigm): VerbForm[] =>
    paradigm.flatMap((spellings, person) =>
      spellings.length === 0
        ? []
        : [createPersonal(person, spellings.map((form) => addPronoun(person, form)), verb)],
    );

  /** E.g. "ai mangé" and "suis allé(e)". */
  const createCompound = (paradigm: Paradigm): VerbForm[] =>
    paradigm.flatMap(([auxiliary], person) => {
      if (auxiliary === undefined || (verb.impersonal && person !== 2)) return [];
      const start = addPronoun(person, auxiliary);
      if (!usesEtre) return [createPersonal(person, [`${start} ${participle}`], verb)];

      const [text = '', ...endings] = AGREEMENT[person] ?? [];
      return [
        createPersonal(
          person,
          endings.map((ending) => `${start} ${agree(participle, ending)}`),
          verb,
          `${start} ${showAgreement(participle, text)}`,
        ),
      ];
    });

  const going = getSimpleForms('aller', frenchVerbs.aller ?? { en: '' }).present;
  const nearFuture = going.flatMap(([form = ''], person) =>
    verb.impersonal && person !== 2
      ? []
      : [createPersonal(person, [`${form} ${addPronoun(person, infinitive)}`], verb)],
  );

  const createTense = (id: string, name: string, forms: VerbForm[], use: string, rule: string, ...topics: Reference[]): Tense[] =>
    forms.length === 0 ? [] : [{ id, name, use, rule, forms, sources: [...own, ...topics] }];

  const compoundRule = usesEtre
    ? 'with «être» and the past participle, which agrees with the subject'
    : 'with «avoir» and the past participle';
  const kind = infinitive.slice(-2);

  return [
    {
      name: 'Indicatif',
      tenses: [
        ...createTense('present', 'présent', createForms(simple.present), 'What happens now, or usually', verb.forms ? `«${infinitive}» is irregular, so the present has to be learnt by heart.` : PRESENT_RULES[kind] ?? '', 'present'),
        ...createTense('passe-compose', 'passé composé', createCompound(helper.present), 'What has happened', `The present of the auxiliary: ${compoundRule}.`, 'passe-compose', ...(usesEtre ? (['passe-compose-etre'] as const) : [])),
        ...createTense('imparfait', 'imparfait', createForms(simple.imperfect), 'What was going on, or used to happen', infinitive === 'être' ? '«Être» is the only verb with a stem of its own here: «ét-».' : 'Take «nous» in the present, drop «-ons» and add «-ais», «-ais», «-ait», «-ions», «-iez», «-aient».', 'imparfait'),
        ...createTense('plus-que-parfait', 'plus-que-parfait', createCompound(helper.imperfect), 'What had happened before something else', `The imperfect of the auxiliary: ${compoundRule}.`, 'plus-que-parfait'),
        ...createTense('passe-simple', 'passé simple', createForms(simple.past), 'What happened, in written stories', 'Verbs in «-er» take «-ai», «-as», «-a», «-âmes», «-âtes», «-èrent». The others have «-is», «-us» or «-ins».', 'passe-simple-forms'),
        ...createTense('passe-anterieur', 'passé antérieur', createCompound(helper.past), 'What had just happened, in written stories', `The passé simple of the auxiliary: ${compoundRule}.`),
        ...createTense('futur-proche', 'futur proche', nearFuture, 'What is going to happen', 'The present of «aller» and the infinitive.', 'near-future'),
        ...createTense('futur', 'futur simple', createForms(simple.future), 'What will happen', 'Usually the infinitive, without a final «e», and the endings «-ai», «-as», «-a», «-ons», «-ez», «-ont».', 'future', ...(verb.forms?.future ? (['future-irregular'] as const) : [])),
        ...createTense('futur-anterieur', 'futur antérieur', createCompound(helper.future), 'What will have happened by then', `The future of the auxiliary: ${compoundRule}.`, 'future-perfect'),
      ],
    },
    {
      name: 'Conditionnel',
      tenses: [
        ...createTense('conditionnel', 'conditionnel présent', createForms(simple.conditional), 'What would happen', 'The stem of the future and the endings of the imperfect.', 'conditional'),
        ...createTense('conditionnel-passe', 'conditionnel passé', createCompound(helper.conditional), 'What would have happened', `The conditional of the auxiliary: ${compoundRule}.`, 'past-conditional'),
      ],
    },
    {
      name: 'Subjonctif',
      tenses: [
        ...createTense('subjonctif', 'subjonctif présent', createForms(simple.subjunctive), 'After «il faut que», «vouloir que» and the like', 'The stem comes from «ils» in the present, with «-e», «-es», «-e», «-ent». «Nous» and «vous» are like the imperfect.', 'subjunctive-forms', ...(verb.forms?.subjunctive ? (['subjunctive-irregular'] as const) : [])),
        ...createTense('subjonctif-passe', 'subjonctif passé', createCompound(helper.subjunctive), 'The same, about what has happened', `The subjunctive of the auxiliary: ${compoundRule}.`, 'subjunctive-past'),
        ...createTense('subjonctif-imparfait', 'subjonctif imparfait', createForms(simple.pastSubjunctive), 'Only in older and literary texts', 'The stem of the passé simple with «-sse», «-sses», «-ˆt», «-ssions», «-ssiez», «-ssent».'),
        ...createTense('subjonctif-plus-que-parfait', 'subjonctif plus-que-parfait', createCompound(helper.pastSubjunctive), 'Only in older and literary texts', `The imperfect subjunctive of the auxiliary: ${compoundRule}.`),
      ],
    },
    {
      name: 'Impératif',
      tenses: [
        ...createTense('imperatif', 'impératif présent', createImperative(simple.imperative, isReflexive), 'Orders and advice', 'Like «tu», «nous» and «vous» in the present, without the pronoun. Verbs in «-er» drop the «-s» of «tu».', 'imperative'),
        ...(verb.impersonal || isReflexive || simple.imperative.every((form) => form.length === 0)
          ? []
          : createTense('imperatif-passe', 'impératif passé', createPastImperative(helper.imperative, participle, usesEtre), 'What must be done by then', `The imperative of the auxiliary: ${compoundRule}.`)),
      ],
    },
    {
      name: 'Infinitif et participe',
      tenses: createImpersonalForms(),
    },
  ].filter(({ tenses }) => tenses.length > 0);

  /** The forms without a person. */
  function createImpersonalForms(): Tense[] {
    const withSe = (form: string): string => (isReflexive ? join('se', form) : form);
    const auxiliary = usesEtre ? 'être' : 'avoir';
    const having = usesEtre ? 'étant' : 'ayant';
    const shown = usesEtre ? showAgreement(participle, '(e)(s)') : participle;
    const endings = ['', 'e', 's', 'es'];
    const accepted = (start: string): string[] =>
      usesEtre ? endings.map((ending) => `${start} ${agree(participle, ending)}`) : [`${start} ${participle}`];
    return [
      ...createTense('infinitif', 'infinitif présent', [createForm([withSe(infinitive)])], 'The form in the dictionary', 'The verb as it is found in the dictionary.', 'infinitive'),
      ...createTense('infinitif-passe', 'infinitif passé', [createForm(accepted(withSe(auxiliary)), undefined, `${withSe(auxiliary)} ${shown}`)], 'After «après»: having done something', `The infinitive of the auxiliary: ${compoundRule}.`, 'past-infinitive'),
      ...(simple.presentParticiple.length === 0
        ? []
        : createTense('participe-present', 'participe présent', [createForm(simple.presentParticiple.map(withSe))], 'Doing something', 'Usually «nous» in the present with «-ant» instead of «-ons».', 'participle')),
      ...createTense('participe-passe', 'participe passé', createParticiples(participle, infinitive), 'Done', 'Verbs in «-er» have «-é», most in «-ir» have «-i», and those in «-re» have «-u». Many others are irregular.', 'passe-compose'),
      ...createTense('participe-compose', 'participe passé composé', [createForm(accepted(withSe(having)), undefined, `${withSe(having)} ${shown}`)], 'Having done something', `The present participle of the auxiliary: ${compoundRule}.`),
      ...(simple.presentParticiple.length === 0
        ? []
        : createTense('gerondif', 'gérondif', [createForm(simple.presentParticiple.map((form) => `en ${withSe(form)}`))], 'While or by doing something', '«En» and the present participle.', 'gerund')),
    ];
  }
}

const PRESENT_RULES: Readonly<Record<string, string>> = {
  er: 'Verbs in «-er» take «-e», «-es», «-e», «-ons», «-ez», «-ent».',
  ir: 'Regular verbs in «-ir» take «-is», «-is», «-it», «-issons», «-issez», «-issent».',
  re: 'Regular verbs in «-re» take «-s», «-s», no ending, «-ons», «-ez», «-ent».',
};

/** With the person it is about. "je" is "j'" before a vowel. */
function createPersonal(person: number, spellings: readonly string[], verb: FrenchVerb, text?: string): VerbForm {
  const pronoun = verb.impersonal ? 'il' : (PERSONS[person] ?? '');
  const isElided = pronoun === 'je' && startsWithVowel(spellings[0] ?? '');
  return createForm(spellings, isElided ? "j'" : pronoun, text);
}

/** Adds the ending. "mis" does not get another "s". */
function agree(participle: string, ending: string): string {
  // Only the masculine singular of "dû" has the accent.
  const base = ending ? participle.replace(/û$/, 'u') : participle;
  return /s$/.test(base) && ending === 's' ? base : base + ending;
}

/** E.g. "allé(e)s", but "assis(es)", as the masculine does not change. */
function showAgreement(participle: string, text: string): string {
  if (!participle.endsWith('s')) return participle + text;
  return participle + text.replace('(e)(s)', '(e/es)').replace(/^\(e\)s$/, '(es)');
}

function createImperative(paradigm: Paradigm, isReflexive: boolean): VerbForm[] {
  const pronouns = ['toi', 'nous', 'vous'];
  return paradigm.flatMap((spellings, index) =>
    spellings.length === 0
      ? []
      : [
          createForm(
            spellings.map((form) => (isReflexive ? `${form}-${pronouns[index]}` : form)),
            `(${PERSONS[IMPERATIVE_PERSONS[index] ?? 1]})`,
          ),
        ],
  );
}

function createPastImperative(paradigm: Paradigm, participle: string, usesEtre: boolean): VerbForm[] {
  return paradigm.flatMap(([auxiliary = ''], index) => {
    const person = IMPERATIVE_PERSONS[index] ?? 1;
    const [text = '', ...endings] = usesEtre ? (AGREEMENT[person] ?? []) : ['', ''];
    return [
      createForm(
        endings.map((ending) => `${auxiliary} ${agree(participle, ending)}`),
        `(${PERSONS[person]})`,
        `${auxiliary} ${usesEtre ? showAgreement(participle, text) : participle}`,
      ),
    ];
  });
}

/** These participles never change. */
const INVARIABLE = new Set(['être', 'falloir', 'plaire', 'pleuvoir', 'pouvoir', 'neiger', 'rire']);

function createParticiples(participle: string, infinitive: string): VerbForm[] {
  if (INVARIABLE.has(infinitive)) return [createForm([participle])];
  return (
    [
      ['masculine', ''],
      ['feminine', 'e'],
      ['masculine plural', 's'],
      ['feminine plural', 'es'],
    ] as const
  ).map(([person, ending]) => createForm([agree(participle, ending)], person));
}
