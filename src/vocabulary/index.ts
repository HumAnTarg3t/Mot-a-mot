import { getLanguage, type Language } from '../language';
import { cafeWords } from './cafe';
import { cernWords } from './cern';
import { climbingWords } from './climbing';
import { houseWords } from './house';
import { neighbourhoodWords } from './neighbourhood';
import { norwegianWords } from './norwegian';
import { schoolWords } from './school';
import { scienceGatewayWords } from './science-gateway';
import { supermarketWords } from './supermarket';
import { fromFrench, fromNorwegian, type Word } from './word';

export type { Gender, Word } from './word';

/** Every word in the app. The key is used as `data-word="…"` in the drawings. */
export const frenchWords = {
  ...neighbourhoodWords,
  ...houseWords,
  ...supermarketWords,
  ...cernWords,
  ...cafeWords,
  ...schoolWords,
  ...scienceGatewayWords,
  ...climbingWords,
} as const;

export type WordId = keyof typeof frenchWords;

export const WORD_IDS = Object.keys(frenchWords) as WordId[];

const vocabularies: Readonly<Record<Language, ReadonlyMap<WordId, Word>>> = {
  fr: new Map(WORD_IDS.map((id) => [id, fromFrench(frenchWords[id])])),
  nb: new Map(WORD_IDS.map((id) => [id, fromNorwegian(norwegianWords[id], frenchWords[id].en)])),
};

export function isWordId(id: string | undefined): id is WordId {
  return id !== undefined && Object.hasOwn(frenchWords, id);
}

/** The word in the language one is learning. */
export function getWord(id: WordId): Word {
  const word = getVocabulary().get(id);
  if (!word) throw new Error(`Unknown word: "${id}"`);
  return word;
}

export function getVocabulary(language: Language = getLanguage()): ReadonlyMap<WordId, Word> {
  return vocabularies[language];
}
