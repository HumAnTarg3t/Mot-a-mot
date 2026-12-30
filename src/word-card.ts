import { element } from './dom';
import type { Selection } from './drawing';
import { getLanguage } from './language';
import { getPlace, isPlaceId, type PlaceId } from './places';
import { formatRoute, type PlaceMode, type PlaceRoute } from './route';
import type { SignContent } from './sign';
import { createSourceButton } from './sources/source-list';
import { canSpeak, speak } from './speech';
import { getWord, type Gender, type Word, type WordId } from './vocabulary';
import { swapGender } from './vocabulary/word';

const GENDER_NAMES: Readonly<Record<Gender, string>> = {
  m: 'masculine',
  f: 'feminine',
  n: 'neuter',
  mf: 'feminine or masculine',
};

/** E.g. "masculine, plural". */
export function describeGender({ gender, plural }: Word): string {
  // Norwegian nouns behave the same in the plural, whatever their gender is.
  if (plural && getLanguage() === 'nb') return 'plural';
  return plural ? `${GENDER_NAMES[gender]}, plural` : GENDER_NAMES[gender];
}

/** How to say "the …" when that is an ending, e.g. "klokka or klokken". */
export function getDefiniteForms({ definite, gender, plural }: Word): string[] {
  if (definite === undefined) return [];
  return gender === 'mf' && !plural ? [...new Set([definite, swapGender(definite)])] : [definite];
}

/** The name with translation, pronunciation, a source, and a way in if there is one. */
export function createWordCard({ id, target }: Selection, { place, mode }: PlaceRoute): SignContent {
  const word = getWord(id);
  const landmark = getLandmark(place, id);
  const definite = getDefiniteForms(word).flatMap((form, index) => [
    index === 0 ? '“the” is an ending: ' : ' or ',
    element('strong', { lang: getLanguage() }, form),
  ]);
  return {
    text: [
      element('p', { class: 'sign__title', lang: getLanguage() }, word.name),
      element('p', { class: 'sign__details' }, `${word.en} · ${describeGender(word)}`),
      ...(definite.length > 0 ? [element('p', { class: 'sign__details' }, ...definite)] : []),
      ...(landmark ? [element('p', { class: 'sign__details sign__landmark' }, landmark)] : []),
    ],
    controls: [
      ...createSpeakButton(word.name),
      ...createEntrance(target, mode),
      ...createSourceButton(word.sources),
    ],
  };
}

function getLandmark(placeId: PlaceId, id: WordId): string | undefined {
  const place = getPlace(placeId);
  return place.kind === 'map' ? place.landmarks?.[id] : undefined;
}

export function createSpeakButton(text: string): HTMLElement[] {
  if (!canSpeak()) return [];

  const button = element('button', { type: 'button', class: 'button' }, 'Hear pronunciation');
  button.addEventListener('click', () => speak(text));
  return [button];
}

export function createEntrance(target: HTMLElement | SVGElement, mode: PlaceMode): HTMLElement[] {
  const { place } = target.dataset;
  if (!isPlaceId(place)) return [];

  return [element('a', { href: formatRoute({ place, mode }), class: 'button' }, 'Go inside')];
}
