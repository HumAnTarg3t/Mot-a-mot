import { element } from '../dom';
import type { Part } from './compare';

const DATE = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });
const DATE_AND_TIME = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' });

export function formatDate(iso: string, style: 'date' | 'date and time' = 'date and time'): string {
  return (style === 'date' ? DATE : DATE_AND_TIME).format(new Date(iso));
}

export function formatScore({ points, total }: { points: number; total: number }): string {
  return `${points}/${total}`;
}

/** Marks the words that differ between an answer and the solution. */
export function markDifferences(parts: readonly Part[]): (Node | string)[] {
  return parts.map(({ text, isDifferent }) => (isDifferent ? element('mark', {}, text) : text));
}
