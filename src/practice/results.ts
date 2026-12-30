import { getLanguage, isLanguage, type Language } from '../language';
import type { TopicId } from './topic';

const KEY = 'mot-a-mot.practice';

/** A finished round, as it is stored in the browser. */
export interface PracticeResult {
  /** ISO 8601 in UTC. */
  readonly finishedAt: string;
  readonly language: Language;
  readonly topic: TopicId;
  readonly points: number;
  readonly total: number;
}

/** Every stored result in every language, newest first. */
export function loadPracticeResults(): PracticeResult[] {
  return readStored()
    .filter(isResult)
    .sort((a, b) => b.finishedAt.localeCompare(a.finishedAt));
}

/** The results for one topic in the language one is learning, newest first. */
export function loadTopicResults(topic: TopicId): PracticeResult[] {
  return loadPracticeResults().filter((result) => result.topic === topic && result.language === getLanguage());
}

/** Returns false when the browser does not allow anything to be stored. */
export function savePracticeResult(result: PracticeResult): boolean {
  return store([...readStored(), result]);
}

/** Adds results from another device to those that are here. Returns how many were new. */
export function importPracticeResults(results: unknown): number {
  if (!Array.isArray(results)) return 0;

  const stored = readStored();
  const known = new Set(stored.filter(isResult).map(getKey));
  const added = results.filter(isResult).filter((result) => {
    const isNew = !known.has(getKey(result));
    known.add(getKey(result));
    return isNew;
  });
  if (added.length > 0 && !store([...stored, ...added])) {
    throw new Error('The browser did not allow the results to be stored');
  }
  return added.length;
}

function getKey({ finishedAt, topic }: PracticeResult): string {
  return `${finishedAt} ${topic}`;
}

function readStored(): unknown[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function store(results: readonly unknown[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(results));
    return true;
  } catch {
    return false;
  }
}

/** Stored data can come from another version of the app, so it is checked before use. */
function isResult(value: unknown): value is PracticeResult {
  if (typeof value !== 'object' || value === null) return false;
  const { finishedAt, language, topic, points, total } = value as Record<string, unknown>;
  return (
    typeof finishedAt === 'string' &&
    !Number.isNaN(Date.parse(finishedAt)) &&
    isLanguage(language) &&
    typeof topic === 'string' &&
    typeof points === 'number' &&
    typeof total === 'number' &&
    points >= 0 &&
    points <= total &&
    total > 0
  );
}
