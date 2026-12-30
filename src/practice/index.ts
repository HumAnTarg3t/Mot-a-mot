import { createConjugationTopic } from './conjugation';
import { createNumberTopic } from './numbers';
import { createPlacementTopic } from './placement';
import type { Topic, TopicId } from './topic';
import { createWeekdayTopic } from './weekdays';

const topics: Readonly<Record<TopicId, () => Topic>> = {
  numbers: createNumberTopic,
  weekdays: createWeekdayTopic,
  placement: createPlacementTopic,
  conjugation: createConjugationTopic,
};

export const TOPICS = Object.keys(topics) as TopicId[];

/** What to practise, in the language one is learning. */
export function getTopic(id: TopicId): Topic {
  return topics[id]();
}
