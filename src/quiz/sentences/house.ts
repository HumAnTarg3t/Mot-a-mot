import type { houseWords } from '../../vocabulary/house';
import type { Sentences } from './sentence';

export const houseSentences = {
  // Rooms
  cuisine: {
    simple: ['She is in the kitchen.', 'Elle est dans la cuisine.'],
    inflected: ['passé composé', 'We painted the kitchen.', '[Nous avons|On a] peint la cuisine.'],
  },
  salon: {
    simple: ['The living room is bright.', 'Le salon est [lumineux|clair].'],
    inflected: ['imparfait', 'They were dancing in the living room.', '[Ils|Elles] dansaient dans le salon.'],
  },
  chambre: {
    simple: ['My bedroom is small.', 'Ma chambre est petite.'],
    inflected: ['futur simple', 'I will tidy my bedroom tomorrow.', 'Je rangerai ma chambre demain.', 'Demain, je rangerai ma chambre.'],
  },
  'salle-de-bains': {
    simple: ['The bathroom is clean.', 'La salle de [bains|bain] est propre.'],
    inflected: ['passé composé', 'He cleaned the bathroom.', 'Il a nettoyé la salle de [bains|bain].'],
  },
  cave: {
    simple: ['The cellar is dark.', 'La cave est sombre.'],
    inflected: ['passé composé', 'He went down to the cellar.', 'Il est descendu [à|dans] la cave.'],
  },

  // Kitchen
  bouteille: {
    simple: ['The bottle is empty.', 'La bouteille est vide.'],
    inflected: ['passé composé', 'She opened the bottle.', 'Elle a ouvert la bouteille.'],
  },
  casserole: {
    simple: ['The saucepan is hot.', 'La casserole est chaude.'],
    inflected: ['passé composé', 'I washed the saucepan.', "J'ai lavé la casserole."],
  },
  chaise: {
    simple: ['The cat is under the chair.', 'Le chat est sous la chaise.'],
    inflected: ['passé composé', 'The chair broke.', "La chaise s'est [cassée|brisée]."],
  },
  cuisiniere: {
    simple: ['The stove is hot.', 'La cuisinière est chaude.'],
    inflected: ['passé composé', 'He switched off the stove.', 'Il a éteint la cuisinière.'],
  },
  evier: {
    simple: ['The cup is in the kitchen sink.', "La tasse est dans l'évier."],
    inflected: ['passé composé', 'She put the glasses in the kitchen sink.', "Elle a [mis|posé] les verres dans l'évier."],
  },
  fenetre: {
    simple: ['The window is open.', 'La fenêtre est ouverte.'],
    inflected: ['passé composé', 'I closed the window.', "J'ai fermé la fenêtre."],
  },
  horloge: {
    simple: ['The wall clock is round.', "L'horloge est ronde."],
    inflected: ['passé composé', 'The wall clock stopped.', "L'horloge s'est arrêtée."],
  },
  refrigerateur: {
    simple: ['The milk is in the fridge.', 'Le lait est [dans le réfrigérateur|dans le frigo|au réfrigérateur|au frigo].'],
    inflected: ['passé composé', 'She forgot to close the fridge.', 'Elle a oublié de fermer le [réfrigérateur|frigo].'],
  },
  table: {
    simple: ['The book is on the table.', 'Le livre est sur la table.'],
    inflected: ['passé composé', 'He set the table.', 'Il a [mis|dressé] la table.'],
  },
  tasse: {
    simple: ['The cup is full.', 'La tasse est pleine.'],
    inflected: ['passé composé', 'She drank a cup of tea.', 'Elle a bu une tasse de thé.'],
  },

  // Living room
  bibliotheque: {
    simple: ['The bookcase is full of books.', 'La bibliothèque est [pleine|remplie] de livres.'],
    inflected: ['futur proche', 'I am going to buy a bookcase.', 'Je vais acheter une bibliothèque.'],
  },
  canape: {
    simple: ['The cat is on the sofa.', 'Le chat est sur le canapé.'],
    inflected: ['passé composé', 'I slept on the sofa.', "J'ai dormi sur le canapé."],
  },
  chat: {
    simple: ['The cat is black.', 'Le chat est noir.'],
    inflected: ['passé composé', 'The cat drank the milk.', 'Le chat a bu le lait.'],
  },
  lampe: {
    simple: ['The lamp is on the table.', 'La lampe est sur la table.'],
    inflected: ['passé composé', 'She switched on the lamp.', 'Elle a allumé la lampe.'],
  },
  plante: {
    simple: ['The plant is green.', 'La plante est verte.'],
    inflected: ['passé composé', 'I watered the plant.', "J'ai arrosé la plante."],
  },
  tableau: {
    simple: ['I like this painting.', "J'aime [ce|bien ce] tableau.", 'Ce tableau me plaît.'],
    inflected: ['passé composé', 'He sold the painting.', 'Il a vendu le tableau.'],
  },
  tapis: {
    simple: ['The rug is soft.', 'Le tapis est [doux|moelleux].'],
    inflected: ['passé composé', 'The dog slept on the rug.', 'Le chien a dormi sur le tapis.'],
  },
  television: {
    simple: ['I am watching TV.', 'Je regarde la [télévision|télé].'],
    inflected: ['imparfait', 'We were watching TV.', '[Nous regardions|On regardait] la [télévision|télé].'],
  },

  // Bedroom
  armoire: {
    simple: ['The dress is in the wardrobe.', "La robe est dans l'armoire."],
    inflected: ['imparfait', 'The cat was hiding in the wardrobe.', "Le chat se cachait dans l'armoire."],
  },
  couette: {
    simple: ['The duvet is warm.', 'La couette est chaude.'],
    inflected: ['passé composé', 'I bought a new duvet.', "J'ai acheté une [nouvelle couette|couette neuve]."],
  },
  etagere: {
    simple: ['The vase is on the shelf.', "Le vase est sur l'étagère."],
    inflected: ['passé composé', 'He put the books on the shelf.', "Il a [mis|posé|rangé] les livres sur l'étagère."],
  },
  lit: {
    simple: ['The bed is comfortable.', 'Le lit est confortable.'],
    inflected: ['passé composé', 'She made the bed.', 'Elle a fait le lit.'],
  },
  livres: {
    simple: ['The books are old.', 'Les livres sont [vieux|anciens].'],
    inflected: ['passé composé', 'He read two books.', 'Il a lu deux livres.'],
  },
  oreiller: {
    simple: ['The pillow is white.', "L'oreiller est blanc."],
    inflected: ['futur simple', 'I will need a pillow.', "J'aurai besoin d'un oreiller."],
  },
  reveil: {
    simple: ['The alarm clock is on the bedside table.', 'Le réveil est sur la table de [chevet|nuit].'],
    inflected: ['passé composé', "The alarm clock rang at seven o'clock.", 'Le réveil a sonné à [sept|7] heures.'],
  },
  rideaux: {
    simple: ['The curtains are green.', 'Les rideaux sont verts.'],
    inflected: ['passé composé', 'She opened the curtains.', 'Elle a ouvert les rideaux.'],
  },
  'table-de-chevet': {
    simple: ['There is a lamp on the bedside table.', 'Il y a une lampe sur la table de [chevet|nuit].'],
    inflected: ['imparfait', 'My glasses were on the bedside table.', 'Mes lunettes étaient sur la table de [chevet|nuit].'],
  },
  vase: {
    simple: ['The vase is empty.', 'Le vase est vide.'],
    inflected: ['passé composé', 'The cat broke the vase.', 'Le chat a [cassé|brisé] le vase.'],
  },

  // Bathroom
  baignoire: {
    simple: ['The bathtub is blue.', 'La baignoire est bleue.'],
    inflected: ['passé composé', 'He filled the bathtub.', 'Il a rempli la baignoire.'],
  },
  'brosse-a-dents': {
    simple: ['Where is my toothbrush?', 'Où [est|se trouve] ma brosse à dents ?'],
    inflected: ['passé composé', 'I forgot my toothbrush.', "J'ai oublié ma brosse à dents."],
  },
  lavabo: {
    simple: ['The bathroom sink is clean.', 'Le lavabo est propre.'],
    inflected: ['imparfait', 'The bathroom sink was blocked.', 'Le lavabo était bouché.'],
  },
  miroir: {
    simple: ['The mirror is above the bathroom sink.', 'Le miroir est au-dessus du lavabo.'],
    inflected: ['passé composé', 'She looked at herself in the mirror.', "Elle s'est regardée dans le miroir."],
  },
  'papier-toilette': {
    simple: ['There is no more toilet paper.', "Il n'y a plus de [papier toilette|papier-toilette]."],
    inflected: ['passé composé', 'She bought toilet paper.', 'Elle a acheté du [papier toilette|papier-toilette].'],
  },
  robinet: {
    simple: ['The tap is leaking.', 'Le robinet [fuit|goutte].'],
    inflected: ['passé composé', 'He turned off the tap.', 'Il a fermé le robinet.'],
  },
  savon: {
    simple: ['The soap smells good.', 'Le savon sent bon.'],
    inflected: ['passé composé', 'I washed my hands with soap.', 'Je me suis lavé les mains [avec du|au] savon.'],
  },
  serviette: {
    simple: ['The towel is dry.', 'La serviette est sèche.'],
    inflected: ['futur simple', 'The towels will be dry tomorrow.', 'Les serviettes seront sèches demain.', 'Demain, les serviettes seront sèches.'],
  },
  toilettes: {
    simple: ['Where are the toilets?', 'Où [sont|se trouvent] les toilettes ?'],
    inflected: ['passé composé', 'She cleaned the toilet.', 'Elle a [nettoyé|lavé] les toilettes.'],
  },

  // Cellar
  'boule-a-facettes': {
    simple: ['The disco ball is turning.', 'La boule à facettes tourne.'],
    inflected: ['imparfait', 'The disco ball was shining.', 'La boule à facettes brillait.'],
  },
  bouton: {
    simple: ['The button is red.', 'Le bouton est rouge.'],
    inflected: ['passé composé', 'The robot pressed the button.', 'Le robot a appuyé sur le bouton.'],
  },
  'canon-laser': {
    simple: ['The laser cannon is dangerous.', 'Le canon laser est dangereux.'],
    inflected: ['passé composé', 'They built a laser cannon.', '[Ils|Elles] ont [construit|fabriqué] un canon laser.'],
  },
  cible: {
    simple: ['The target is far away.', 'La cible est [loin|très loin].'],
    inflected: ['passé composé', 'She hit the target.', 'Elle a [touché|atteint] la cible.'],
  },
  escalier: {
    simple: ['The stairs are steep.', "[L'escalier est raide|Les escaliers sont raides]."],
    inflected: ['passé composé', 'He fell down the stairs.', "Il est tombé dans [l'escalier|les escaliers]."],
  },
  etabli: {
    simple: ['The tools are on the workbench.', "Les outils sont sur l'établi."],
    inflected: ['imparfait', 'He was working at his workbench.', 'Il travaillait [à|sur] son établi.'],
  },
  hologramme: {
    simple: ['The hologram is blue.', "L'hologramme est bleu."],
    inflected: ['passé composé', 'The hologram disappeared.', "L'hologramme a disparu."],
  },
  'imprimante-laser': {
    simple: ['The laser printer is broken.', "L'imprimante laser est [cassée|en panne]."],
    inflected: ['passé composé', 'She repaired the laser printer.', "Elle a réparé l'imprimante laser."],
  },
  'lunettes-de-protection': {
    simple: ['He is wearing safety goggles.', 'Il porte des lunettes de protection.'],
    inflected: ['passé composé', 'I put on my safety goggles.', "J'ai mis mes lunettes de protection."],
  },
  'pointeur-laser': {
    simple: ['The cat loves the laser pointer.', 'Le chat [adore|aime] le pointeur laser.'],
    inflected: ['passé composé', 'She lost her laser pointer.', 'Elle a perdu son pointeur laser.'],
  },
  prisme: {
    simple: ['The prism is made of glass.', 'Le prisme est [en|fait en] verre.'],
    inflected: ['passé composé', 'I found a prism in the cellar.', "J'ai trouvé un prisme [dans|à] la cave."],
  },
  'rayon-laser': {
    simple: ['The laser beam is green.', 'Le rayon laser est vert.'],
    inflected: ['conditionnel', 'A laser beam would be faster.', 'Un rayon laser serait plus rapide.'],
  },
  robot: {
    simple: ['The robot is dancing.', 'Le robot danse.'],
    inflected: ['futur simple', 'One day, the robot will speak French.', 'Un jour, le robot parlera [français|le français].', 'Le robot parlera [français|le français] un jour.'],
  },
  'sabre-laser': {
    simple: ['I want a lightsaber.', 'Je veux un sabre laser.'],
    inflected: ['conditionnel', 'I would like a lightsaber.', "[Je voudrais|J'aimerais|J'aimerais avoir] un sabre laser."],
  },
} as const satisfies Record<keyof typeof houseWords, Sentences>;
