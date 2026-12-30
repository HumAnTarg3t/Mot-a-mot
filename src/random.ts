export function shuffle<Item>(items: readonly Item[]): Item[] {
  return items
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}

/** One of the items. There has to be at least one. */
export function pick<Item>(items: readonly Item[]): Item {
  const item = items[Math.floor(Math.random() * items.length)];
  if (item === undefined) throw new Error('There is nothing to choose from');
  return item;
}

/** A whole number from `min` to `max`, both included. */
export function pickNumber(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}
