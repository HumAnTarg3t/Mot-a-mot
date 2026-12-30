import type { FrenchWordList } from './word';

/** Words for the map around CERN that are not already used elsewhere. */
export const cernWords = {
  // CERN
  accelerateur: {
    fr: "l'accélérateur de particules",
    en: 'particle accelerator',
    gender: 'm',
    also: ["l'accélérateur"],
  },
  aimant: { fr: "l'aimant", en: 'magnet', gender: 'm' },
  casque: { fr: 'le casque', en: 'helmet', gender: 'm' },
  detecteur: { fr: 'le détecteur', en: 'detector', gender: 'm' },
  drapeaux: {
    fr: 'les drapeaux',
    en: 'flags',
    gender: 'm',
    plural: true,
    sources: ['word:drapeau'],
  },
  globe: { fr: 'le globe', en: 'globe', gender: 'm' },
  laboratoire: { fr: 'le laboratoire', en: 'laboratory', gender: 'm', also: ['le labo'] },
  musee: { fr: 'le musée', en: 'museum', gender: 'm' },
  ordinateur: { fr: "l'ordinateur", en: 'computer', gender: 'm', also: ["l'ordinateur portable"] },
  'panneaux-solaires': {
    fr: 'les panneaux solaires',
    en: 'solar panels',
    gender: 'm',
    plural: true,
    also: ['les panneaux photovoltaïques'],
    sources: ['word:panneau solaire'],
  },
  scientifique: { fr: 'la scientifique', en: 'scientist', gender: 'f', also: ['la chercheuse'] },
  sculpture: { fr: 'la sculpture', en: 'sculpture', gender: 'f' },
  statue: { fr: 'la statue', en: 'statue', gender: 'f' },
  technicien: { fr: 'le technicien', en: 'technician', gender: 'm' },
  tunnel: { fr: 'le tunnel', en: 'tunnel', gender: 'm' },

  // The border
  douane: { fr: 'la douane', en: 'customs', gender: 'f' },
  douanier: { fr: 'le douanier', en: 'customs officer', gender: 'm' },
  frontiere: { fr: 'la frontière', en: 'border', gender: 'f' },
  panneau: {
    fr: 'le panneau',
    en: 'road sign',
    gender: 'm',
    also: ['le panneau de signalisation', 'le panneau routier'],
  },

  // Transport
  aeroport: { fr: "l'aéroport", en: 'airport', gender: 'm' },
  'arret-de-tram': {
    fr: "l'arrêt de tram",
    en: 'tram stop',
    gender: 'm',
    also: ["l'arrêt de tramway"],
    sources: ['word:arrêt', 'word:tram'],
  },
  avion: { fr: "l'avion", en: 'plane', gender: 'm' },
  gare: { fr: 'la gare', en: 'railway station', gender: 'f' },
  piste: {
    fr: 'la piste',
    en: 'runway',
    gender: 'f',
    also: ["la piste d'atterrissage", 'la piste de décollage'],
  },
  rails: { fr: 'les rails', en: 'rails', gender: 'm', plural: true, sources: ['word:rail'] },
  'tour-de-controle': { fr: 'la tour de contrôle', en: 'control tower', gender: 'f' },
  train: { fr: 'le train', en: 'train', gender: 'm' },
  tram: { fr: 'le tram', en: 'tram', gender: 'm', also: ['le tramway'] },

  // Wine and farming
  champ: { fr: 'le champ', en: 'field', gender: 'm' },
  chateau: { fr: 'le château', en: 'castle', gender: 'm' },
  ferme: { fr: 'la ferme', en: 'farm', gender: 'f' },
  tonneau: { fr: 'le tonneau', en: 'barrel', gender: 'm', also: ['la barrique', 'le fût'] },
  tracteur: { fr: 'le tracteur', en: 'tractor', gender: 'm' },
  vache: { fr: 'la vache', en: 'cow', gender: 'f' },
  vigneron: { fr: 'le vigneron', en: 'winegrower', gender: 'm', also: ['le viticulteur'] },
  vignoble: { fr: 'le vignoble', en: 'vineyard', gender: 'm', also: ['la vigne', 'les vignes'] },

  // Mountains and nature
  foret: { fr: 'la forêt', en: 'forest', gender: 'f' },
  lac: { fr: 'le lac', en: 'lake', gender: 'm' },
  montagnes: {
    fr: 'les montagnes',
    en: 'mountains',
    gender: 'f',
    plural: true,
    sources: ['word:montagne'],
  },
  neige: { fr: 'la neige', en: 'snow', gender: 'f' },
  randonneuse: { fr: 'la randonneuse', en: 'hiker', gender: 'f' },

  // Towns
  fromagerie: { fr: 'la fromagerie', en: 'cheese shop', gender: 'f' },
  hopital: { fr: "l'hôpital", en: 'hospital', gender: 'm' },
  hotel: { fr: "l'hôtel", en: 'hotel', gender: 'm' },
  marche: { fr: 'le marché', en: 'market', gender: 'm' },
  piscine: { fr: 'la piscine', en: 'swimming pool', gender: 'f' },
  'terrain-de-golf': {
    fr: 'le terrain de golf',
    en: 'golf course',
    gender: 'm',
    also: ['le golf', 'le parcours de golf'],
    sources: ['word:terrain', 'word:golf'],
  },
  theatre: { fr: 'le théâtre', en: 'theatre', gender: 'm' },
} as const satisfies FrenchWordList;
