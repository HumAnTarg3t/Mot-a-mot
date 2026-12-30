import { ALL_STAGES } from './stages';

const KEY = 'mot-a-mot.game';

export interface Progress {
  /** The ids of the stages in which every answer has been right. */
  readonly completed: ReadonlySet<string>;
  /** What one has answered correctly in the stages one has started on, by the id of the stage. */
  readonly solved: ReadonlyMap<string, ReadonlySet<string>>;
}

export function loadProgress(): Progress {
  const stored = readStored();
  const completed = isStrings(stored.completed) ? stored.completed : [];
  const solved = typeof stored.solved === 'object' && stored.solved !== null ? stored.solved : {};
  return {
    completed: new Set(completed),
    solved: new Map(
      Object.entries(solved).map(([id, keys]) => [id, new Set(isStrings(keys) ? keys : [])]),
    ),
  };
}

export function saveSolved(stageId: string, solved: Iterable<string>): void {
  const progress = loadProgress();
  store({ ...progress, solved: new Map([...progress.solved, [stageId, new Set(solved)]]) });
}

/** Forgets the single answers, so that one can play the stage again from the beginning. */
export function saveCompleted(stageId: string): void {
  const progress = loadProgress();
  store({
    completed: new Set([...progress.completed, stageId]),
    solved: new Map([...progress.solved].filter(([id]) => id !== stageId)),
  });
}

/** Adds stages that were completed on another device. Returns how many were new. */
export function importCompleted(ids: unknown): number {
  const { completed } = loadProgress();
  const added = ALL_STAGES.filter(({ id }) => isStrings(ids) && ids.includes(id) && !completed.has(id));
  for (const { id } of added) saveCompleted(id);
  return added.length;
}

function store({ completed, solved }: Progress): void {
  const value = {
    completed: [...completed],
    solved: Object.fromEntries([...solved].map(([id, keys]) => [id, [...keys]])),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    // Without storage one can still play, but has to start over when the page is reloaded.
  }
}

function readStored(): Record<string, unknown> {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return typeof stored === 'object' && stored !== null ? { ...stored } : {};
  } catch {
    return {};
  }
}

function isStrings(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}
