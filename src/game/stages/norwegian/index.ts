import type { Stage } from '../../stage';
import { a1Stages } from './a1';
import { a2Stages } from './a2';
import { b1Stages } from './b1';
import { b2Stages } from './b2';
import { c1Stages } from './c1';

export const norwegianStages: readonly Stage[] = [
  ...a1Stages,
  ...a2Stages,
  ...b1Stages,
  ...b2Stages,
  ...c1Stages,
];
