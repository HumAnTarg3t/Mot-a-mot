import type { FrenchWordList } from './word';

export const neighbourhoodWords = {
  // Places
  quartier: { fr: 'le quartier', en: 'neighbourhood', gender: 'm' },
  maison: { fr: 'la maison', en: 'house', gender: 'f' },
  supermarche: { fr: 'le supermarché', en: 'supermarket', gender: 'm' },

  // Buildings
  cafe: { fr: 'le café', en: 'café', gender: 'm' },
  ecole: { fr: "l'école", en: 'school', gender: 'f' },
  eglise: { fr: "l'église", en: 'church', gender: 'f' },
  immeuble: { fr: "l'immeuble", en: 'apartment building', gender: 'm' },
  mairie: { fr: 'la mairie', en: 'town hall', gender: 'f', also: ["l'hôtel de ville"] },
  'maison-bleue': {
    fr: 'la maison bleue',
    en: 'blue house',
    gender: 'f',
    sources: ['word:maison', 'word:bleu'],
  },
  'maison-jaune': {
    fr: 'la maison jaune',
    en: 'yellow house',
    gender: 'f',
    sources: ['word:maison', 'word:jaune'],
  },
  'maison-rouge': {
    fr: 'la maison rouge',
    en: 'red house',
    gender: 'f',
    sources: ['word:maison', 'word:rouge'],
  },
  pharmacie: { fr: 'la pharmacie', en: 'pharmacy', gender: 'f' },

  // Roads
  parking: { fr: 'le parking', en: 'car park', gender: 'm', also: ['le parc de stationnement'] },
  'passage-pieton': {
    fr: 'le passage piéton',
    en: 'pedestrian crossing',
    gender: 'm',
    also: ['le passage piétons', 'le passage pour piétons', 'le passage clouté'],
  },
  pont: { fr: 'le pont', en: 'bridge', gender: 'm' },
  'rond-point': {
    fr: 'le rond-point',
    en: 'roundabout',
    gender: 'm',
    also: ['le giratoire', 'le carrefour giratoire'],
  },
  rue: { fr: 'la rue', en: 'street', gender: 'f' },
  trottoir: { fr: 'le trottoir', en: 'pavement', gender: 'm' },

  // Vehicles and street furniture
  'arret-de-bus': {
    fr: "l'arrêt de bus",
    en: 'bus stop',
    gender: 'm',
    also: ["l'arrêt d'autobus", "l'abribus"],
  },
  banc: { fr: 'le banc', en: 'bench', gender: 'm' },
  bateau: { fr: 'le bateau', en: 'boat', gender: 'm' },
  'boite-aux-lettres': {
    fr: 'la boîte aux lettres',
    en: 'letterbox',
    gender: 'f',
    also: ['la boîte à lettres'],
  },
  bus: { fr: 'le bus', en: 'bus', gender: 'm', also: ["l'autobus"] },
  'feu-tricolore': {
    fr: 'le feu tricolore',
    en: 'traffic light',
    gender: 'm',
    also: ['le feu de circulation', 'le feu de signalisation', 'le feu rouge', 'les feux tricolores'],
  },
  fontaine: { fr: 'la fontaine', en: 'fountain', gender: 'f' },
  lampadaire: { fr: 'le lampadaire', en: 'street lamp', gender: 'm', also: ['le réverbère'] },
  poubelle: { fr: 'la poubelle', en: 'bin', gender: 'f' },
  velo: { fr: 'le vélo', en: 'bicycle', gender: 'm', also: ['la bicyclette'] },
  voiture: { fr: 'la voiture', en: 'car', gender: 'f', also: ["l'auto", "l'automobile"] },

  // Nature and park
  arbre: { fr: "l'arbre", en: 'tree', gender: 'm' },
  balancoire: { fr: 'la balançoire', en: 'swing', gender: 'f' },
  canard: { fr: 'le canard', en: 'duck', gender: 'm' },
  chien: { fr: 'le chien', en: 'dog', gender: 'm' },
  etang: { fr: "l'étang", en: 'pond', gender: 'm' },
  fleurs: { fr: 'les fleurs', en: 'flowers', gender: 'f', plural: true, sources: ['word:fleur'] },
  parc: { fr: 'le parc', en: 'park', gender: 'm', also: ['le jardin public'] },
  petanque: {
    fr: 'la pétanque',
    en: 'pétanque (boules)',
    gender: 'f',
    also: ['le jeu de boules', 'les boules'],
  },
  riviere: { fr: 'la rivière', en: 'river', gender: 'f' },
  toboggan: { fr: 'le toboggan', en: 'slide', gender: 'm' },

  // People
  bebe: { fr: 'le bébé', en: 'baby', gender: 'm' },
  facteur: { fr: 'le facteur', en: 'postman', gender: 'm' },
  femme: { fr: 'la femme', en: 'woman', gender: 'f' },
  fille: { fr: 'la fille', en: 'girl', gender: 'f', also: ['la petite fille', 'la fillette'] },
  garcon: { fr: 'le garçon', en: 'boy', gender: 'm', also: ['le petit garçon'] },
  'grand-mere': { fr: 'la grand-mère', en: 'grandmother', gender: 'f', also: ['la mamie'] },
  'grand-pere': {
    fr: 'le grand-père',
    en: 'grandfather',
    gender: 'm',
    also: ['le papi', 'le papy'],
  },
  homme: { fr: "l'homme", en: 'man', gender: 'm' },
  policiere: {
    fr: 'la policière',
    en: 'police officer',
    gender: 'f',
    also: ["l'agente de police"],
  },
} as const satisfies FrenchWordList;
