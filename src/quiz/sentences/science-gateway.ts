import type { scienceGatewayWords } from '../../vocabulary/science-gateway';
import type { Sentences } from './sentence';

export const scienceGatewaySentences = {
  // Exhibition
  exposition: {
    simple: ['The exhibition is free.', "L'exposition est gratuite."],
    inflected: ['passé composé', 'We visited the exhibition.', "[Nous avons|On a] visité l'exposition."],
  },
  atome: {
    simple: ['An atom is very small.', "[Un atome|L'atome] est [très petit|tout petit]."],
    inflected: ['passé composé', 'She drew an atom.', 'Elle a dessiné un atome.'],
  },
  'big-bang': {
    simple: ['The Big Bang is a mystery.', 'Le big bang est un mystère.'],
    inflected: ['passé composé', 'The Big Bang created the universe.', "Le big bang a créé l'univers."],
  },
  ecran: {
    simple: ['The screen is black.', "L'écran est noir."],
    inflected: ['passé composé', 'She cleaned the screen.', "Elle a nettoyé l'écran."],
  },
  etoile: {
    simple: ['The star is shining in the sky.', "L'étoile brille dans le ciel."],
    inflected: ['imparfait', 'We were looking at the stars.', '[Nous regardions|On regardait] les étoiles.'],
  },
  galaxie: {
    simple: ['The galaxy is huge.', 'La galaxie est [énorme|immense|gigantesque].'],
    inflected: ['passé composé', 'They discovered a new galaxy.', '[Ils|Elles] ont découvert une nouvelle galaxie.'],
  },
  guide: {
    simple: ['The guide is talking to her group.', 'La guide parle [à|avec] son groupe.'],
    inflected: ['passé composé', 'The guide lost her badge.', 'La guide a perdu son badge.'],
  },
  maquette: {
    simple: ['The scale model is on the table.', 'La maquette est sur la table.'],
    inflected: ['passé composé', 'He built a scale model.', 'Il a [construit|fabriqué] une maquette.'],
  },
  planete: {
    simple: ['The Earth is a planet.', 'La Terre est une planète.'],
    inflected: ['conditionnel', 'I would like to visit another planet.', "[J'aimerais|Je voudrais] visiter une autre planète."],
  },
  telescope: {
    simple: ['My father has a telescope.', 'Mon père a un télescope.'],
    inflected: ['futur proche', 'She is going to buy a telescope.', 'Elle va acheter un télescope.'],
  },

  // Laboratory
  ampoule: {
    simple: ['The light bulb is hot.', "L'ampoule est chaude."],
    inflected: ['futur proche', 'He is going to change the light bulb.', "Il va changer l'ampoule."],
  },
  blouse: {
    simple: ['The lab coat is white.', 'La blouse est blanche.'],
    inflected: ['passé composé', 'She put on her lab coat.', 'Elle a [mis|enfilé] sa blouse.'],
  },
  calculatrice: {
    simple: ['I need a calculator.', "J'ai besoin d'une [calculatrice|calculette].", 'Il me faut une [calculatrice|calculette].'],
    inflected: ['passé composé', 'He forgot his calculator.', 'Il a oublié sa [calculatrice|calculette].'],
  },
  eprouvette: {
    simple: ['The test tube is empty.', "[L'éprouvette|Le tube à essai] est vide."],
    inflected: ['passé composé', 'She broke a test tube.', 'Elle a cassé [une éprouvette|un tube à essai].'],
  },
  etudiant: {
    simple: ['The student is looking for his glasses.', "L'étudiant cherche ses lunettes."],
    inflected: ['passé composé', 'The student finished his homework.', "L'étudiant a [fini|terminé] ses devoirs."],
  },
  'fil-electrique': {
    simple: ['The electric wire is red.', 'Le [fil électrique|fil] est rouge.'],
    inflected: ['passé composé', 'He cut the electric wire.', 'Il a coupé le [fil électrique|fil].'],
  },
  gants: {
    simple: ['I am wearing gloves.', 'Je porte des gants.'],
    inflected: ['passé composé', 'She lost her gloves.', 'Elle a perdu ses gants.'],
  },
  loupe: {
    simple: ['He is using a magnifying glass.', "Il [utilise une|se sert d'une] loupe."],
    inflected: ['futur simple', 'I will buy a magnifying glass.', "J'achèterai une loupe."],
  },
  microscope: {
    simple: ['The microscope is heavy.', 'Le microscope est lourd.'],
    inflected: ['conditionnel', 'We would use the microscope.', '[Nous utiliserions|On utiliserait] le microscope.'],
  },
  pile: {
    simple: ['I am looking for a battery.', 'Je cherche une pile.'],
    inflected: ['passé composé', 'We changed the batteries.', '[Nous avons|On a] changé les piles.'],
  },
  thermometre: {
    simple: ['The thermometer is broken.', 'Le thermomètre est cassé.'],
    inflected: ['passé composé', 'She dropped the thermometer.', 'Elle a [fait|laissé] tomber le thermomètre.'],
  },
  tournevis: {
    simple: ['The screwdriver is in the drawer.', 'Le tournevis est dans le tiroir.'],
    inflected: ['passé composé', 'He lent me a screwdriver.', "Il m'a prêté un tournevis."],
  },
} as const satisfies Record<keyof typeof scienceGatewayWords, Sentences>;
