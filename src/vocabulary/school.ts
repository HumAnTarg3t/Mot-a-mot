import type { FrenchWordList } from './word';

/** Words for the school that are not already used elsewhere. */
export const schoolWords = {
  // Parts of the school
  'cour-de-recreation': {
    fr: 'la cour de récréation',
    en: 'school playground',
    gender: 'f',
    also: ['la cour', 'la cour de récré'],
  },
  'salle-de-classe': {
    fr: 'la salle de classe',
    en: 'classroom',
    gender: 'f',
    also: ['la classe'],
  },

  // Classroom
  bureau: { fr: 'le bureau', en: 'desk', gender: 'm', also: ['le pupitre'] },
  cahier: { fr: 'le cahier', en: 'exercise book', gender: 'm' },
  cartable: { fr: 'le cartable', en: 'school bag', gender: 'm' },
  'carte-de-france': { fr: 'la carte de France', en: 'map of France', gender: 'f' },
  ciseaux: { fr: 'les ciseaux', en: 'scissors', gender: 'm', plural: true },
  colle: { fr: 'la colle', en: 'glue', gender: 'f' },
  craie: { fr: 'la craie', en: 'chalk', gender: 'f' },
  crayon: { fr: 'le crayon', en: 'pencil', gender: 'm', also: ['le crayon à papier'] },
  eleve: { fr: "l'élève", en: 'pupil', gender: 'm', also: ["l'écolier"] },
  gomme: { fr: 'la gomme', en: 'eraser', gender: 'f' },
  maitresse: {
    fr: 'la maîtresse',
    en: 'primary school teacher',
    gender: 'f',
    also: ["l'institutrice", "l'enseignante", 'la professeure'],
  },
  regle: { fr: 'la règle', en: 'ruler', gender: 'f' },
  stylo: { fr: 'le stylo', en: 'pen', gender: 'm' },
  'tableau-noir': { fr: 'le tableau noir', en: 'blackboard', gender: 'm', also: ['le tableau'] },

  // School playground
  'bac-a-sable': { fr: 'le bac à sable', en: 'sandpit', gender: 'm' },
  ballon: { fr: 'le ballon', en: 'ball', gender: 'm' },
  billes: { fr: 'les billes', en: 'marbles', gender: 'f', plural: true, sources: ['word:bille'] },
  cloche: { fr: 'la cloche', en: 'bell', gender: 'f' },
  'corde-a-sauter': { fr: 'la corde à sauter', en: 'skipping rope', gender: 'f' },
  gouter: { fr: 'le goûter', en: 'afternoon snack', gender: 'm' },
  marelle: { fr: 'la marelle', en: 'hopscotch', gender: 'f' },
  'panier-de-basket': {
    fr: 'le panier de basket',
    en: 'basketball hoop',
    gender: 'm',
    also: ['le panier'],
    sources: ['word:panier', 'word:basket'],
  },
  pelle: { fr: 'la pelle', en: 'spade', gender: 'f' },
  seau: { fr: 'le seau', en: 'bucket', gender: 'm' },
  trottinette: { fr: 'la trottinette', en: 'scooter', gender: 'f' },
} as const satisfies FrenchWordList;
