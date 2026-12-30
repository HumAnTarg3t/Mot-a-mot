import { getLanguage, type Language } from '../language';
import { pick } from '../random';
import type { Reference } from '../sources';
import { getVerbs, type Tense, type Verb, type VerbForm } from '../verbs';
import { collect, createSolutions, type Choices, type PracticeQuestion, type Topic } from './topic';

/** The tenses one can practise, by the identifiers in the verb list. */
const tenses: Readonly<Record<Language, { options: readonly (readonly [string, string])[]; initial: readonly string[] }>> = {
  fr: {
    options: [
      ['present', 'présent'],
      ['passe-compose', 'passé composé'],
      ['imparfait', 'imparfait'],
      ['futur-proche', 'futur proche'],
      ['futur', 'futur simple'],
      ['conditionnel', 'conditionnel'],
      ['subjonctif', 'subjonctif'],
      ['imperatif', 'impératif'],
      ['plus-que-parfait', 'plus-que-parfait'],
      ['passe-simple', 'passé simple'],
    ],
    initial: ['present', 'passe-compose', 'imparfait', 'futur'],
  },
  nb: {
    options: [
      ['presens', 'presens'],
      ['preteritum', 'preteritum'],
      ['presens-perfektum', 'presens perfektum'],
      ['preteritum-perfektum', 'preteritum perfektum'],
      ['imperativ', 'imperativ'],
      ['s-passiv', 's-passiv'],
    ],
    initial: ['presens', 'preteritum', 'presens-perfektum'],
  },
};

export function createConjugationTopic(): Topic {
  const language = getLanguage();
  const isFrench = language === 'fr';
  return {
    title: 'Verb conjugation',
    description: 'Regular and irregular verbs, in the tenses you choose.',
    settings: [
      {
        id: 'kind',
        label: 'Which verbs',
        options: [
          ['all', 'All'],
          ['regular', 'Regular'],
          ['irregular', 'Irregular'],
        ],
        initial: ['all'],
      },
      { id: 'tenses', label: 'Which tenses', allowsSeveral: true, ...tenses[language] },
    ],
    lesson: isFrench
      ? {
          text: 'The ending shows who it is about. Regular verbs end in «-er», «-ir» or «-re» and follow the pattern of the others in their group. The irregular ones have to be learnt by heart. You find every form in the verb list.',
          examples: [
            ['je parle, nous parlons', 'parler: -er'],
            ['je finis, nous finissons', 'finir: -ir'],
            ["j'attends, nous attendons", 'attendre: -re'],
          ],
          sources: ['present'],
        }
      : {
          text: 'A verb has the same form for every person: «jeg spiser», «vi spiser». Regular verbs follow one of four groups in the past. The irregular ones have to be learnt by heart. You find every form in the verb list.',
          examples: [
            ['å kaste, kastet, har kastet', 'group 1: -et (or -a)'],
            ['å spise, spiste, har spist', 'group 2: -te'],
            ['å leve, levde, har levd', 'group 3: -de'],
            ['å bo, bodde, har bodd', 'group 4: -dde'],
          ],
          sources: ['verb-groups', 'irregular-verbs'],
        },
    createQuestions,
  };
}

function createQuestions(count: number, choices: Choices): PracticeQuestion[] {
  const [kind = 'all'] = choices.kind ?? [];
  const chosen = choices.tenses?.length ? choices.tenses : tenses[getLanguage()].initial;
  const verbs = getVerbs().filter(({ isRegular }) => kind === 'all' || isRegular === (kind === 'regular'));

  let waiting: string[] = [];
  return collect(count, () => {
    // Every tense that has been chosen comes up, before any of them comes again.
    if (waiting.length === 0) waiting = [...chosen];
    const id = pick(waiting);
    waiting = waiting.filter((other) => other !== id);
    for (;;) {
      const verb = pick(verbs);
      const tense = findTense(verb, id);
      if (tense) return createVerbQuestion(verb, tense, pick(tense.forms));
    }
  });
}

/** Some verbs do not have every tense: there is no imperative of "pouvoir". */
export function findTense({ conjugate }: Verb, id: string): Tense | undefined {
  return conjugate()
    .flatMap((mood) => mood.tenses)
    .find((tense) => tense.id === id);
}

export function createVerbQuestion(verb: Verb, tense: Tense, form: VerbForm): PracticeQuestion {
  const { person, accepted } = pickPerson(form);
  const others = accepted.slice(1).filter(() => !form.text.includes('('));
  const why = [
    ...(others.length > 0 ? [`One can also write ${others.map((other) => `«${other}»`).join(' or ')}.`] : []),
    tense.rule,
    ...(verb.note ? [verb.note] : []),
  ].join(' ');
  const sources: Reference[] = [...tense.sources];
  return {
    prompt: [verb.infinitive, tense.name, ...(person ? [person] : [])].join(' · '),
    isForeign: true,
    cue: `${verb.en}. ${tense.use}.`,
    ...(tense.forms.length > 1 && { tense }),
    solutions: createSolutions(accepted.flatMap((answer) => addPronouns(answer, person, tense))),
    why,
    sources,
  };
}

/** "il / elle" becomes one of them, and the participle after "être" has to agree with it. */
function pickPerson({ person, text, accepted }: VerbForm): { person?: string; accepted: readonly string[] } {
  if (person === undefined) return { accepted };
  if (person === "j'") return { person: 'je', accepted };
  const [masculine, feminine] = person.split(' / ');
  if (masculine === undefined || feminine === undefined) return { person, accepted };

  const isFeminine = pick([true, false]);
  const [first, second = first] = accepted;
  // Otherwise the forms are two ways to write the same, such as "paie" and "paye".
  const agrees = text.includes('(');
  if (!agrees) return { person: isFeminine ? feminine : masculine, accepted };
  return isFeminine ? { person: feminine, accepted: [second] } : { person: masculine, accepted: [first] };
}

/** One can write the verb alone, or with the pronoun. */
function addPronouns(answer: string, person: string | undefined, { id }: Tense): string[] {
  if (getLanguage() === 'nb') return id === 'imperativ' ? [answer] : [answer, `jeg ${answer}`];
  if (person === undefined || person.startsWith('(')) return [answer];

  const isElided = person === 'je' && /^[aeiouyhâêîôûéè]/i.test(answer);
  const withPronoun = isElided ? `j'${answer}` : `${person} ${answer}`;
  const that = /^[ie]/.test(withPronoun) ? "qu'" : 'que ';
  return [withPronoun, answer, ...(id === 'subjonctif' ? [`${that}${withPronoun}`] : [])];
}
