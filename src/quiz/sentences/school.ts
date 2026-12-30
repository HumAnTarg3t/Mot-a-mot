import type { schoolWords } from '../../vocabulary/school';
import type { Sentences } from './sentence';

export const schoolSentences = {
  // Parts of the school
  'cour-de-recreation': {
    simple: ['The children are playing in the school playground.', "Les enfants jouent dans la [cour de récréation|cour de récré|cour de l'école|cour]."],
    inflected: ['passé composé', 'We ran in the school playground.', "[Nous avons|On a] couru dans la [cour de récréation|cour de récré|cour de l'école|cour]."],
  },
  'salle-de-classe': {
    simple: ['The classroom is big.', 'La [salle de classe|classe] est grande.'],
    inflected: ['passé composé', 'They tidied the classroom.', '[Ils|Elles] ont rangé la [salle de classe|classe].'],
  },

  // Classroom
  bureau: {
    simple: ['My desk is near the window.', 'Mon [bureau|pupitre] est près de la fenêtre.'],
    inflected: ['imparfait', 'The desk was too small.', 'Le [bureau|pupitre] était trop petit.'],
  },
  cahier: {
    simple: ['I am writing in my exercise book.', "J'écris dans mon cahier."],
    inflected: ['passé composé', 'He forgot his exercise book.', 'Il a oublié son cahier.'],
  },
  cartable: {
    simple: ['My school bag is heavy.', 'Mon cartable est lourd.'],
    inflected: ['futur proche', 'I am going to buy a school bag.', 'Je vais acheter un cartable.'],
  },
  'carte-de-france': {
    simple: ['There is a map of France on the wall.', 'Il y a une carte de France [au|sur le] mur.'],
    inflected: ['passé composé', 'We looked at the map of France.', '[Nous avons|On a] regardé la carte de France.'],
  },
  ciseaux: {
    simple: ['The scissors are red.', 'Les ciseaux sont rouges.'],
    inflected: ['passé composé', 'He cut the paper with the scissors.', 'Il a [coupé|découpé] le papier avec les ciseaux.'],
  },
  colle: {
    simple: ['I need glue.', "J'ai besoin de colle.", 'Il me faut de la colle.'],
    inflected: ['passé composé', 'She used too much glue.', 'Elle a utilisé trop de colle.'],
  },
  craie: {
    simple: ['The chalk is white.', 'La craie est blanche.'],
    inflected: ['imparfait', 'We used to write with chalk.', '[Nous écrivions|On écrivait] [à la craie|avec une craie|avec de la craie|avec des craies].'],
  },
  crayon: {
    simple: ['I am looking for my pencil.', 'Je cherche mon [crayon|crayon à papier].'],
    inflected: ['passé composé', 'He lent me a pencil.', "Il m'a prêté un [crayon|crayon à papier]."],
  },
  eleve: {
    simple: ['The pupil is raising his hand.', "[L'élève|L'écolier] lève la main."],
    inflected: ['passé composé', 'The pupil answered the question.', "[L'élève|L'écolier|L'écolière] a répondu à la question."],
  },
  gomme: {
    simple: ['The eraser is small.', 'La gomme est petite.'],
    inflected: ['passé composé', 'I lost my eraser.', "J'ai perdu ma gomme."],
  },
  maitresse: {
    simple: ['The teacher is looking for her glasses.', "[La maîtresse|L'institutrice|L'enseignante|La professeure] cherche ses lunettes."],
    inflected: ['passé composé', 'The teacher told her pupils a story.', "[La maîtresse|L'institutrice|L'enseignante|La professeure] a raconté une histoire à ses élèves."],
  },
  regle: {
    simple: ['My ruler is made of plastic.', 'Ma règle est en plastique.'],
    inflected: ['passé composé', 'I drew a line with my ruler.', "J'ai [tracé|tiré|dessiné|fait] [un trait|une ligne] avec ma règle."],
  },
  stylo: {
    simple: ['He is writing with a blue pen.', 'Il écrit [avec un|au] stylo bleu.'],
    inflected: ['conditionnel', 'I would like a red pen.', "[Je voudrais|J'aimerais|Je voudrais avoir|J'aimerais avoir] un stylo rouge."],
  },
  'tableau-noir': {
    simple: ['She is writing on the blackboard.', 'Elle écrit [au|sur le] [tableau noir|tableau].'],
    inflected: ['passé composé', 'I cleaned the blackboard.', "J'ai [nettoyé|effacé|essuyé] le [tableau noir|tableau]."],
  },

  // School playground
  'bac-a-sable': {
    simple: ['The children are in the sandpit.', 'Les enfants sont dans le bac à sable.'],
    inflected: ['passé composé', 'She left her bucket in the sandpit.', 'Elle a laissé son seau dans le bac à sable.'],
  },
  ballon: {
    simple: ['The ball is round.', 'Le ballon est rond.'],
    inflected: ['passé composé', 'He threw me the ball.', "Il m'a [lancé|envoyé|jeté] le ballon."],
  },
  billes: {
    simple: ['They are playing marbles.', '[Ils|Elles] jouent aux billes.'],
    inflected: ['passé composé', 'He won three marbles.', 'Il a gagné trois billes.'],
  },
  cloche: {
    simple: ["The bell rings at nine o'clock.", 'La cloche sonne à [neuf|9] heures.'],
    inflected: ['passé composé', 'The bell did not ring.', "La cloche n'a pas sonné."],
  },
  'corde-a-sauter': {
    simple: ['Her skipping rope is blue.', 'Sa corde à sauter est bleue.'],
    inflected: ['passé composé', 'We played with the skipping rope.', '[Nous avons|On a] joué [avec|à] la corde à sauter.'],
  },
  gouter: {
    simple: ['The children are eating their afternoon snack.', 'Les enfants [mangent|prennent] leur goûter.'],
    inflected: ['passé composé', 'My grandmother made the afternoon snack.', 'Ma grand-mère a [préparé|fait] le goûter.'],
  },
  marelle: {
    simple: ['The girls are playing hopscotch.', 'Les filles jouent à la marelle.'],
    inflected: ['imparfait', 'I used to play hopscotch with my sister.', 'Je jouais à la marelle avec ma sœur.'],
  },
  'panier-de-basket': {
    simple: ['The basketball hoop is too high.', 'Le [panier de basket|panier] est trop haut.'],
    inflected: ['futur simple', 'The school will buy a basketball hoop.', "L'école achètera un panier de basket."],
  },
  pelle: {
    simple: ['She is digging with a spade.', 'Elle creuse avec une pelle.'],
    inflected: ['passé composé', 'He lost his spade in the sand.', 'Il a perdu sa pelle dans le sable.'],
  },
  seau: {
    simple: ['The bucket is full of sand.', 'Le seau est [plein|rempli] de sable.'],
    inflected: ['passé composé', 'I filled the bucket with water.', "J'ai rempli le seau [d'eau|avec de l'eau]."],
  },
  trottinette: {
    simple: ['I go to school by scooter.', "Je vais à l'école [en|à] trottinette."],
    inflected: ['passé composé', 'She fell off her scooter.', 'Elle est tombée de [sa trottinette|trottinette].'],
  },
} as const satisfies Record<keyof typeof schoolWords, Sentences>;
