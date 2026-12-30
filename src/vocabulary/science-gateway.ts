import type { FrenchWordList } from './word';

/** Words for CERN Science Gateway that are not already used elsewhere. */
export const scienceGatewayWords = {
  // Exhibition
  exposition: { fr: "l'exposition", en: 'exhibition', gender: 'f' },
  atome: { fr: "l'atome", en: 'atom', gender: 'm' },
  'big-bang': { fr: 'le big bang', en: 'Big Bang', gender: 'm' },
  ecran: { fr: "l'écran", en: 'screen', gender: 'm' },
  etoile: { fr: "l'étoile", en: 'star', gender: 'f' },
  galaxie: { fr: 'la galaxie', en: 'galaxy', gender: 'f' },
  guide: { fr: 'la guide', en: 'guide', gender: 'f' },
  maquette: { fr: 'la maquette', en: 'scale model', gender: 'f' },
  planete: { fr: 'la planète', en: 'planet', gender: 'f' },
  telescope: { fr: 'le télescope', en: 'telescope', gender: 'm' },

  // Laboratory
  ampoule: { fr: "l'ampoule", en: 'light bulb', gender: 'f' },
  blouse: { fr: 'la blouse', en: 'lab coat', gender: 'f' },
  calculatrice: { fr: 'la calculatrice', en: 'calculator', gender: 'f', also: ['la calculette'] },
  eprouvette: { fr: "l'éprouvette", en: 'test tube', gender: 'f', also: ['le tube à essai'] },
  etudiant: { fr: "l'étudiant", en: 'student', gender: 'm' },
  'fil-electrique': { fr: 'le fil électrique', en: 'electric wire', gender: 'm', also: ['le fil'] },
  gants: { fr: 'les gants', en: 'gloves', gender: 'm', plural: true },
  loupe: { fr: 'la loupe', en: 'magnifying glass', gender: 'f' },
  microscope: { fr: 'le microscope', en: 'microscope', gender: 'm' },
  pile: { fr: 'la pile', en: 'battery', gender: 'f' },
  thermometre: { fr: 'le thermomètre', en: 'thermometer', gender: 'm' },
  tournevis: { fr: 'le tournevis', en: 'screwdriver', gender: 'm' },
} as const satisfies FrenchWordList;
