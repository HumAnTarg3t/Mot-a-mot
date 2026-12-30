import type { Reference } from '../sources';
import { norwegianVerbs, type NorwegianVerb } from './norwegian-verbs';
import { createForm, type Mood, type Tense, type Verb, type VerbForm } from './verb';

const split = (forms: string): string[] => forms.split('|');
const addBefore = (start: string, forms: readonly string[]): string[] => forms.map((form) => `${start} ${form}`);

export function createNorwegianVerb(infinitive: string, verb: NorwegianVerb): Verb {
  const sources: [Reference] = [`word:${infinitive}`];
  const notes = [
    ...(verb.kind === 'modal' ? ['Modal verb: the next verb comes without «å».'] : []),
    ...(verb.note ? [verb.note] : []),
  ];
  return {
    infinitive: `å ${infinitive}`,
    en: verb.en,
    isRegular: verb.kind === undefined,
    ...(notes.length > 0 && { note: notes.join(' ') }),
    sources,
    conjugate: () => conjugate(infinitive, verb, sources),
  };
}

function conjugate(infinitive: string, verb: NorwegianVerb, own: readonly [Reference]): Mood[] {
  const past = split(verb.past);
  const participle = split(verb.participle);
  const isModal = verb.kind === 'modal';

  const createTense = (
    id: string,
    name: string,
    forms: readonly VerbForm[],
    use: string,
    rule: string,
    ...topics: Reference[]
  ): Tense => ({ id, name, use, rule, forms, sources: [...own, ...topics] });

  const pastRule = verb.kind
    ? `«${infinitive}» is irregular, so the preteritum has to be learnt by heart.`
    : getPastRule(infinitive, past);

  const moods: Mood[] = [
    {
      name: 'Tider',
      tenses: [
        createTense('presens', 'presens', [createForm(split(verb.present))], 'What happens now, or usually', verb.kind ? 'Usually the infinitive with «-r», but some verbs are irregular. It is the same for every person.' : 'The infinitive with «-r». It is the same for every person.', 'present'),
        createTense('preteritum', 'preteritum', [createForm(past)], 'What happened at a certain time', pastRule, 'preteritum', verb.kind ? 'irregular-verbs' : 'verb-groups'),
        createTense('presens-perfektum', 'presens perfektum', [createForm(addBefore('har', participle))], 'What has happened', '«Har» and the past participle.', 'perfektum'),
        createTense('preteritum-perfektum', 'preteritum perfektum', [createForm(addBefore('hadde', participle))], 'What had happened before something else', '«Hadde» and the past participle.', 'pluskvamperfektum'),
        ...(isModal
          ? []
          : [
              createTense('futurum', 'presens futurum', ['skal', 'vil', 'kommer til å'].map((start) => createForm([`${start} ${infinitive}`])), 'What will happen', '«Skal» is for plans, «vil» for what one wants or expects, and «kommer til å» for what one expects. The infinitive follows.', 'future'),
              createTense('futurum-perfektum', 'presens futurum perfektum', ['skal ha', 'vil ha'].map((start) => createForm(addBefore(start, participle))), 'What will have happened by then', '«Skal ha» or «vil ha» and the past participle.', 'future'),
              createTense('kondisjonalis', 'preteritum futurum (kondisjonalis)', ['skulle', 'ville'].map((start) => createForm([`${start} ${infinitive}`])), 'What would happen', '«Skulle» or «ville» and the infinitive.', 'conditional'),
              createTense('kondisjonalis-perfektum', 'preteritum futurum perfektum', ['skulle ha', 'ville ha'].map((start) => createForm(addBefore(start, participle))), 'What would have happened', '«Skulle ha» or «ville ha» and the past participle.', 'conditional'),
            ]),
      ],
    },
    {
      name: 'Andre former',
      tenses: [
        createTense('infinitiv', 'infinitiv', [createForm([`å ${infinitive}`])], 'The form in the dictionary', '«Å» and the verb. Without «å» after modal verbs.', 'infinitive'),
        ...(verb.imperative
          ? [createTense('imperativ', 'imperativ', [createForm(split(verb.imperative))], 'Orders and advice', 'The infinitive without the final «-e». A double «m» becomes single at the end.', 'imperative')]
          : []),
        createTense('perfektum-partisipp', 'perfektum partisipp', createParticiples(verb), 'Done. The other forms are used as adjectives', verb.kind ? `The participle of «${infinitive}» has to be learnt by heart.` : 'It ends like the preteritum: «-et» or «-a», «-t», «-d» or «-dd».', 'perfektum'),
        ...(verb.presentParticiple
          ? [createTense('presens-partisipp', 'presens partisipp', [createForm(split(verb.presentParticiple))], 'Doing something. Used as an adjective or an adverb', 'The infinitive with «-nde». Short verbs take «-ende».', 'present-participle')]
          : []),
      ],
    },
  ];
  if (verb.passive !== undefined) {
    const start = [
      ['å bli', 'infinitiv'],
      ['blir', 'presens'],
      ['ble', 'preteritum'],
      ['har blitt', 'presens perfektum'],
      ['skal bli', 'futurum'],
    ] as const;
    moods.push({
      name: 'Passiv',
      tenses: [
        createTense('s-passiv', 's-passiv', [createForm(split(verb.passive))], 'What is done, in rules and after modal verbs', 'The infinitive with «-s». It is the same in the infinitive and in presens.', 's-passive'),
        createTense('bli-passiv', 'bli-passiv', start.map(([auxiliary, label]) => createForm(addBefore(auxiliary, participle), label)), 'What is done to somebody or something', 'The verb «bli» and the past participle.', 'bli-passive'),
      ],
    });
  }
  return moods;
}

function createParticiples({ participle, adjective }: NorwegianVerb): VerbForm[] {
  const labels = ['en / ei', 'et', 'de / den / det'];
  const forms = adjective?.split(' ') ?? [];
  return [
    createForm(split(participle), 'har'),
    ...forms.map((form, index) => createForm(split(form), labels[index])),
  ];
}

/** Regular verbs belong to one of four groups. */
function getPastRule(infinitive: string, past: readonly string[]): string {
  const [first = ''] = past;
  if (/(?:et|a)$/.test(first) && !first.endsWith(infinitive)) {
    return 'Group 1: «-et» or «-a». Common after two consonants, as in «kaste», «kastet».';
  }
  if (first.endsWith('dde')) return 'Group 4: «-dde», for short verbs that end in a stressed vowel, as in «bo», «bodde».';
  if (first.endsWith('de')) return 'Group 3: «-de», for example after «v» and «g», as in «leve», «levde».';
  return 'Group 2: «-te», common after a single consonant or «ll», «mm» and «nn», as in «spise», «spiste».';
}

export function createNorwegianVerbs(): Verb[] {
  return Object.entries(norwegianVerbs).map(([infinitive, verb]) => createNorwegianVerb(infinitive, verb));
}
