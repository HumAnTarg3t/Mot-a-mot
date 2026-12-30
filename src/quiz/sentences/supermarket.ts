import type { supermarketWords } from '../../vocabulary/supermarket';
import type { Sentences } from './sentence';

export const supermarketSentences = {
  // Departments
  boissons: {
    simple: ['The drinks are cold.', 'Les boissons sont [froides|fraîches].'],
    inflected: ['passé composé', 'He paid for the drinks.', 'Il a payé les boissons.'],
  },
  boucherie: {
    simple: ["The butcher's is open.", 'La boucherie est ouverte.'],
    inflected: ['passé composé', "She went into the butcher's.", 'Elle est entrée [dans|à] la boucherie.'],
  },
  boulangerie: {
    simple: ['The bakery smells good.', 'La boulangerie sent bon.'],
    inflected: ['imparfait', 'The bakery was closed on Mondays.', 'La boulangerie était fermée [le lundi|les lundis].'],
  },
  caisse: {
    simple: ['There are ten people at the checkout.', 'Il y a [dix|10] personnes à la caisse.'],
    inflected: ['passé composé', 'We waited at the checkout.', '[Nous avons|On a] attendu à la caisse.'],
  },
  cremerie: {
    simple: ['The cheese is in the dairy section.', 'Le fromage est [à la|dans la|au rayon] crèmerie.'],
    inflected: ['passé composé', 'She stopped at the dairy section.', "Elle s'est arrêtée [à la|au rayon] crèmerie."],
  },
  epicerie: {
    simple: ['The grocery shop is small.', "L'épicerie est petite."],
    inflected: ['futur simple', "The grocery shop will open at nine o'clock.", "L'épicerie ouvrira à [neuf|9] heures."],
  },
  'fruits-et-legumes': {
    simple: ['I eat fruit and vegetables.', 'Je mange des fruits et [légumes|des légumes].'],
    inflected: ['imparfait', 'They used to sell fruit and vegetables.', '[Ils|Elles] vendaient des fruits et [légumes|des légumes].'],
  },
  poissonnerie: {
    simple: ["The fishmonger's is next to the butcher's.", 'La poissonnerie est à côté de la boucherie.'],
    inflected: ['futur proche', "The fishmonger's is going to close.", 'La poissonnerie va fermer.'],
  },

  // Fruit and vegetables
  aubergine: {
    simple: ['The aubergine is purple.', "L'aubergine est violette."],
    inflected: ['passé composé', 'I cooked the aubergines.', "J'ai [cuisiné|cuit|fait cuire|préparé] les aubergines."],
  },
  balance: {
    simple: ['The scales are on the table.', 'La balance est sur la table.'],
    inflected: ['passé composé', 'She put the apples on the scales.', 'Elle a [mis|posé] les pommes sur la balance.'],
  },
  banane: {
    simple: ['The banana is yellow.', 'La banane est jaune.'],
    inflected: ['passé composé', 'He ate three bananas.', 'Il a mangé trois bananes.'],
  },
  carotte: {
    simple: ['The carrot is orange.', 'La carotte est orange.'],
    inflected: ['passé composé', 'She cut the carrots.', 'Elle a [coupé|découpé] les carottes.'],
  },
  citron: {
    simple: ['The lemon is sour.', 'Le citron est [acide|aigre].'],
    inflected: ['passé composé', 'We squeezed two lemons.', '[Nous avons|On a] pressé deux citrons.'],
  },
  fraises: {
    simple: ['I love strawberries.', "J'[adore|aime] les fraises."],
    inflected: ['conditionnel', 'She would like some strawberries.', 'Elle [voudrait|aimerait] [des|quelques] fraises.'],
  },
  orange: {
    simple: ['The orange is sweet.', "L'orange est [sucrée|douce]."],
    inflected: ['passé composé', 'He peeled an orange.', 'Il a [épluché|pelé] une orange.'],
  },
  poireau: {
    simple: ['I am buying a leek.', "J'achète un poireau."],
    inflected: ['passé composé', 'I added the leeks to the soup.', "J'ai ajouté les poireaux [à|dans] la soupe."],
  },
  pomme: {
    simple: ['The apple is red.', 'La pomme est rouge.'],
    inflected: ['passé composé', 'She picked the apples.', 'Elle a [cueilli|ramassé] les pommes.'],
  },
  'pomme-de-terre': {
    simple: ['The potato is hot.', 'La pomme de terre est chaude.'],
    inflected: ['passé composé', 'He peeled the potatoes.', 'Il a [épluché|pelé] les pommes de terre.'],
  },
  raisin: {
    simple: ['The grapes are sweet.', '[Le raisin est sucré|Les raisins sont sucrés|Le raisin est doux].'],
    inflected: ['passé composé', 'The children ate all the grapes.', 'Les enfants ont mangé [tout le raisin|tous les raisins].'],
  },
  salade: {
    simple: ['The lettuce is fresh.', 'La salade est fraîche.'],
    inflected: ['passé composé', 'I washed the lettuce.', "J'ai lavé la salade."],
  },
  tomate: {
    simple: ['The tomatoes are ripe.', 'Les tomates sont mûres.'],
    inflected: ['futur proche', 'She is going to cut the tomatoes.', 'Elle va [couper|découper] les tomates.'],
  },

  // Bakery
  baguette: {
    simple: ['The baguette is still warm.', 'La baguette est [encore|toujours] chaude.'],
    inflected: ['passé composé', 'He bought two baguettes.', 'Il a acheté deux baguettes.'],
  },
  boulanger: {
    simple: ['The baker is making bread.', 'Le boulanger [fait|prépare] [du|le] pain.'],
    inflected: ['passé composé', 'The baker got up early.', "Le boulanger s'est levé [tôt|de bonne heure]."],
  },
  croissant: {
    simple: ['I eat a croissant every morning.', 'Je mange un croissant [tous les matins|chaque matin].', '[Tous les matins|Chaque matin], je mange un croissant.'],
    inflected: ['passé composé', 'He burnt the croissants.', 'Il a [brûlé|fait brûler] les croissants.'],
  },
  eclair: {
    simple: ['The éclair is delicious.', "L'éclair est délicieux."],
    inflected: ['passé composé', 'They shared an éclair.', '[Ils|Elles] [ont|se sont] partagé un éclair.'],
  },
  macarons: {
    simple: ['The macarons are small.', 'Les macarons sont petits.'],
    inflected: ['passé composé', 'She gave me some macarons.', "Elle m'a [donné|offert] [des|quelques] macarons."],
  },
  'pain-au-chocolat': {
    simple: ['He wants a chocolate pastry.', 'Il veut un pain au chocolat.'],
    inflected: ['passé composé', 'We ate three chocolate pastries.', '[Nous avons|On a] mangé trois pains au chocolat.'],
  },
  'pain-de-campagne': {
    simple: ['The country loaf is big.', 'Le pain de campagne est [gros|grand].'],
    inflected: ['passé composé', 'I sliced the country loaf.', "J'ai [tranché|coupé] le pain de campagne."],
  },
  'tarte-aux-pommes': {
    simple: ['I am making an apple tart.', 'Je [fais|prépare] une tarte aux pommes.'],
    inflected: ['passé composé', 'My mother made an apple tart.', 'Ma mère a [fait|préparé] une tarte aux pommes.'],
  },

  // Dairy
  beurre: {
    simple: ['The butter is soft.', 'Le beurre est [mou|tendre].'],
    inflected: ['passé composé', 'The butter melted.', 'Le beurre a fondu.'],
  },
  camembert: {
    simple: ['The Camembert smells strong.', 'Le camembert sent fort.'],
    inflected: ['passé composé', 'We tasted the Camembert.', '[Nous avons|On a] [goûté le|goûté au|dégusté le] camembert.'],
  },
  comte: {
    simple: ['I prefer Comté cheese.', 'Je préfère le comté.'],
    inflected: ['passé composé', 'She cut the Comté cheese.', 'Elle a [coupé|découpé] le comté.'],
  },
  'creme-fraiche': {
    simple: ['The crème fraîche is in the fridge.', 'La crème fraîche est [dans le réfrigérateur|dans le frigo|au réfrigérateur|au frigo].'],
    inflected: ['passé composé', 'I added some crème fraîche.', "J'ai ajouté [de la|un peu de] crème fraîche."],
  },
  lait: {
    simple: ['She is drinking milk.', 'Elle boit du lait.'],
    inflected: ['passé composé', 'He spilt the milk.', 'Il a renversé le lait.'],
  },
  oeufs: {
    simple: ['I am buying twelve eggs.', "J'achète [douze œufs|12 œufs|une douzaine d'œufs]."],
    inflected: ['passé composé', 'She broke the eggs.', 'Elle a cassé les œufs.'],
  },
  roquefort: {
    simple: ['Roquefort is a cheese.', 'Le roquefort est un fromage.'],
    inflected: ['passé composé', 'They loved the Roquefort.', '[Ils|Elles] ont adoré le roquefort.'],
  },
  yaourt: {
    simple: ['I eat a yoghurt every day.', 'Je mange un yaourt [tous les jours|chaque jour].', '[Tous les jours|Chaque jour], je mange un yaourt.'],
    inflected: ['imparfait', 'He was eating a yoghurt.', 'Il mangeait un yaourt.'],
  },

  // Butcher's
  bouchere: {
    simple: ['The butcher is wearing her apron.', 'La bouchère porte son tablier.'],
    inflected: ['passé composé', 'The butcher sharpened her knife.', 'La bouchère a [aiguisé|affûté] son couteau.'],
  },
  jambon: {
    simple: ['I want two slices of ham.', 'Je veux deux tranches de jambon.'],
    inflected: ['passé composé', 'I made a ham sandwich.', "J'ai [fait|préparé] un sandwich au jambon."],
  },
  pate: {
    simple: ['The pâté is very good.', 'Le pâté est très bon.'],
    inflected: ['passé composé', 'The cat ate the pâté.', 'Le chat a mangé le pâté.'],
  },
  'poulet-roti': {
    simple: ['The roast chicken is hot.', 'Le poulet rôti est chaud.'],
    inflected: ['conditionnel', 'I would eat a whole roast chicken.', 'Je mangerais [un poulet rôti entier|un poulet rôti en entier|tout un poulet rôti].'],
  },
  saucisses: {
    simple: ['The sausages are long.', 'Les saucisses sont longues.'],
    inflected: ['passé composé', 'We grilled the sausages.', '[Nous avons|On a] [grillé|fait griller] les saucisses.'],
  },
  saucisson: {
    simple: ['He is cutting the dry-cured sausage.', 'Il [coupe|découpe|tranche] le saucisson.'],
    inflected: ['passé composé', 'He sold us a dry-cured sausage.', 'Il nous a vendu un saucisson.'],
  },
  steak: {
    simple: ['The steak is rare.', 'Le steak est saignant.'],
    inflected: ['passé composé', 'She ordered a steak.', 'Elle a commandé un steak.'],
  },

  // Fishmonger's
  crabe: {
    simple: ['The crab is red.', 'Le crabe est rouge.'],
    inflected: ['passé composé', 'The crab pinched my finger.', "Le crabe [m'a pincé le|a pincé mon] doigt."],
  },
  crevettes: {
    simple: ['The prawns are pink.', 'Les crevettes sont roses.'],
    inflected: ['passé composé', 'I peeled the prawns.', "J'ai [décortiqué|épluché] les crevettes."],
  },
  glace: {
    simple: ['The fish is on the ice.', 'Le poisson est sur la glace.'],
    inflected: ['passé composé', 'The ice melted.', 'La glace a fondu.'],
  },
  huitres: {
    simple: ['He hates oysters.', 'Il déteste les huîtres.'],
    inflected: ['passé composé', 'They ate twelve oysters.', "[Ils|Elles] ont mangé [douze huîtres|12 huîtres|une douzaine d'huîtres]."],
  },
  moules: {
    simple: ['The mussels are black.', 'Les moules sont noires.'],
    inflected: ['imparfait', 'We used to eat mussels on Fridays.', '[Nous mangions|On mangeait] des moules [le vendredi|les vendredis].'],
  },
  poisson: {
    simple: ['The fish is fresh.', 'Le poisson est frais.'],
    inflected: ['passé composé', 'My father caught a fish.', 'Mon père a [attrapé|pêché|pris] un poisson.'],
  },
  poissonnier: {
    simple: ['The fishmonger is selling salmon.', 'Le poissonnier vend du saumon.'],
    inflected: ['passé composé', 'The fishmonger weighed the prawns.', 'Le poissonnier a pesé les crevettes.'],
  },
  saumon: {
    simple: ['The salmon is pink.', 'Le saumon est rose.'],
    inflected: ['futur simple', 'We will eat salmon tonight.', '[Nous mangerons|On mangera] du saumon ce soir.', 'Ce soir, [nous mangerons|on mangera] du saumon.'],
  },

  // Groceries
  biscuits: {
    simple: ['The biscuits are in the cupboard.', 'Les biscuits sont dans le placard.'],
    inflected: ['passé composé', 'The children ate all the biscuits.', 'Les enfants ont mangé tous les biscuits.'],
  },
  'boite-de-conserve': {
    simple: ['The tin is heavy.', 'La boîte de conserve est lourde.'],
    inflected: ['passé composé', 'He opened a tin.', 'Il a ouvert une boîte de conserve.'],
  },
  'cafe-moulu': {
    simple: ['The coffee is strong.', 'Le café est [fort|corsé].'],
    inflected: ['passé composé', 'I drank too much coffee.', "J'ai bu trop de café.", "J'ai trop bu de café."],
  },
  chocolat: {
    simple: ['She loves chocolate.', 'Elle [adore|aime] le chocolat.'],
    inflected: ['passé composé', 'He hid the chocolate.', 'Il a caché le chocolat.'],
  },
  confiture: {
    simple: ['The jam is sweet.', 'La confiture est sucrée.'],
    inflected: ['imparfait', 'My grandmother used to make jam.', 'Ma grand-mère [faisait|préparait] [de la confiture|des confitures].'],
  },
  farine: {
    simple: ['The flour is white.', 'La farine est blanche.'],
    inflected: ['passé composé', 'I mixed the flour and the eggs.', "J'ai mélangé la farine [et|avec] les œufs."],
  },
  'huile-d-olive': {
    simple: ['The olive oil is green.', "L'huile d'olive est verte."],
    inflected: ['passé composé', 'She used olive oil.', "Elle a utilisé de l'huile d'olive."],
  },
  miel: {
    simple: ['Bees make honey.', 'Les abeilles [font|produisent|fabriquent] [du|le] miel.'],
    inflected: ['passé composé', 'The bear ate the honey.', "L'ours a mangé le miel."],
  },
  moutarde: {
    simple: ['The mustard is strong.', 'La moutarde est [forte|piquante].'],
    inflected: ['passé composé', 'He put mustard on the meat.', 'Il a mis de la moutarde sur la viande.'],
  },
  pates: {
    simple: ['The pasta is ready.', 'Les pâtes sont prêtes.'],
    inflected: ['passé composé', 'She cooked the pasta.', 'Elle a [cuit|fait cuire|cuisiné|préparé] les pâtes.'],
  },
  riz: {
    simple: ['The rice is white.', 'Le riz est blanc.'],
    inflected: ['futur proche', 'We are going to cook rice.', '[Nous allons|On va] [cuisiner|cuire|faire cuire|préparer|faire] du riz.'],
  },
  sel: {
    simple: ['I am adding salt.', "[J'ajoute|Je rajoute] du sel."],
    inflected: ['passé composé', 'He forgot the salt.', 'Il a oublié le sel.'],
  },

  // Drinks
  biere: {
    simple: ['The beer is cold.', 'La bière est [froide|fraîche].'],
    inflected: ['passé composé', 'They ordered two beers.', '[Ils|Elles] ont commandé deux bières.'],
  },
  cidre: {
    simple: ['The cider comes from Normandy.', 'Le cidre vient de Normandie.'],
    inflected: ['passé composé', 'We drank cider in Brittany.', '[Nous avons|On a] bu du cidre en Bretagne.'],
  },
  'eau-minerale': {
    simple: ['I drink mineral water.', "Je bois de l'eau minérale."],
    inflected: ['conditionnel', 'She would prefer mineral water.', "Elle [préférerait|préfèrerait] de l'eau minérale."],
  },
  'jus-d-orange': {
    simple: ['The orange juice is fresh.', "Le jus d'orange est frais."],
    inflected: ['passé composé', 'He drank my orange juice.', "Il a bu mon jus d'orange."],
  },
  limonade: {
    simple: ['The lemonade is too sweet.', 'La limonade est trop sucrée.'],
    inflected: ['imparfait', 'The children were drinking lemonade.', 'Les enfants buvaient de la limonade.'],
  },
  sirop: {
    simple: ['I am mixing the cordial with water.', "Je mélange le sirop [avec|à] de l'eau."],
    inflected: ['passé composé', 'She chose the mint cordial.', 'Elle a choisi le sirop [de|à la] menthe.'],
  },
  vin: {
    simple: ['He is drinking red wine.', 'Il boit du vin rouge.'],
    inflected: ['passé composé', 'I tasted the wine.', "J'ai [goûté|dégusté] le vin."],
  },

  // Checkout
  argent: {
    simple: ['I have no money.', "Je n'ai pas d'argent."],
    inflected: ['passé composé', 'He lost his money.', 'Il a perdu son argent.'],
  },
  caissiere: {
    simple: ['The cashier is talking to her brother.', 'La caissière parle [à|avec] son frère.'],
    inflected: ['passé composé', 'The cashier finished her work.', 'La caissière a [fini|terminé] son travail.'],
  },
  'carte-bancaire': {
    simple: ['I am paying with my bank card.', 'Je [paie|paye] avec ma carte bancaire.'],
    inflected: ['passé composé', 'He forgot his bank card.', 'Il a oublié sa carte bancaire.'],
  },
  chariot: {
    simple: ['The trolley is full.', 'Le chariot est plein.'],
    inflected: ['passé composé', 'She pushed the trolley.', 'Elle a poussé le chariot.'],
  },
  cliente: {
    simple: ['The customer is looking for her bag.', 'La cliente cherche son sac.'],
    inflected: ['passé composé', 'The customer paid for her bread.', 'La cliente a payé son pain.'],
  },
  panier: {
    simple: ['The apples are in the basket.', 'Les pommes sont dans le panier.'],
    inflected: ['passé composé', 'I filled my basket.', "J'ai rempli mon panier."],
  },
  sac: {
    simple: ['The bag is heavy.', 'Le sac est lourd.'],
    inflected: ['passé composé', 'He carried the bags.', 'Il a porté les sacs.'],
  },
  'tapis-roulant': {
    simple: ['The conveyor belt is moving.', 'Le tapis roulant [avance|bouge|roule].'],
    inflected: ['passé composé', 'She put the milk on the conveyor belt.', 'Elle a [mis|posé] le lait sur le tapis roulant.'],
  },
  'ticket-de-caisse': {
    simple: ['Here is the receipt.', '[Voici|Voilà] le ticket de caisse.'],
    inflected: ['passé composé', 'I kept the receipt.', "J'ai [gardé|conservé] le ticket de caisse."],
  },
} as const satisfies Record<keyof typeof supermarketWords, Sentences>;
