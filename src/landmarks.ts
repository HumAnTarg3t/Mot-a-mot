import type { WordId } from './vocabulary';

export type Landmarks = Readonly<Partial<Record<WordId, string>>>;

/**
 * The real places behind the drawings around CERN. Sources: OpenStreetMap, CERN, the Historical
 * Dictionary of Switzerland and INAO. Everything lies within about 5 km of CERN.
 */
export const cernLandmarks: Landmarks = {
  accelerateur: 'The Large Hadron Collider at CERN',
  aeroport: 'Geneva Airport',
  aimant: 'LHC magnets are on display at CERN',
  'arret-de-tram': 'The CERN terminus of tram 18',
  chateau: 'Château des Bois, a wine estate near Satigny',
  detecteur: 'ATLAS, one of the detectors at the LHC',
  douane: 'The border crossing between Meyrin and Saint-Genis-Pouilly',
  drapeaux: 'Flags of some of the CERN member states',
  eglise: 'Saint-Pierre de Pouilly in Saint-Genis-Pouilly',
  foret: 'The Bois de Serves by Saint-Genis-Pouilly',
  fromagerie: 'Bleu de Gex is the local blue cheese',
  frontiere: 'The border between France and Switzerland',
  gare: 'Meyrin railway station',
  globe: 'The Globe of Science and Innovation at CERN',
  hopital: 'The Hôpital de La Tour in Meyrin',
  laboratoire: 'The ATLAS site at CERN',
  lac: 'The Lac des Vernes in Meyrin',
  mairie: 'The town hall of Saint-Genis-Pouilly',
  marche: 'The market in Meyrin',
  montagnes: 'The Jura mountains',
  musee: 'CERN Science Gateway, designed by Renzo Piano',
  ordinateur: 'The World Wide Web was invented at CERN',
  'panneaux-solaires': 'On the roofs of CERN Science Gateway',
  piscine: 'The Piscine des Vergers in Meyrin',
  riviere: 'The Lion, which flows through Saint-Genis-Pouilly',
  sculpture: 'Wandering the Immeasurable at CERN',
  statue: 'The statue of Shiva at CERN',
  supermarche: 'Saint-Genis-Pouilly has a Carrefour Market',
  'terrain-de-golf': 'Golf Club des Serves',
  theatre: 'The Théâtre du Bordeau in Saint-Genis-Pouilly',
  tram: 'Tram 18 runs between Geneva and CERN',
  tunnel: 'The LHC tunnel, about 100 metres underground',
  vache: 'Montbéliarde cows give milk for Bleu de Gex',
  vignoble: 'Satigny is the largest wine-growing municipality in Switzerland',
};
