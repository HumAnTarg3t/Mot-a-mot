import { element } from '../dom';
import { getLanguage } from '../language';

/** Keeps endings such as "-er" on one line, by joining the hyphen and the letters. */
export function joinEndings(text: string): string {
  return text.replace(/(?<!\p{L})-(?=\p{L})/gu, '-\u2060');
}

/** Turns the words in «guillemets» into elements that are read in the language one is learning. */
export function formatExplanation(text: string): (Node | string)[] {
  return joinEndings(text)
    .split(/«([^»]*)»/)
    .map((part, index) => (index % 2 === 1 ? element('em', { lang: getLanguage() }, part) : part));
}
