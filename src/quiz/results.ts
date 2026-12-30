import { getLanguage, isLanguage, type Language } from '../language';
import { isPlaceId, type PlaceId } from '../places';
import { isWordId, type WordId } from '../vocabulary';
import { isGrade, type Grade } from './grade';
import { levels, type Level } from './question';

const KEY = 'mot-a-mot.results';

/** A finished round, as it is stored in the browser. */
export interface Result {
  /** ISO 8601 in UTC, e.g. "2026-12-30T13:05:00.000Z". */
  readonly finishedAt: string;
  /** Missing in the oldest results, from when one could only learn French. */
  readonly language?: Language;
  readonly place: PlaceId;
  readonly level: Level;
  readonly points: number;
  readonly total: number;
  /** How each object went. Missing in the oldest results. */
  readonly grades?: Readonly<Partial<Record<WordId, Grade>>>;
}

/** Every stored result in every language, newest first. */
export function loadResults(): Result[] {
  return readStored()
    .filter(isResult)
    .sort((a, b) => b.finishedAt.localeCompare(a.finishedAt));
}

/** The results in the language one is learning, newest first. */
export function loadCurrentResults(): Result[] {
  return loadResults().filter(({ language = 'fr' }) => language === getLanguage());
}

/** Returns false when the browser does not allow anything to be stored. */
export function saveResult(result: Result): boolean {
  return store([...readStored(), result]);
}

export function findBest(
  results: readonly Result[],
  place: PlaceId,
  level: Level,
): Result | undefined {
  return results
    .filter((result) => result.place === place && result.level === level)
    .sort((a, b) => b.points / b.total - a.points / a.total)[0];
}

/** How each word went the last time it was asked about at this level, wherever that was. */
export function findLastGrades(results: readonly Result[], level: Level): Map<WordId, Grade> {
  const lastGrades = new Map<WordId, Grade>();
  for (const { level: other, grades = {} } of results) {
    if (other !== level) continue;
    for (const [id, grade] of Object.entries(grades)) {
      if (isWordId(id) && isGrade(grade) && !lastGrades.has(id)) lastGrades.set(id, grade);
    }
  }
  return lastGrades;
}

// --- Moving results to another device ---

/** Adds results from another device to those that are here. Returns how many were new. */
export function importResults(results: unknown): number {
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

function getKey({ finishedAt, place, level }: Result): string {
  return `${finishedAt} ${place} ${level}`;
}

// --- Storage ---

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
function isResult(value: unknown): value is Result {
  if (typeof value !== 'object' || value === null) return false;
  const { finishedAt, language, place, level, points, total, grades } = value as Record<string, unknown>;
  return (
    typeof finishedAt === 'string' &&
    !Number.isNaN(Date.parse(finishedAt)) &&
    (language === undefined || isLanguage(language)) &&
    typeof place === 'string' &&
    isPlaceId(place) &&
    typeof level === 'number' &&
    Object.hasOwn(levels, level) &&
    typeof points === 'number' &&
    typeof total === 'number' &&
    points >= 0 &&
    points <= total &&
    total > 0 &&
    (grades === undefined || (typeof grades === 'object' && grades !== null))
  );
}
