import { getLanguage, type Language } from '../../language';
import type { Stage } from '../stage';
import { frenchStages } from './french';
import { norwegianStages } from './norwegian';

/** Every stage, in the order in which they are played. */
export const stages: Readonly<Record<Language, readonly Stage[]>> = {
  fr: frenchStages,
  nb: norwegianStages,
};

export const ALL_STAGES: readonly Stage[] = Object.values(stages).flat();

/** The stages in the language one is learning. */
export function getStages(): readonly Stage[] {
  return stages[getLanguage()];
}
