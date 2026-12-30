import { getLanguage } from '../../language';
import type { WordId } from '../../vocabulary';
import { cafeSentences } from './cafe';
import { cernSentences } from './cern';
import { climbingSentences } from './climbing';
import { houseSentences } from './house';
import { neighbourhoodSentences } from './neighbourhood';
import { norwegianSentences } from './norwegian';
import { schoolSentences } from './school';
import { scienceGatewaySentences } from './science-gateway';
import type { Sentences } from './sentence';
import { supermarketSentences } from './supermarket';

export { expandAlternatives, type Tense } from './sentence';

const sentences: Readonly<Record<WordId, Sentences>> = {
  ...neighbourhoodSentences,
  ...houseSentences,
  ...supermarketSentences,
  ...cernSentences,
  ...cafeSentences,
  ...schoolSentences,
  ...scienceGatewaySentences,
  ...climbingSentences,
};

/** The sentences in English and in the language one is learning. */
export function getSentences(id: WordId): Sentences {
  const { simple, inflected } = sentences[id];
  if (getLanguage() === 'fr') return { simple, inflected };

  const [tense, ...translations] = norwegianSentences[id].inflected;
  const [first, ...others] = translations;
  return {
    simple: [simple[0], ...norwegianSentences[id].simple],
    inflected: [tense, inflected[1], first, ...others],
  };
}
