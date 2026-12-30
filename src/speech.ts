import { getLanguage, type Language } from './language';

/** The voices that can read a language, the best first. Android writes "fr_FR" for "fr-FR". */
const VOICES: Readonly<Record<Language, readonly RegExp[]>> = {
  // French as spoken in France.
  fr: [/^fr-fr$/, /^fr\b/],
  // "no" is an older name for the same as "nb". A voice for Nynorsk is better than none.
  nb: [/^nb\b/, /^no\b/, /^nn\b/],
};

/** How the voices that sound like people are named in Edge, Chrome, Safari and on Android. */
const NATURAL = /natural|neural|premium|enhanced|siri|google/i;
/** These sound like a robot, and get both the sounds and the stress wrong. */
const ROBOTIC = /espeak|eloquence|compact|mbrola|festival|flite/i;

/** Lower is better. Undefined when the voice cannot read the language at all. */
function rank({ lang, localService, name = '', voiceURI = '' }: SpeechSynthesisVoice): number | undefined {
  const code = lang.toLowerCase().replace('_', '-');
  const index = VOICES[getLanguage()].findIndex((pattern) => pattern.test(code));
  if (index === -1) return undefined;

  const description = `${name} ${voiceURI}`;
  const isRobotic = ROBOTIC.test(description);
  const isNatural = NATURAL.test(description);
  return (isRobotic ? 100 : 0) + index * 10 + (isNatural ? 0 : 2) + (localService ? 0 : 1);
}

function findVoice(): SpeechSynthesisVoice | undefined {
  if (!('speechSynthesis' in window)) return undefined;

  return speechSynthesis
    .getVoices()
    .filter((voice) => rank(voice) !== undefined)
    .sort((a, b) => (rank(a) ?? 0) - (rank(b) ?? 0))[0];
}

/** Browsers only start loading their voices once someone asks for them. */
export function loadVoices(): void {
  findVoice();
}

/** Voices can arrive long after the page has been drawn. */
export function onVoicesChanged(handler: () => void, signal: AbortSignal): void {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.addEventListener?.('voiceschanged', handler, { signal });
}

/** Whether the device has a voice for the language one is learning. */
export function canSpeak(): boolean {
  return findVoice() !== undefined;
}

export function speak(text: string): void {
  const voice = findVoice();
  if (!voice) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = 0.85; // Slightly slower than normal, for learners.

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
