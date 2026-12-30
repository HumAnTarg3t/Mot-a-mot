import comptoir from './drawings/cafe/comptoir.svg?raw';
import terrasse from './drawings/cafe/terrasse.svg?raw';
import cern from './drawings/cern.svg?raw';
import bloc from './drawings/climbing/bloc.svg?raw';
import campement from './drawings/climbing/campement.svg?raw';
import murDEscalade from './drawings/climbing/mur-d-escalade.svg?raw';
import paroi from './drawings/climbing/paroi.svg?raw';
import cave1 from './drawings/house/cave-1.svg?raw';
import cave2 from './drawings/house/cave-2.svg?raw';
import chambre from './drawings/house/chambre.svg?raw';
import cuisine from './drawings/house/cuisine.svg?raw';
import salleDeBains from './drawings/house/salle-de-bains.svg?raw';
import salon from './drawings/house/salon.svg?raw';
import neighbourhood from './drawings/neighbourhood.svg?raw';
import courDeRecreation from './drawings/school/cour-de-recreation.svg?raw';
import salleDeClasse from './drawings/school/salle-de-classe.svg?raw';
import exposition from './drawings/science-gateway/exposition.svg?raw';
import laboratoire from './drawings/science-gateway/laboratoire.svg?raw';
import boissons from './drawings/supermarket/boissons.svg?raw';
import boucherie from './drawings/supermarket/boucherie.svg?raw';
import boulangerie from './drawings/supermarket/boulangerie.svg?raw';
import caisse from './drawings/supermarket/caisse.svg?raw';
import cremerie from './drawings/supermarket/cremerie.svg?raw';
import epicerie from './drawings/supermarket/epicerie.svg?raw';
import fruitsEtLegumes from './drawings/supermarket/fruits-et-legumes.svg?raw';
import poissonnerie from './drawings/supermarket/poissonnerie.svg?raw';
import { cernLandmarks, type Landmarks } from './landmarks';
import { getLanguage, type Language } from './language';
import type { WordId } from './vocabulary';

/** The name of a place in each of the languages one can learn. */
type Title = Readonly<Record<Language, string>>;

/** A room in the house or a department in the supermarket. */
export interface Section {
  readonly id: WordId;
  /** SVG drawing in which every clickable object is marked with `data-word`. */
  readonly svg: string;
  /** Placed below street level, across the full width of the building. */
  readonly underground?: true;
}

export interface Building {
  readonly kind: 'building';
  readonly title: Title;
  readonly sections: readonly Section[];
  /** A place under the open sky, without a roof and walls. */
  readonly outdoors?: true;
}

/** A drawing larger than the screen. `data-place` marks buildings one can enter. */
export interface NeighbourhoodMap {
  readonly kind: 'map';
  readonly title: Title;
  readonly svg: string;
  readonly startAt: WordId;
  /** What the objects are in real life, if the map shows a real area. */
  readonly landmarks?: Landmarks;
}

export type Place = Building | NeighbourhoodMap;

export const places = {
  quartier: { kind: 'map', title: { fr: 'Le quartier', nb: 'Nabolaget' }, svg: neighbourhood, startAt: 'maison' },
  cern: {
    kind: 'map',
    title: { fr: 'Autour du CERN', nb: 'Rundt CERN' },
    svg: cern,
    startAt: 'globe',
    landmarks: cernLandmarks,
  },
  maison: {
    kind: 'building',
    title: { fr: 'La maison', nb: 'Huset' },
    sections: [
      { id: 'chambre', svg: chambre },
      { id: 'salle-de-bains', svg: salleDeBains },
      { id: 'cuisine', svg: cuisine },
      { id: 'salon', svg: salon },
      // Two drawings side by side, stacked on narrow screens.
      { id: 'cave', svg: cave1 + cave2, underground: true },
    ],
  },
  supermarche: {
    kind: 'building',
    title: { fr: 'Le supermarché', nb: 'Supermarkedet' },
    sections: [
      { id: 'fruits-et-legumes', svg: fruitsEtLegumes },
      { id: 'boulangerie', svg: boulangerie },
      { id: 'cremerie', svg: cremerie },
      { id: 'boucherie', svg: boucherie },
      { id: 'poissonnerie', svg: poissonnerie },
      { id: 'epicerie', svg: epicerie },
      { id: 'boissons', svg: boissons },
      { id: 'caisse', svg: caisse },
    ],
  },
  cafe: {
    kind: 'building',
    title: { fr: 'Le café', nb: 'Kafeen' },
    sections: [
      { id: 'comptoir', svg: comptoir },
      { id: 'terrasse', svg: terrasse },
    ],
  },
  ecole: {
    kind: 'building',
    title: { fr: "L'école", nb: 'Skolen' },
    sections: [
      { id: 'salle-de-classe', svg: salleDeClasse },
      { id: 'cour-de-recreation', svg: courDeRecreation },
    ],
  },
  'salle-d-escalade': {
    kind: 'building',
    title: { fr: "La salle d'escalade", nb: 'Klatresenteret' },
    sections: [
      { id: 'bloc', svg: bloc },
      { id: 'mur-d-escalade', svg: murDEscalade },
    ],
  },
  falaise: {
    kind: 'building',
    title: { fr: 'La falaise', nb: 'Klatrefeltet' },
    outdoors: true,
    sections: [
      { id: 'paroi', svg: paroi },
      { id: 'campement', svg: campement },
    ],
  },
  'science-gateway': {
    kind: 'building',
    title: { fr: 'Le Portail de la science', nb: 'Science Gateway' },
    sections: [
      { id: 'exposition', svg: exposition },
      { id: 'laboratoire', svg: laboratoire },
    ],
  },
} as const satisfies Record<string, Place>;

export type PlaceId = keyof typeof places;

export function getPlace(id: PlaceId): Place {
  return places[id];
}

/** The name of the place in the language one is learning. */
export function getTitle(id: PlaceId): string {
  return places[id].title[getLanguage()];
}

export function isPlaceId(id: string | undefined): id is PlaceId {
  return id !== undefined && Object.hasOwn(places, id);
}
