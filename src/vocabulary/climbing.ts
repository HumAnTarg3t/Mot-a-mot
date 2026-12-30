import type { FrenchWordList } from './word';

export const climbingWords = {
  // Places
  'salle-d-escalade': { fr: "la salle d'escalade", en: 'climbing gym', gender: 'f' },
  falaise: { fr: 'la falaise', en: 'crag', gender: 'f' },
  bloc: { fr: 'le bloc', en: 'bouldering', gender: 'm' },
  'mur-d-escalade': { fr: "le mur d'escalade", en: 'climbing wall', gender: 'm' },
  paroi: { fr: 'la paroi', en: 'rock face', gender: 'f', also: ['la paroi rocheuse'] },
  campement: { fr: 'le campement', en: 'camp', gender: 'm' },

  // Bouldering
  prise: { fr: 'la prise', en: 'hold', gender: 'f', also: ["la prise d'escalade"] },
  'tapis-de-reception': {
    fr: 'le tapis de réception',
    en: 'crash mat',
    gender: 'm',
    also: ['le tapis', 'le matelas'],
    sources: ['word:tapis', 'word:réception'],
  },
  grimpeuse: { fr: 'la grimpeuse', en: 'climber', gender: 'f' },
  magnesie: { fr: 'la magnésie', en: 'climbing chalk', gender: 'f' },
  'chaussons-d-escalade': {
    fr: "les chaussons d'escalade",
    en: 'climbing shoes',
    gender: 'm',
    plural: true,
    also: ['les chaussons'],
    sources: ['word:chausson', 'word:escalade'],
  },
  brosse: { fr: 'la brosse', en: 'brush', gender: 'f' },
  surplomb: { fr: 'le surplomb', en: 'overhang', gender: 'm', also: ['le dévers'] },

  // Climbing with a rope
  voie: { fr: 'la voie', en: 'climbing route', gender: 'f', also: ["la voie d'escalade"] },
  corde: { fr: 'la corde', en: 'rope', gender: 'f' },
  baudrier: { fr: 'le baudrier', en: 'harness', gender: 'm', also: ['le harnais'] },
  mousqueton: { fr: 'le mousqueton', en: 'carabiner', gender: 'm' },
  degaine: { fr: 'la dégaine', en: 'quickdraw', gender: 'f' },
  assureur: { fr: "l'assureur", en: 'belayer', gender: 'm' },
  descendeur: {
    fr: 'le descendeur',
    en: 'belay device',
    gender: 'm',
    also: ["le système d'assurage", "l'appareil d'assurage"],
  },
  noeud: { fr: 'le nœud', en: 'knot', gender: 'm', also: ['le nœud en huit'] },
  'sac-a-magnesie': {
    fr: 'le sac à magnésie',
    en: 'chalk bag',
    gender: 'm',
    sources: ['word:sac', 'word:magnésie'],
  },

  // On the rock
  fissure: { fr: 'la fissure', en: 'crack', gender: 'f' },
  dalle: { fr: 'la dalle', en: 'slab', gender: 'f', sources: ['word:dalle', 'climbing-slab'] },
  diedre: {
    fr: 'le dièdre',
    en: 'dihedral corner',
    gender: 'm',
    sources: ['word:dièdre', 'climbing-corner'],
  },
  arete: { fr: "l'arête", en: 'rock edge', gender: 'f' },
  vire: { fr: 'la vire', en: 'ledge', gender: 'f' },
  spit: { fr: 'le spit', en: 'bolt', gender: 'm' },
  relais: { fr: 'le relais', en: 'belay station', gender: 'm' },
  rappel: { fr: 'le rappel', en: 'abseil', gender: 'm', also: ['la descente en rappel'] },
  sommet: { fr: 'le sommet', en: 'summit', gender: 'm' },
  aigle: { fr: "l'aigle", en: 'eagle', gender: 'm' },
  nuage: { fr: 'le nuage', en: 'cloud', gender: 'm' },

  // In the camp
  tente: { fr: 'la tente', en: 'tent', gender: 'f' },
  topo: { fr: 'le topo', en: 'guidebook', gender: 'm' },
  'crash-pad': {
    fr: 'le crash-pad',
    en: 'bouldering pad',
    gender: 'm',
    also: ['le crashpad', 'le tapis de réception', 'le matelas de sécurité'],
    sources: ['climbing-words'],
  },
  'sac-a-dos': { fr: 'le sac à dos', en: 'backpack', gender: 'm' },
  sentier: { fr: 'le sentier', en: 'path', gender: 'm', also: ['le chemin'] },
  coinceur: { fr: 'le coinceur', en: 'climbing cam', gender: 'm', also: ['le friend'] },
  sangle: { fr: 'la sangle', en: 'sling', gender: 'f' },
  gourde: { fr: 'la gourde', en: 'water bottle', gender: 'f' },
  cairn: { fr: 'le cairn', en: 'cairn', gender: 'm' },
  chamois: { fr: 'le chamois', en: 'chamois', gender: 'm' },
} as const satisfies FrenchWordList;
