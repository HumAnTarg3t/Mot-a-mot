import type { FrenchWordList } from './word';

/** Words for the café that are not already used elsewhere. */
export const cafeWords = {
  // Parts of the café
  comptoir: { fr: 'le comptoir', en: 'counter', gender: 'm' },
  terrasse: { fr: 'la terrasse', en: 'terrace', gender: 'f' },

  // At the counter
  'croque-monsieur': {
    fr: 'le croque-monsieur',
    en: 'toasted ham and cheese sandwich',
    gender: 'm',
  },
  expresso: { fr: "l'expresso", en: 'espresso', gender: 'm', also: ["l'espresso", "l'express"] },
  gateau: { fr: 'le gâteau', en: 'cake', gender: 'm' },
  'machine-a-cafe': { fr: 'la machine à café', en: 'coffee machine', gender: 'f' },
  menu: { fr: 'le menu', en: 'menu', gender: 'm', also: ['la carte'] },
  serveuse: { fr: 'la serveuse', en: 'waitress', gender: 'f' },
  sucre: { fr: 'le sucre', en: 'sugar', gender: 'm' },
  tabouret: { fr: 'le tabouret', en: 'stool', gender: 'm' },
  theiere: { fr: 'la théière', en: 'teapot', gender: 'f' },
  verre: { fr: 'le verre', en: 'glass', gender: 'm' },

  // On the terrace
  accordeon: { fr: "l'accordéon", en: 'accordion', gender: 'm' },
  addition: { fr: "l'addition", en: 'bill', gender: 'f', also: ['la note'] },
  'appareil-photo': { fr: "l'appareil photo", en: 'camera', gender: 'm' },
  'creme-glacee': { fr: 'la glace', en: 'ice cream', gender: 'f', also: ['la crème glacée'] },
  crepe: { fr: 'la crêpe', en: 'crêpe', gender: 'f' },
  journal: { fr: 'le journal', en: 'newspaper', gender: 'm' },
  musicienne: { fr: 'la musicienne', en: 'musician', gender: 'f', also: ["l'accordéoniste"] },
  parasol: { fr: 'le parasol', en: 'parasol', gender: 'm' },
  pigeon: { fr: 'le pigeon', en: 'pigeon', gender: 'm' },
  plateau: { fr: 'le plateau', en: 'tray', gender: 'm' },
  serveur: { fr: 'le serveur', en: 'waiter', gender: 'm' },
  touriste: { fr: 'le touriste', en: 'tourist', gender: 'm' },
} as const satisfies FrenchWordList;
