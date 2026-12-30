import type { climbingWords } from '../../vocabulary/climbing';
import type { Sentences } from './sentence';

export const climbingSentences = {
  // Places
  'salle-d-escalade': {
    simple: ['The climbing gym is open tonight.', "La salle d'escalade est ouverte ce soir.", "Ce soir, la salle d'escalade est ouverte."],
    inflected: ['passé composé', 'They opened a new climbing gym.', "[Ils|Elles] ont ouvert une nouvelle salle d'escalade."],
  },
  falaise: {
    simple: ['The crag is near the village.', 'La falaise est [près|à côté] du village.'],
    inflected: ['passé composé', 'We found a beautiful crag.', '[Nous avons|On a] trouvé une belle falaise.'],
  },
  bloc: {
    simple: ['I prefer bouldering.', 'Je préfère le bloc.'],
    inflected: ['imparfait', 'The bouldering was very fun.', 'Le bloc était très [amusant|drôle].'],
  },
  'mur-d-escalade': {
    simple: ['The climbing wall is high.', "Le mur d'escalade est haut."],
    inflected: ['passé composé', 'The children climbed on the climbing wall.', "Les enfants ont grimpé sur le mur d'escalade."],
  },
  paroi: {
    simple: ['The rock face is steep.', 'La paroi est [raide|escarpée|abrupte].'],
    inflected: ['imparfait', 'She was looking at the rock face.', 'Elle regardait la paroi.'],
  },
  campement: {
    simple: ['The camp is in the forest.', 'Le campement est dans la forêt.'],
    inflected: ['futur proche', 'We are going to go back to the camp.', '[Nous allons|On va] [retourner|rentrer|revenir] au campement.'],
  },

  // Bouldering
  prise: {
    simple: ['The hold is too small.', 'La prise est trop petite.'],
    inflected: ['passé composé', 'She grabbed the hold.', 'Elle a [attrapé|saisi] la prise.'],
  },
  'tapis-de-reception': {
    simple: ['The crash mat is soft.', 'Le tapis de réception est [mou|souple].'],
    inflected: ['passé composé', 'She fell onto the crash mat.', 'Elle est tombée sur le tapis de réception.'],
  },
  grimpeuse: {
    simple: ['The climber is strong.', 'La grimpeuse est forte.'],
    inflected: ['passé composé', 'The climber rested.', "La grimpeuse s'est reposée."],
  },
  magnesie: {
    simple: ['The climbing chalk is white.', 'La magnésie est blanche.'],
    inflected: ['passé composé', 'I put climbing chalk on my hands.', "J'ai mis de la magnésie sur [mes|les] mains."],
  },
  'chaussons-d-escalade': {
    simple: ['The climbing shoes are too small.', "Les chaussons d'escalade sont trop petits."],
    inflected: ['passé composé', 'She bought climbing shoes.', "Elle a acheté des chaussons d'escalade."],
  },
  brosse: {
    simple: ['The brush is on the crash mat.', 'La brosse est sur le tapis de réception.'],
    inflected: ['passé composé', 'He used a brush.', 'Il a utilisé une brosse.', "Il s'est servi d'une brosse."],
  },
  surplomb: {
    simple: ['The overhang is difficult.', 'Le surplomb est difficile.'],
    inflected: ['passé composé', 'She climbed the overhang.', 'Elle a [grimpé|escaladé|franchi|passé] le surplomb.'],
  },

  // Climbing with a rope
  voie: {
    simple: ['This climbing route is easy.', 'Cette voie est facile.'],
    inflected: ['passé composé', 'He tried a difficult climbing route.', 'Il a essayé une voie difficile.'],
  },
  corde: {
    simple: ['The rope is long.', 'La corde est longue.'],
    inflected: ['passé composé', 'We forgot the rope.', '[Nous avons|On a] oublié la corde.'],
  },
  baudrier: {
    simple: ['The harness is blue.', 'Le baudrier est bleu.'],
    inflected: ['passé composé', 'She put on her harness.', 'Elle a mis son baudrier.'],
  },
  mousqueton: {
    simple: ['The carabiner is closed.', 'Le mousqueton est fermé.'],
    inflected: ['passé composé', 'I dropped a carabiner.', "J'ai [fait tomber|laissé tomber|lâché] un mousqueton."],
  },
  degaine: {
    simple: ['The quickdraw is on the bolt.', 'La dégaine est sur le spit.'],
    inflected: [
      'passé composé',
      'She clipped the rope into the quickdraw.',
      'Elle a [clippé|mousquetonné|passé] la corde dans la dégaine.',
    ],
  },
  assureur: {
    simple: ['The belayer is holding the rope.', "L'assureur tient la corde."],
    inflected: ['imparfait', 'The belayer was watching the climber.', "L'assureur [regardait|observait] [la grimpeuse|le grimpeur]."],
  },
  descendeur: {
    simple: ['The belay device is on the harness.', 'Le descendeur est sur le baudrier.'],
    inflected: ['passé composé', 'He checked the belay device.', 'Il a [vérifié|contrôlé] le descendeur.'],
  },
  noeud: {
    simple: ['The knot is good.', 'Le nœud est bon.'],
    inflected: ['passé composé', 'I tied a knot.', "J'ai fait un nœud."],
  },
  'sac-a-magnesie': {
    simple: ['The chalk bag is empty.', 'Le sac à magnésie est vide.'],
    inflected: ['passé composé', 'She filled the chalk bag.', 'Elle a rempli le sac à magnésie.'],
  },

  // On the rock
  fissure: {
    simple: ['The crack is narrow.', 'La fissure est étroite.'],
    inflected: ['passé composé', 'He climbed the crack.', 'Il a [grimpé|escaladé] la fissure.'],
  },
  dalle: {
    simple: ['The slab is smooth.', 'La dalle est lisse.'],
    inflected: ['passé composé', 'We climbed a slab.', '[Nous avons|On a] [grimpé|escaladé] une dalle.'],
  },
  diedre: {
    simple: ['The dihedral corner is wet.', 'Le dièdre est [mouillé|humide].'],
    inflected: ['passé composé', 'She climbed the dihedral corner.', 'Elle a [grimpé|escaladé] le dièdre.'],
  },
  arete: {
    simple: ['The rock edge is sharp.', "L'arête est [tranchante|coupante]."],
    inflected: ['passé composé', 'He followed the rock edge.', "Il a suivi l'arête."],
  },
  vire: {
    simple: ['The ledge is narrow.', 'La vire est étroite.'],
    inflected: [
      'passé composé',
      'We rested on the ledge.',
      "[Nous nous sommes reposés|Nous nous sommes reposées|On s'est reposés|On s'est reposées|On s'est reposé] sur la vire.",
    ],
  },
  spit: {
    simple: ['The bolt is solid.', 'Le spit est solide.'],
    inflected: ['passé composé', 'He placed a bolt.', 'Il a [posé|placé|mis] un spit.'],
  },
  relais: {
    simple: ['The belay station is on the ledge.', 'Le relais est sur la vire.'],
    inflected: ['passé composé', 'She reached the belay station.', 'Elle a atteint le relais.', 'Elle est arrivée au relais.'],
  },
  rappel: {
    simple: ['The abseil is long.', 'Le rappel est long.'],
    inflected: ['passé composé', 'We did a long abseil.', '[Nous avons|On a] fait un long rappel.'],
  },
  sommet: {
    simple: ['The summit is in the clouds.', 'Le sommet est dans les nuages.'],
    inflected: [
      'futur simple',
      'We will reach the summit tomorrow.',
      '[Nous atteindrons|On atteindra] le sommet demain.',
      'Demain, [nous atteindrons|on atteindra] le sommet.',
    ],
  },
  aigle: {
    simple: ['The eagle is flying over the mountain.', "L'aigle [vole|plane] au-dessus de la montagne."],
    inflected: ['passé composé', 'We saw an eagle.', '[Nous avons|On a] vu un aigle.'],
  },
  nuage: {
    simple: ['The cloud is grey.', 'Le nuage est gris.'],
    inflected: ['imparfait', 'A cloud was hiding the sun.', 'Un nuage cachait le soleil.'],
  },

  // In the camp
  tente: {
    simple: ['The tent is small.', 'La tente est petite.'],
    inflected: ['passé composé', 'They slept in the tent.', '[Ils|Elles] ont dormi [dans la|sous la] tente.'],
  },
  topo: {
    simple: ['The guidebook is in the backpack.', 'Le topo est dans le sac à dos.'],
    inflected: ['passé composé', 'I lost the guidebook.', "J'ai perdu le topo."],
  },
  'crash-pad': {
    simple: ['The bouldering pad is under the rock.', 'Le crash-pad est sous le rocher.'],
    inflected: ['passé composé', 'He carried the bouldering pad.', 'Il a porté le crash-pad.'],
  },
  'sac-a-dos': {
    simple: ['The backpack is heavy.', 'Le sac à dos est lourd.'],
    inflected: ['passé composé', 'She packed the backpack.', 'Elle a [fait|préparé] le sac à dos.'],
  },
  sentier: {
    simple: ['The path is steep.', 'Le sentier est [raide|escarpé].'],
    inflected: ['passé composé', 'We followed the path.', '[Nous avons|On a] suivi le sentier.'],
  },
  coinceur: {
    simple: ['The climbing cam is in the crack.', 'Le coinceur est dans la fissure.'],
    inflected: ['passé composé', 'She placed a climbing cam in the crack.', 'Elle a [placé|posé|mis] un coinceur dans la fissure.'],
  },
  sangle: {
    simple: ['The sling is red.', 'La sangle est rouge.'],
    inflected: ['passé composé', 'He used a long sling.', 'Il a utilisé une longue sangle.', 'Il a utilisé une sangle longue.'],
  },
  gourde: {
    simple: ['The water bottle is full.', 'La gourde est pleine.'],
    inflected: ['passé composé', 'I filled my water bottle.', "J'ai rempli ma gourde."],
  },
  cairn: {
    simple: ['The cairn shows the way.', 'Le cairn [indique|montre] le chemin.'],
    inflected: ['passé composé', 'They built a cairn.', '[Ils|Elles] ont [construit|fait] un cairn.'],
  },
  chamois: {
    simple: ['The chamois is on the mountain.', 'Le chamois est [sur|dans] la montagne.'],
    inflected: ['passé composé', 'We saw a chamois.', '[Nous avons|On a] vu un chamois.'],
  },
} as const satisfies Readonly<Record<keyof typeof climbingWords, Sentences>>;
