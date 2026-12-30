import type { cafeWords } from '../../vocabulary/cafe';
import type { Sentences } from './sentence';

export const cafeSentences = {
  // Parts of the café
  comptoir: {
    simple: ['The coffee is on the counter.', 'Le café est sur le comptoir.'],
    inflected: ['passé composé', 'He put his cup on the counter.', 'Il a [mis|posé] sa tasse sur le comptoir.'],
  },
  terrasse: {
    simple: ['The terrace is full today.', "La terrasse est [pleine|complète|bondée] aujourd'hui.", "Aujourd'hui, la terrasse est [pleine|complète|bondée]."],
    inflected: ['futur proche', 'We are going to eat on the terrace.', '[Nous allons|On va] manger [sur la|en] terrasse.'],
  },

  // At the counter
  'croque-monsieur': {
    simple: ['I am eating a toasted ham and cheese sandwich.', 'Je mange un croque-monsieur.'],
    inflected: ['passé composé', 'She ordered a toasted ham and cheese sandwich.', 'Elle a commandé un croque-monsieur.'],
  },
  expresso: {
    simple: ['He drinks an espresso every morning.', 'Il [boit|prend] un [expresso|espresso|express] [tous les matins|chaque matin].', '[Tous les matins|Chaque matin], il [boit|prend] un [expresso|espresso|express].'],
    inflected: ['conditionnel', 'I would like an espresso.', "[Je voudrais|J'aimerais] un [expresso|espresso|express]."],
  },
  gateau: {
    simple: ['The cake is delicious.', 'Le gâteau est délicieux.'],
    inflected: ['passé composé', 'We ate the whole cake.', '[Nous avons|On a] mangé [tout le gâteau|le gâteau entier|le gâteau en entier].'],
  },
  'machine-a-cafe': {
    simple: ['The coffee machine is broken.', 'La machine à café est [en panne|cassée].'],
    inflected: ['passé composé', 'She cleaned the coffee machine.', 'Elle a nettoyé la machine à café.'],
  },
  menu: {
    simple: ['The waiter is bringing the menu.', 'Le serveur apporte [le menu|la carte].'],
    inflected: ['passé composé', 'We looked at the menu.', '[Nous avons|On a] [regardé|consulté] [le menu|la carte].'],
  },
  serveuse: {
    simple: ['The waitress is bringing two coffees.', 'La serveuse apporte deux cafés.'],
    inflected: ['imparfait', 'The waitress was very tired.', 'La serveuse était très fatiguée.'],
  },
  sucre: {
    simple: ['I drink my coffee without sugar.', 'Je [bois|prends] mon café sans sucre.'],
    inflected: ['passé composé', 'He put two sugars in his tea.', 'Il a mis deux [sucres|morceaux de sucre] dans son thé.'],
  },
  tabouret: {
    simple: ['The stool is too high.', 'Le tabouret est trop haut.'],
    inflected: ['passé composé', 'She sat down on a stool.', "Elle s'est assise sur un tabouret."],
  },
  theiere: {
    simple: ['The teapot is very hot.', 'La théière est très chaude.'],
    inflected: ['passé composé', 'My aunt broke the teapot.', 'Ma tante a cassé la théière.'],
  },
  verre: {
    simple: ['There is water in the glass.', "Il y a de l'eau dans le verre."],
    inflected: ['passé composé', 'He drank a glass of milk.', 'Il a bu un verre de lait.'],
  },

  // On the terrace
  accordeon: {
    simple: ['The accordion is very heavy.', "L'accordéon est très lourd."],
    inflected: ['imparfait', 'My grandfather used to play the accordion.', "Mon grand-père jouait de l'accordéon."],
  },
  addition: {
    simple: ['I am asking for the bill.', "Je demande [l'addition|la note]."],
    inflected: ['passé composé', 'My uncle paid the bill.', "Mon oncle a [payé|réglé] [l'addition|la note]."],
  },
  'appareil-photo': {
    simple: ['His camera is on the table.', 'Son appareil photo est sur la table.'],
    inflected: ['passé composé', 'I forgot my camera.', "J'ai oublié mon appareil photo."],
  },
  'creme-glacee': {
    simple: ['The ice cream is melting in the sun.', 'La [glace|crème glacée] fond au soleil.'],
    inflected: ['passé composé', 'She chose a strawberry ice cream.', 'Elle a choisi une [glace|crème glacée] à la fraise.'],
  },
  crepe: {
    simple: ['We eat crêpes on Sundays.', '[Nous mangeons|On mange] des crêpes [le dimanche|les dimanches].', '[Le dimanche|Les dimanches], [nous mangeons|on mange] des crêpes.'],
    inflected: ['passé composé', 'He ate a chocolate crêpe.', 'Il a mangé une crêpe au chocolat.'],
  },
  journal: {
    simple: ['He is reading the newspaper.', 'Il lit le journal.'],
    inflected: ['passé composé', 'She bought a newspaper.', 'Elle a acheté un journal.'],
  },
  musicienne: {
    simple: ['The musician loves her instrument.', 'La musicienne [adore|aime] son instrument.'],
    inflected: ['passé composé', 'The musician closed her eyes.', 'La musicienne a fermé les yeux.'],
  },
  parasol: {
    simple: ['We are sitting under the parasol.', '[Nous sommes|On est] [assis|assises] sous le parasol.'],
    inflected: ['passé composé', 'The wind knocked over the parasol.', 'Le vent a [renversé|fait tomber] le parasol.'],
  },
  pigeon: {
    simple: ['The pigeon is eating bread.', 'Le pigeon mange du pain.'],
    inflected: ['passé composé', 'The pigeons flew away.', 'Les pigeons se sont envolés.'],
  },
  plateau: {
    simple: ['The waiter is carrying a tray.', 'Le serveur porte un plateau.'],
    inflected: ['passé composé', 'She dropped the tray.', 'Elle a [fait tomber|laissé tomber|lâché] le plateau.'],
  },
  serveur: {
    simple: ['The waiter is very busy.', 'Le serveur est très occupé.'],
    inflected: ['futur simple', 'The waiter will come back soon.', 'Le serveur reviendra bientôt.'],
  },
  touriste: {
    simple: ['The tourist is looking for his hotel.', 'Le touriste cherche son hôtel.'],
    inflected: ['passé composé', 'The tourist lost his passport.', 'Le touriste a perdu son passeport.'],
  },
} as const satisfies Record<keyof typeof cafeWords, Sentences>;
