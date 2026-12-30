import { getPlace } from '../places';
import type { Scene } from './stage';

export function getSceneSvg({ place: placeId, section: sectionId }: Scene): string {
  const place = getPlace(placeId);
  if (place.kind === 'map') return place.svg;

  const section = place.sections.find(({ id }) => id === sectionId);
  if (!section) throw new Error(`There is no "${sectionId}" in "${placeId}"`);
  return section.svg;
}
