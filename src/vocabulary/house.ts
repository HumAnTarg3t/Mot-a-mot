import type { FrenchWordList } from './word';

export const houseWords = {
  // Rooms
  cuisine: { fr: 'la cuisine', en: 'kitchen', gender: 'f' },
  salon: {
    fr: 'le salon',
    en: 'living room',
    gender: 'm',
    also: ['le séjour', 'la salle de séjour'],
  },
  chambre: { fr: 'la chambre', en: 'bedroom', gender: 'f', also: ['la chambre à coucher'] },
  'salle-de-bains': {
    fr: 'la salle de bains',
    en: 'bathroom',
    gender: 'f',
    also: ['la salle de bain'],
  },
  cave: { fr: 'la cave', en: 'cellar', gender: 'f', also: ['le sous-sol'] },

  // Kitchen
  bouteille: { fr: 'la bouteille', en: 'bottle', gender: 'f' },
  casserole: { fr: 'la casserole', en: 'saucepan', gender: 'f' },
  chaise: { fr: 'la chaise', en: 'chair', gender: 'f' },
  cuisiniere: { fr: 'la cuisinière', en: 'stove', gender: 'f', also: ['la gazinière'] },
  evier: { fr: "l'évier", en: 'kitchen sink', gender: 'm' },
  fenetre: { fr: 'la fenêtre', en: 'window', gender: 'f' },
  horloge: { fr: "l'horloge", en: 'wall clock', gender: 'f', also: ['la pendule'] },
  refrigerateur: {
    fr: 'le réfrigérateur',
    en: 'fridge',
    gender: 'm',
    also: ['le frigo', 'le frigidaire'],
  },
  table: { fr: 'la table', en: 'table', gender: 'f' },
  tasse: { fr: 'la tasse', en: 'cup', gender: 'f' },

  // Living room
  bibliotheque: { fr: 'la bibliothèque', en: 'bookcase', gender: 'f' },
  canape: { fr: 'le canapé', en: 'sofa', gender: 'm', also: ['le sofa', 'le divan'] },
  chat: { fr: 'le chat', en: 'cat', gender: 'm' },
  lampe: { fr: 'la lampe', en: 'lamp', gender: 'f' },
  plante: { fr: 'la plante', en: 'plant', gender: 'f' },
  tableau: { fr: 'le tableau', en: 'painting', gender: 'm', also: ['la peinture'] },
  tapis: { fr: 'le tapis', en: 'rug', gender: 'm' },
  television: { fr: 'la télévision', en: 'TV', gender: 'f', also: ['la télé', 'le téléviseur'] },

  // Bedroom
  armoire: { fr: "l'armoire", en: 'wardrobe', gender: 'f', also: ['la garde-robe'] },
  couette: { fr: 'la couette', en: 'duvet', gender: 'f', also: ['le duvet'] },
  etagere: { fr: "l'étagère", en: 'shelf', gender: 'f' },
  lit: { fr: 'le lit', en: 'bed', gender: 'm' },
  livres: { fr: 'les livres', en: 'books', gender: 'm', plural: true, sources: ['word:livre'] },
  oreiller: { fr: "l'oreiller", en: 'pillow', gender: 'm' },
  reveil: { fr: 'le réveil', en: 'alarm clock', gender: 'm', also: ['le réveille-matin'] },
  rideaux: {
    fr: 'les rideaux',
    en: 'curtains',
    gender: 'm',
    plural: true,
    sources: ['word:rideau'],
  },
  'table-de-chevet': {
    fr: 'la table de chevet',
    en: 'bedside table',
    gender: 'f',
    also: ['la table de nuit'],
  },
  vase: { fr: 'le vase', en: 'vase', gender: 'm' },

  // Bathroom
  baignoire: { fr: 'la baignoire', en: 'bathtub', gender: 'f' },
  'brosse-a-dents': { fr: 'la brosse à dents', en: 'toothbrush', gender: 'f' },
  lavabo: { fr: 'le lavabo', en: 'bathroom sink', gender: 'm' },
  miroir: { fr: 'le miroir', en: 'mirror', gender: 'm', also: ['la glace'] },
  'papier-toilette': {
    fr: 'le papier toilette',
    en: 'toilet paper',
    gender: 'm',
    also: ['le papier hygiénique', 'le papier de toilette'],
  },
  robinet: { fr: 'le robinet', en: 'tap', gender: 'm' },
  savon: { fr: 'le savon', en: 'soap', gender: 'm' },
  serviette: {
    fr: 'la serviette',
    en: 'towel',
    gender: 'f',
    also: ['la serviette de bain', 'la serviette de toilette'],
  },
  toilettes: { fr: 'les toilettes', en: 'toilet', gender: 'f', plural: true, also: ['les WC'] },

  // Cellar
  'boule-a-facettes': {
    fr: 'la boule à facettes',
    en: 'disco ball',
    gender: 'f',
    also: ['la boule disco'],
  },
  bouton: { fr: 'le bouton', en: 'button', gender: 'm' },
  'canon-laser': {
    fr: 'le canon laser',
    en: 'laser cannon',
    gender: 'm',
    sources: ['word:canon', 'word:laser'],
  },
  cible: { fr: 'la cible', en: 'target', gender: 'f' },
  escalier: { fr: "l'escalier", en: 'stairs', gender: 'm', also: ['les escaliers'] },
  etabli: { fr: "l'établi", en: 'workbench', gender: 'm' },
  hologramme: { fr: "l'hologramme", en: 'hologram', gender: 'm' },
  'imprimante-laser': { fr: "l'imprimante laser", en: 'laser printer', gender: 'f' },
  'lunettes-de-protection': {
    fr: 'les lunettes de protection',
    en: 'safety goggles',
    gender: 'f',
    plural: true,
    also: ['les lunettes de sécurité'],
    sources: ['word:lunettes', 'word:protection'],
  },
  'pointeur-laser': { fr: 'le pointeur laser', en: 'laser pointer', gender: 'm' },
  prisme: { fr: 'le prisme', en: 'prism', gender: 'm' },
  'rayon-laser': {
    fr: 'le rayon laser',
    en: 'laser beam',
    gender: 'm',
    also: ['le faisceau laser'],
  },
  robot: { fr: 'le robot', en: 'robot', gender: 'm' },
  'sabre-laser': { fr: 'le sabre laser', en: 'lightsaber', gender: 'm' },
} as const satisfies FrenchWordList;
