import type { cernWords } from '../../vocabulary/cern';
import type { Sentences } from './sentence';

export const cernSentences = {
  // CERN
  accelerateur: {
    simple: ['The particle accelerator is underground.', "L'accélérateur de particules est [sous terre|souterrain]."],
    inflected: ['passé composé', 'She switched on the particle accelerator.', "Elle a [allumé|démarré|mis en marche] l'accélérateur de particules."],
  },
  aimant: {
    simple: ['The magnet is very strong.', "L'aimant est très [puissant|fort]."],
    inflected: ['passé composé', 'The magnet attracted the keys.', "L'aimant a attiré les [clés|clefs]."],
  },
  casque: {
    simple: ['He is wearing a yellow helmet.', 'Il porte un casque jaune.'],
    inflected: ['conditionnel', 'I would wear a helmet.', 'Je [porterais|mettrais] un casque.'],
  },
  detecteur: {
    simple: ['The detector is huge.', 'Le détecteur est [énorme|immense].'],
    inflected: ['passé composé', 'The detector saw a new particle.', 'Le détecteur a vu une nouvelle particule.'],
  },
  drapeaux: {
    simple: ['The flags are in front of the building.', "Les drapeaux sont devant [le bâtiment|l'immeuble]."],
    inflected: ['imparfait', 'The flags were flying in the wind.', 'Les drapeaux flottaient [au|dans le] vent.'],
  },
  globe: {
    simple: ['The globe is made of wood.', 'Le globe est [en|fait en] bois.'],
    inflected: ['passé composé', 'We visited the globe.', '[Nous avons|On a] visité le globe.'],
  },
  laboratoire: {
    simple: ['She works in a laboratory.', 'Elle travaille dans un laboratoire.'],
    inflected: ['passé composé', 'He cleaned the laboratory.', 'Il a nettoyé le laboratoire.'],
  },
  musee: {
    simple: ['The museum is free.', 'Le musée est gratuit.'],
    inflected: ['futur proche', 'They are going to visit the museum.', '[Ils|Elles] vont visiter le musée.'],
  },
  ordinateur: {
    simple: ['The computer is on the table.', "L'ordinateur est sur la table."],
    inflected: ['passé composé', 'She repaired the computer.', "Elle a réparé l'ordinateur."],
  },
  'panneaux-solaires': {
    simple: ['The solar panels are on the roof.', 'Les panneaux solaires sont sur le toit.'],
    inflected: ['passé composé', 'They installed solar panels.', '[Ils|Elles] ont installé des panneaux solaires.'],
  },
  scientifique: {
    simple: ['The scientist is looking for her notes.', 'La scientifique cherche ses notes.'],
    inflected: ['passé composé', 'The scientist finished her experiment.', 'La scientifique a [fini|terminé] son expérience.'],
  },
  sculpture: {
    simple: ['The sculpture is modern.', 'La sculpture est moderne.'],
    inflected: ['passé composé', 'He touched the sculpture.', 'Il a touché la sculpture.'],
  },
  statue: {
    simple: ['The statue is dancing.', 'La statue danse.'],
    inflected: ['passé composé', 'I took a photo of the statue.', "J'ai [pris|fait] une photo de la statue.", "J'ai [pris la statue en photo|photographié la statue]."],
  },
  technicien: {
    simple: ['The technician is working with his brother.', 'Le technicien travaille avec son frère.'],
    inflected: ['passé composé', 'The technician found the problem.', 'Le technicien a trouvé le problème.'],
  },
  tunnel: {
    simple: ['The tunnel is round.', 'Le tunnel est rond.'],
    inflected: ['passé composé', 'They dug a tunnel.', '[Ils|Elles] ont creusé un tunnel.'],
  },

  // The border
  douane: {
    simple: ['We are waiting at customs.', '[Nous attendons|On attend] à la douane.'],
    inflected: ['passé composé', 'They went through customs.', '[Ils|Elles] ont passé la douane.', '[Ils sont passés|Elles sont passées] [à|par] la douane.'],
  },
  douanier: {
    simple: ['The customs officer is checking the car.', 'Le douanier [contrôle|vérifie|inspecte] la voiture.'],
    inflected: ['passé composé', 'The customs officer opened the suitcase.', 'Le douanier a ouvert la valise.'],
  },
  frontiere: {
    simple: ['The border is near the village.', 'La frontière est près du village.'],
    inflected: ['passé composé', 'She crossed the border.', 'Elle a [traversé|passé|franchi] la frontière.'],
  },
  panneau: {
    simple: ['The road sign is blue.', 'Le panneau est bleu.'],
    inflected: ['passé composé', 'He did not see the road sign.', "Il n'a pas vu le panneau."],
  },

  // Transport
  aeroport: {
    simple: ['The airport is big.', "L'aéroport est grand."],
    inflected: ['passé composé', 'She arrived at the airport.', "Elle est arrivée à l'aéroport."],
  },
  'arret-de-tram': {
    simple: ['The tram stop is near the museum.', "L'arrêt de tram est près du musée."],
    inflected: ['futur simple', 'I will wait at the tram stop.', "J'attendrai à l'arrêt de tram."],
  },
  avion: {
    simple: ['The plane is in the sky.', "L'avion est dans le ciel."],
    inflected: ['passé composé', 'The plane landed.', "L'avion a atterri."],
  },
  gare: {
    simple: ['The railway station is closed.', 'La gare est fermée.'],
    inflected: ['passé composé', 'He waited at the railway station.', 'Il a attendu à la gare.'],
  },
  piste: {
    simple: ['The plane is on the runway.', "L'avion est sur la piste."],
    inflected: ['passé composé', 'The plane left the runway.', "L'avion a quitté la piste."],
  },
  rails: {
    simple: ['The train is on the rails.', 'Le train est sur les rails.'],
    inflected: ['imparfait', 'The rails were shining in the sun.', 'Les rails brillaient [au|sous le] soleil.'],
  },
  'tour-de-controle': {
    simple: ['The control tower is tall.', 'La tour de contrôle est [haute|grande].'],
    inflected: ['passé composé', 'The pilot called the control tower.', '[Le|La] pilote a [appelé|contacté] la tour de contrôle.'],
  },
  train: {
    simple: ['The train is red.', 'Le train est rouge.'],
    inflected: ['passé composé', 'She missed the train.', 'Elle a [raté|manqué|loupé] le train.'],
  },
  tram: {
    simple: ['The tram is arriving.', 'Le tram arrive.'],
    inflected: ['passé composé', 'We took the tram.', '[Nous avons|On a] pris le tram.'],
  },

  // Wine and farming
  champ: {
    simple: ['The field is yellow.', 'Le champ est jaune.'],
    inflected: ['passé composé', 'I walked in the field.', "J'ai marché dans le champ."],
  },
  chateau: {
    simple: ['The castle is old.', 'Le château est [vieux|ancien].'],
    inflected: ['imparfait', 'A king lived in this castle.', 'Un roi [habitait|vivait] dans ce château.'],
  },
  ferme: {
    simple: ['He works on a farm.', 'Il travaille dans une ferme.'],
    inflected: ['imparfait', 'My grandparents had a farm.', 'Mes grands-parents avaient une ferme.'],
  },
  tonneau: {
    simple: ['The wine is in the barrel.', 'Le vin est dans le tonneau.'],
    inflected: ['passé composé', 'He filled the barrels.', 'Il a rempli les tonneaux.'],
  },
  tracteur: {
    simple: ['The tractor is in the field.', 'Le tracteur est dans le champ.'],
    inflected: ['passé composé', 'She drove the tractor.', 'Elle a conduit le tracteur.'],
  },
  vache: {
    simple: ['The cow is eating grass.', "La vache mange de l'herbe."],
    inflected: ['passé composé', 'The cows slept in the field.', 'Les vaches ont dormi dans le [champ|pré].'],
  },
  vigneron: {
    simple: ['The winegrower is tasting the wine.', 'Le vigneron [goûte|déguste] le vin.'],
    inflected: ['passé composé', 'The winegrower sold his wine.', 'Le vigneron a vendu son vin.'],
  },
  vignoble: {
    simple: ['The vineyard is beautiful.', 'Le vignoble est [beau|très beau|magnifique].'],
    inflected: ['passé composé', 'They bought a vineyard.', '[Ils|Elles] ont acheté un vignoble.'],
  },

  // Mountains and nature
  foret: {
    simple: ['The forest is dark.', 'La forêt est sombre.'],
    inflected: ['passé composé', 'They got lost in the forest.', '[Ils se sont perdus|Elles se sont perdues] dans la forêt.'],
  },
  lac: {
    simple: ['The lake is calm.', 'Le lac est calme.'],
    inflected: ['passé composé', 'We walked around the lake.', '[Nous avons|On a] [fait le tour|marché autour] du lac.'],
  },
  montagnes: {
    simple: ['I love the mountains.', "J'[adore|aime] les montagnes.", "J'[adore|aime] la montagne."],
    inflected: ['futur simple', 'We will see the mountains tomorrow.', '[Nous verrons|On verra] les montagnes demain.', 'Demain, [nous verrons|on verra] les montagnes.'],
  },
  neige: {
    simple: ['The snow is white.', 'La neige est blanche.'],
    inflected: ['passé composé', 'The snow melted.', 'La neige a fondu.'],
  },
  randonneuse: {
    simple: ['The hiker is carrying her backpack.', 'La randonneuse porte son sac à dos.'],
    inflected: ['passé composé', 'The hiker lost her map.', 'La randonneuse a perdu sa carte.'],
  },

  // Towns
  fromagerie: {
    simple: ['The cheese shop smells strong.', 'La fromagerie sent fort.'],
    inflected: ['passé composé', 'I bought Comté at the cheese shop.', "J'ai acheté du comté à la fromagerie."],
  },
  hopital: {
    simple: ['The doctor works at the hospital.', "[Le médecin|La médecin|Le docteur] travaille à l'hôpital."],
    inflected: ['passé composé', 'The baby was born at the hospital.', "Le bébé est né à l'hôpital."],
  },
  hotel: {
    simple: ['The hotel is expensive.', "L'hôtel est cher."],
    inflected: ['passé composé', 'They slept at the hotel.', "[Ils|Elles] ont dormi à l'hôtel."],
  },
  marche: {
    simple: ['The market is on Saturdays.', 'Le marché [est|a lieu] [le samedi|les samedis].'],
    inflected: ['imparfait', 'She used to sell cheese at the market.', 'Elle vendait du fromage au marché.'],
  },
  piscine: {
    simple: ['The swimming pool is big.', 'La piscine est grande.'],
    inflected: ['passé composé', 'The children swam in the swimming pool.', 'Les enfants ont nagé dans la piscine.'],
  },
  'terrain-de-golf': {
    simple: ['The golf course is green.', 'Le terrain de golf est vert.'],
    inflected: ['passé composé', 'He lost his ball on the golf course.', 'Il a perdu sa balle sur le terrain de golf.'],
  },
  theatre: {
    simple: ['The theatre is next to the town hall.', 'Le théâtre est à côté de la mairie.'],
    inflected: ['passé composé', 'She went to the theatre.', 'Elle est allée au théâtre.'],
  },
} as const satisfies Record<keyof typeof cernWords, Sentences>;
