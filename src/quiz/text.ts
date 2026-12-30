/** Evens out differences that come from the keyboard, not from the learner. */
export function normalise(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replaceAll('œ', 'oe')
    .replace(/[’‘`´]/g, "'")
    .replace(/\s*'\s*/g, "' ")
    .replace(/[.,;:!?…"«»]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Also ignores accents and hyphens. "kjøkken" becomes "kjokken". */
export function simplify(text: string): string {
  return normalise(text)
    .replaceAll('ø', 'o')
    .replaceAll('æ', 'ae')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('-', ' ');
}

/** How many items have to be added, removed or replaced to get from `a` to `b`. */
export function countDifferences(a: readonly string[], b: readonly string[]): number {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (const [i, item] of a.entries()) {
    const next = [i + 1];
    for (const [j, other] of b.entries()) {
      const replaced = (row[j] ?? 0) + (item === other ? 0 : 1);
      const removed = (row[j + 1] ?? 0) + 1;
      const added = (next[j] ?? 0) + 1;
      next.push(Math.min(replaced, removed, added));
    }
    row = next;
  }
  return row[b.length] ?? 0;
}
