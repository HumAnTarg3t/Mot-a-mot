import { afterEach, describe, expect, it, vi } from 'vitest';
import { setLanguage } from './language';
import { canSpeak, speak as say } from './speech';

const speak = vi.fn();

function useVoices(...voices: [lang: string, localService: boolean, name?: string][]): void {
  const list = voices.map(([lang, localService, name]) => ({ lang, localService, name }));
  vi.stubGlobal('speechSynthesis', { getVoices: () => list, cancel: vi.fn(), speak });
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      constructor(readonly text: string) {}
    },
  );
}

function getSpokenLanguage(): string {
  say('le canapé');
  return speak.mock.lastCall?.[0].lang;
}

afterEach(() => {
  vi.unstubAllGlobals();
  speak.mockClear();
  setLanguage('fr');
});

describe('speech', () => {
  it('needs a French voice', () => {
    useVoices(['nb-NO', true], ['en-GB', true], ['fro', true]);
    expect(canSpeak()).toBe(false);
  });

  it('prefers French from France over other varieties', () => {
    useVoices(['fr-CA', true], ['fr-BE', true], ['fr-FR', false]);
    expect(getSpokenLanguage()).toBe('fr-FR');
  });

  it('recognises how Android writes languages', () => {
    useVoices(['fr_CA', true], ['fr_FR', true]);
    expect(getSpokenLanguage()).toBe('fr_FR');
  });

  it('uses another French voice when there is none from France', () => {
    useVoices(['en-GB', true], ['fr-CA', true]);
    expect(getSpokenLanguage()).toBe('fr-CA');
  });

  it('uses a Norwegian voice for Norwegian', () => {
    setLanguage('nb');
    useVoices(['fr-FR', true], ['nn-NO', true], ['no', true]);
    expect(getSpokenLanguage()).toBe('no');
    useVoices(['fr-FR', true], ['no', true], ['nb_NO', false]);
    expect(getSpokenLanguage()).toBe('nb_NO');
    useVoices(['fr-FR', true]);
    expect(canSpeak()).toBe(false);
  });

  it('avoids voices that sound like a robot', () => {
    setLanguage('nb');
    useVoices(['nb-NO', true, 'Norwegian Bokmål eSpeak NG'], ['no', false, 'Norsk']);
    expect(getSpokenLanguage()).toBe('no');
    useVoices(['nb-NO', true, 'Norwegian Bokmål eSpeak NG']);
    expect(canSpeak()).toBe(true);
  });

  it('prefers a natural voice in the same language', () => {
    useVoices(['fr-FR', true, 'Hortense'], ['fr_FR', false, 'Microsoft Denise Online (Natural)'], ['fr-CA', true, 'Google']);
    expect(getSpokenLanguage()).toBe('fr_FR');
  });
});
