import { element } from './dom';
import { importCompleted, loadProgress } from './game/progress';
import { importPracticeResults, loadPracticeResults } from './practice/results';
import { importResults, loadResults } from './quiz/results';

/** Everything the app remembers about the player, as the content of a file. */
export function exportData(): string {
  return JSON.stringify(
    {
      app: 'mot-a-mot',
      results: loadResults(),
      completed: [...loadProgress().completed],
      practice: loadPracticeResults(),
    },
    null,
    2,
  );
}

/** Adds the content of an exported file to what is here. Returns a description of what was new. */
export function importData(file: string): { message: string; hasNew: boolean } {
  const { app, results, completed, practice } = (JSON.parse(file) ?? {}) as Record<string, unknown>;
  if (app !== 'mot-a-mot') throw new Error('The file is not from this app');

  const added = [
    [importResults(results), 'quiz result'],
    [importCompleted(completed), 'game level'],
    [importPracticeResults(practice), 'practice result'],
  ] as const;
  const descriptions = added
    .filter(([count]) => count > 0)
    .map(([count, name]) => `${count} ${name}${count === 1 ? '' : 's'}`);
  if (descriptions.length === 0) {
    return { message: 'Everything in the file was already here.', hasNew: false };
  }
  return { message: `Added ${descriptions.join(' and ')}.`, hasNew: true };
}

/** Results are kept in this browser only, so a file is the way to take them to another device. */
export function createTransfer(onImported: () => void): HTMLElement {
  const message = element('p', { role: 'status', class: 'transfer__message' });

  const save = element('button', { type: 'button', class: 'link' }, 'Save to a file');
  save.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([exportData()], { type: 'application/json' }));
    const date = new Date().toISOString().slice(0, 10);
    element('a', { href: url, download: `mot-a-mot-${date}.json` }).click();
    // The browser needs a moment to start the download.
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  });

  const picker = element('input', { type: 'file', accept: '.json,application/json' });
  picker.hidden = true;
  picker.addEventListener('change', () => {
    const [file] = picker.files ?? [];
    if (!file) return;
    file
      .text()
      .then(importData)
      .then(
        (result) => {
          message.textContent = result.message;
          if (result.hasNew) onImported();
        },
        () => {
          message.textContent = 'Could not read any results from that file.';
        },
      );
    picker.value = '';
  });
  const load = element('button', { type: 'button', class: 'link' }, 'Add from a file');
  load.addEventListener('click', () => picker.click());

  return element('div', { class: 'transfer' }, save, load, picker, message);
}
