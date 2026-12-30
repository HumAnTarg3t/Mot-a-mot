import type { neighbourhoodWords } from '../../vocabulary/neighbourhood';
import type { Sentences } from './sentence';

export const neighbourhoodSentences = {
  // Places
  quartier: {
    simple: ['I like this neighbourhood.', "J'aime [ce|bien ce] quartier."],
    inflected: ['imparfait', 'The neighbourhood was quiet.', 'Le quartier était [calme|tranquille].'],
  },
  maison: {
    simple: ['The house is big.', 'La maison est grande.'],
    inflected: ['passé composé', 'They sold the house.', '[Ils|Elles] ont vendu la maison.'],
  },
  supermarche: {
    simple: ['The supermarket is open.', 'Le supermarché est ouvert.'],
    inflected: ['passé composé', 'She went to the supermarket.', 'Elle est allée au supermarché.'],
  },

  // Buildings
  cafe: {
    simple: ['The café is next to the school.', "Le café est à côté de l'école."],
    inflected: ['passé composé', 'He waited in front of the café.', 'Il a attendu devant le café.'],
  },
  ecole: {
    simple: ['The school is closed today.', "L'école est fermée aujourd'hui.", "Aujourd'hui, l'école est fermée."],
    inflected: ['passé composé', 'The children went to school.', "Les enfants sont allés à l'école."],
  },
  eglise: {
    simple: ['The church is very old.', "L'église est très [vieille|ancienne]."],
    inflected: ['futur simple', 'They will visit the church.', "[Ils|Elles] visiteront l'église."],
  },
  immeuble: {
    simple: ['The apartment building is tall.', "L'immeuble est [haut|grand]."],
    inflected: ['imparfait', 'She used to live in this apartment building.', 'Elle [habitait dans|vivait dans|habitait] cet immeuble.'],
  },
  mairie: {
    simple: ['The town hall is on the left.', 'La mairie est [à|sur la] gauche.'],
    inflected: ['passé composé', 'They got married at the town hall.', '[Ils se sont mariés|Elles se sont mariées] à la mairie.'],
  },
  'maison-bleue': {
    simple: ['The blue house is small.', 'La maison bleue est petite.'],
    inflected: ['conditionnel', 'I would buy the blue house.', "J'achèterais la maison bleue."],
  },
  'maison-jaune': {
    simple: ['I prefer the yellow house.', 'Je préfère la maison jaune.'],
    inflected: ['passé composé', 'They built the yellow house.', '[Ils|Elles] ont construit la maison jaune.'],
  },
  'maison-rouge': {
    simple: ['The red house is near the river.', 'La maison rouge est près de la rivière.'],
    inflected: ['imparfait', 'The red house used to be white.', 'La maison rouge était blanche.', 'Avant, la maison rouge était blanche.'],
  },
  pharmacie: {
    simple: ['I am looking for the pharmacy.', 'Je cherche la pharmacie.'],
    inflected: ['passé composé', 'He found the pharmacy.', 'Il a trouvé la pharmacie.'],
  },

  // Roads
  parking: {
    simple: ['The car park is full.', 'Le parking est [plein|complet].'],
    inflected: ['futur simple', 'The car park will be empty.', 'Le parking sera vide.'],
  },
  'passage-pieton': {
    simple: ['I am waiting at the pedestrian crossing.', "J'attends [au|devant le] passage piéton."],
    inflected: ['passé composé', 'She used the pedestrian crossing.', 'Elle a [utilisé|pris|emprunté] le passage piéton.'],
  },
  pont: {
    simple: ['The boat is under the bridge.', 'Le bateau est sous le pont.'],
    inflected: ['passé composé', 'We crossed the bridge.', '[Nous avons|On a] traversé le pont.'],
  },
  'rond-point': {
    simple: ['The roundabout is big.', 'Le rond-point est [grand|gros].'],
    inflected: ['futur proche', 'He is going to turn at the roundabout.', 'Il va tourner au rond-point.'],
  },
  rue: {
    simple: ['The street is long.', 'La rue est longue.'],
    inflected: ['passé composé', 'The children crossed the street.', 'Les enfants ont traversé la rue.'],
  },
  trottoir: {
    simple: ['She is walking on the pavement.', 'Elle marche sur le trottoir.'],
    inflected: ['imparfait', 'The pavement was wet.', 'Le trottoir était mouillé.'],
  },

  // Vehicles and street furniture
  'arret-de-bus': {
    simple: ['Where is the bus stop?', "Où [est|se trouve] l'arrêt de bus ?"],
    inflected: ['imparfait', 'We were waiting at the bus stop.', "[Nous attendions|On attendait] à l'arrêt de bus."],
  },
  banc: {
    simple: ['He is sitting on the bench.', 'Il est assis sur le banc.'],
    inflected: ['passé composé', 'She sat down on the bench.', "Elle s'est assise sur le banc."],
  },
  bateau: {
    simple: ['The boat is on the river.', 'Le bateau est sur la rivière.'],
    inflected: ['passé composé', 'The boat left this morning.', 'Le bateau est parti ce matin.', 'Ce matin, le bateau est parti.'],
  },
  'boite-aux-lettres': {
    simple: ['The letterbox is yellow.', 'La boîte aux lettres est jaune.'],
    inflected: ['passé composé', 'I opened the letterbox.', "J'ai ouvert la boîte aux lettres."],
  },
  bus: {
    simple: ['The bus is late.', 'Le bus est en retard.'],
    inflected: ['passé composé', 'He missed the bus.', 'Il a [raté|manqué|loupé] le bus.'],
  },
  'feu-tricolore': {
    simple: ['The traffic light is red.', 'Le [feu tricolore|feu] est rouge.'],
    inflected: ['passé composé', 'The traffic light turned green.', 'Le [feu tricolore|feu] est passé au vert.'],
  },
  fontaine: {
    simple: ['The fountain is beautiful.', 'La fontaine est [belle|très belle|magnifique].'],
    inflected: ['futur proche', 'They are going to repair the fountain.', '[Ils|Elles] vont réparer la fontaine.'],
  },
  lampadaire: {
    simple: ['The street lamp is broken.', 'Le lampadaire est [cassé|en panne].'],
    inflected: ['imparfait', 'The street lamp was lighting the street.', 'Le lampadaire [éclairait|illuminait] la rue.'],
  },
  poubelle: {
    simple: ['The bin is full.', 'La poubelle est pleine.'],
    inflected: ['passé composé', 'I emptied the bin.', "J'ai vidé la poubelle."],
  },
  velo: {
    simple: ['My bicycle is red.', 'Mon vélo est rouge.'],
    inflected: ['passé composé', 'She learned to ride a bicycle.', 'Elle a appris à faire du vélo.'],
  },
  voiture: {
    simple: ['The car is blue.', 'La voiture est bleue.'],
    inflected: ['passé composé', 'The car stopped.', "La voiture s'est arrêtée."],
  },

  // Nature and park
  arbre: {
    simple: ['The bird is in the tree.', "L'oiseau est dans l'arbre."],
    inflected: ['passé composé', 'The cat climbed the tree.', "Le chat [est monté dans|a grimpé dans|a grimpé à|est monté à] l'arbre."],
  },
  balancoire: {
    simple: ['The girl is on the swing.', 'La [fille|petite fille] est sur la balançoire.'],
    inflected: ['imparfait', 'The child was playing on the swing.', "L'enfant jouait [sur|à] la balançoire."],
  },
  canard: {
    simple: ['The duck is swimming.', 'Le canard nage.'],
    inflected: ['passé composé', 'The ducks ate the bread.', 'Les canards ont mangé le pain.'],
  },
  chien: {
    simple: ['The dog is hungry.', 'Le chien a faim.'],
    inflected: ['passé composé', 'The dog ran in the park.', 'Le chien a couru [dans le|au] parc.'],
  },
  etang: {
    simple: ['The ducks are on the pond.', "Les canards sont sur l'étang."],
    inflected: ['imparfait', 'The pond was frozen.', "L'étang était gelé."],
  },
  fleurs: {
    simple: ['The flowers are red.', 'Les fleurs sont rouges.'],
    inflected: ['passé composé', 'He bought flowers for his mother.', 'Il a acheté des fleurs [pour|à] sa mère.'],
  },
  parc: {
    simple: ['The children are playing in the park.', 'Les enfants jouent [dans le|au] parc.'],
    inflected: ['conditionnel', 'I would like to go to the park.', "[Je voudrais|J'aimerais] aller au parc."],
  },
  petanque: {
    simple: ['They are playing pétanque.', '[Ils|Elles] jouent à la pétanque.'],
    inflected: ['imparfait', 'My grandfather used to play pétanque.', 'Mon grand-père jouait à la pétanque.'],
  },
  riviere: {
    simple: ['The river is cold.', 'La rivière est froide.'],
    inflected: ['passé composé', 'He swam in the river.', "Il [a nagé|s'est baigné] dans la rivière."],
  },
  toboggan: {
    simple: ['The boy is on the slide.', 'Le [garçon|petit garçon] est sur le toboggan.'],
    inflected: ['passé composé', 'The child fell off the slide.', "L'enfant est [tombé|tombée] du toboggan."],
  },

  // People
  bebe: {
    simple: ['The baby is sleeping.', 'Le bébé dort.'],
    inflected: ['passé composé', 'The baby cried all night.', 'Le bébé a pleuré toute la nuit.'],
  },
  facteur: {
    simple: ['The postman has a letter.', 'Le facteur a une lettre.'],
    inflected: ['passé composé', 'The postman came this morning.', 'Le facteur est [venu|passé] ce matin.', 'Ce matin, le facteur est [venu|passé].'],
  },
  femme: {
    simple: ['The woman is reading a book.', 'La femme lit un livre.'],
    inflected: ['passé composé', 'The woman went out.', 'La femme est sortie.'],
  },
  fille: {
    simple: ['The girl is singing.', 'La [fille|petite fille] chante.'],
    inflected: ['passé composé', 'The girl arrived late.', 'La [fille|petite fille] est arrivée en retard.'],
  },
  garcon: {
    simple: ['The boy is playing with a ball.', 'Le [garçon|petit garçon] joue [avec un ballon|avec une balle|au ballon].'],
    inflected: ['passé composé', 'The boys lost the ball.', 'Les garçons ont perdu [le ballon|la balle].'],
  },
  'grand-mere': {
    simple: ['My grandmother is seventy years old.', 'Ma grand-mère a [soixante-dix|70] ans.'],
    inflected: ['passé composé', 'My grandmother made a cake.', 'Ma grand-mère a [fait|préparé] un gâteau.'],
  },
  'grand-pere': {
    simple: ['My grandfather lives in Lyon.', 'Mon grand-père [habite à|vit à|habite] Lyon.'],
    inflected: ['passé composé', 'My grandfather was born in France.', 'Mon grand-père est né en France.'],
  },
  homme: {
    simple: ['The man is drinking a coffee.', "L'homme boit un café."],
    inflected: ['passé composé', 'The man took the train.', "L'homme a pris le train."],
  },
  policiere: {
    simple: ['The policewoman is helping the man.', "La policière aide l'homme."],
    inflected: ['passé composé', 'The policewoman stopped the car.', 'La policière a arrêté la voiture.'],
  },
} as const satisfies Record<keyof typeof neighbourhoodWords, Sentences>;
