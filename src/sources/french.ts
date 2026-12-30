import type { Source } from './source';

/** Tex's French Grammar, from the University of Texas at Austin. In English. */
function tex(page: string, title: string): Source {
  return {
    title,
    publisher: 'Tex’s French Grammar',
    url: `https://utexas.pressbooks.pub/texfrenchgrammar/chapter/${page}/`,
  };
}

/** Vitrine linguistique, from the French language office in Quebec. In French. */
function oqlf(path: string, title: string): Source {
  return {
    title,
    publisher: 'Office québécois de la langue française',
    url: `https://vitrinelinguistique.oqlf.gouv.qc.ca/${path}`,
  };
}

/** Trésor de la langue française, the dictionary of the French research council. In French. */
function tlfi(entry: string, title: string): Source {
  return { title, publisher: 'TLFi', url: `https://www.cnrtl.fr/definition/${entry}` };
}

/** The French Academy, which publishes the official dictionary. In French. */
function academie(article: string, title: string): Source {
  return {
    title,
    publisher: 'Académie française',
    url: `https://www.dictionnaire-academie.fr/article/${article}`,
  };
}

/** Where one can read about each part of the French grammar. */
export const frenchTopics = {
  // Nouns and articles
  gender: [tex('no3', 'Gender of nouns')],
  number: [tex('no2', 'Singular and plural')],
  'definite-article': [tex('det2', 'Definite articles')],
  'indefinite-article': [tex('det4', 'Indefinite articles')],
  'partitive-article': [tex('det5', 'Partitive articles')],
  possessives: [
    tex('det6', 'Possessive determiners'),
    oqlf('23485/la-grammaire/les-determinants/determinants-possessifs/generalites-sur-les-determinants-possessifs', 'Les déterminants possessifs'),
  ],
  'mon-before-vowel': [
    oqlf('24157/la-grammaire/les-determinants/determinants-possessifs/mon-ton-et-son-devant-des-mots-feminins', 'Mon, ton et son devant des mots féminins'),
  ],
  leur: [
    oqlf('22773/la-grammaire/les-determinants/determinants-possessifs/accord-du-determinant-possessif-leur', 'Accord du déterminant possessif leur'),
  ],
  quantity: [tex('det8', 'Expressions of quantity')],
  elision: [
    oqlf('21737/lorthographe/elision-et-apostrophe/elision-obligatoire', 'Élision obligatoire'),
  ],
  contraction: [tex('pre2', 'Contractions of à and de')],
  'there-is': [tex('no4', 'Voilà and il y a')],
  'it-is': [tex('pro3', 'C’est and il est')],
  place: [tex('pre1a', 'Common prepositions')],
  'aller-a': [
    tex('virr4', 'Aller'),
    oqlf('22018/la-syntaxe/les-prepositions/preposition-apres-un-verbe/prepositions-a-employer-apres-le-verbe-aller', 'Prépositions après le verbe aller'),
  ],
  'sans-noun': [
    oqlf('21575/la-grammaire/le-nom/nombre-des-noms-dans-certains-emplois/nom-dans-certains-groupes-prepositionnels/nombre-du-nom-suivant-la-preposition-sans', 'Nombre du nom après sans'),
  ],
  // Adjectives, adverbs and comparison
  adjectives: [tex('adj2', 'Adjectives: formation and placement')],
  'adjectives-before': [tex('adj3', 'Adjectives that precede the noun')],
  'adjectives-irregular': [tex('adj4', 'Irregular adjectives')],
  'adjectives-as-adverbs': [
    oqlf('24648/la-grammaire/ladjectif/adjectif-employe-comme-adverbe/generalites-sur-ladjectif-employe-comme-adverbe', 'L’adjectif employé comme adverbe'),
  ],
  comparison: [
    tex('adj6', 'Comparison with adjectives'),
    oqlf('22019/la-syntaxe/la-comparaison/comparaison-avec-aussi-que-autant-que-et-autant-de', 'Comparaison avec aussi que et autant que'),
  ],
  superlative: [
    tex('adj7', 'Superlative of adjectives'),
    oqlf('22465/la-syntaxe/la-comparaison/accord-de-le-dans-les-comparaisons-avec-le-plus-le-mieux-le-moins', 'Accord de le dans le plus, le mieux, le moins'),
  ],
  'bon-bien': [tex('adj8', 'Bon, meilleur, bien and mieux')],
  'stressed-pronouns': [tex('pro4', 'Disjunctive pronouns')],
  // The present
  present: [
    tex('tapr1', 'The present tense'),
    oqlf('24199/la-grammaire/le-verbe/temps-grammaticaux/present/generalites-sur-le-present-de-lindicatif', 'Le présent de l’indicatif'),
  ],
  'present-er': [
    tex('ver1', 'Regular verbs in -er'),
    oqlf('24213/la-grammaire/le-verbe/conjugaison/terminaison-des-verbes-reguliers-et-irreguliers-au-present-de-lindicatif', 'Terminaisons au présent'),
  ],
  'present-er-spelling': [
    tex('ver2', 'Stem changes in verbs in -er'),
    oqlf('24212/la-grammaire/le-verbe/conjugaison/radical-des-verbes-reguliers-au-present-de-lindicatif', 'Radical des verbes réguliers au présent'),
  ],
  etre: [tex('virr1', 'Être')],
  avoir: [tex('virr2', 'Avoir')],
  'avoir-expressions': [tex('virr3', 'Expressions with avoir')],
  faire: [tex('virr5', 'Faire')],
  venir: [tex('virr8', 'Venir')],
  prendre: [tex('vre2', 'Verbs like prendre')],
  boire: [tex('virr9', 'Boire, croire and voir')],
  savoir: [tex('virr10', 'Savoir and connaître')],
  'modal-verbs': [tex('vm1', 'Vouloir, pouvoir and devoir')],
  'polite-conditional': [
    tex('vm1', 'Vouloir, pouvoir and devoir'),
    oqlf('24148/la-grammaire/le-verbe/temps-grammaticaux/conditionnel/valeur-modale-du-conditionnel', 'Valeur modale du conditionnel'),
  ],
  imperative: [tex('tai1', 'Imperative mood')],
  infinitive: [tex('vinf1', 'Infinitive constructions')],
  'near-future': [
    tex('taf1', 'Futur proche'),
    oqlf('24122/la-grammaire/le-verbe/temps-grammaticaux/futur/le-futur-proche', 'Le futur proche'),
  ],
  'recent-past': [tex('tap1', 'Venir de + infinitive')],
  'reflexive-verbs': [
    tex('vpr1', 'Pronominal verbs'),
    oqlf('22939/la-grammaire/le-verbe/verbes-pronominaux/emploi-de-la-forme-pronominale', 'Emploi de la forme pronominale'),
  ],
  depuis: [tex('pred1', 'Depuis')],
  // Questions and negation
  'what-is': [
    tex('int5', 'Interrogative pronouns'),
    oqlf('23281/la-syntaxe/linterrogation/formules-interrogatives-ce-que-et-quest-ce-que', 'Ce que et qu’est-ce que'),
  ],
  questions: [tex('int2', 'Yes and no questions')],
  negation: [
    tex('neg2', 'Basic negation'),
    oqlf('23909/la-syntaxe/la-negation-et-la-restriction/place-du-verbe-avec-ne-pas-et-ne-pas', 'Place du verbe avec ne pas'),
  ],
  'negation-words': [
    tex('neg3', 'Jamais, rien, personne and plus'),
    oqlf('23905/la-syntaxe/la-negation-et-la-restriction/generalites-sur-la-negation', 'Généralités sur la négation'),
  ],
  'negation-de': [
    tex('det5', 'Partitive articles after the negative'),
    oqlf('23514/la-grammaire/les-determinants/determinants-indefinis/de-dans-une-phrase-negative', 'De dans une phrase négative'),
  ],
  'ne-que': [
    tex('neg4', 'Aucun, ni … ni and que'),
    oqlf('22466/la-syntaxe/la-negation-et-la-restriction/constructions-avec-ne-que', 'Constructions avec ne … que'),
  ],
  aucun: [
    tex('neg4', 'Aucun, ni … ni and que'),
    oqlf('21440/la-grammaire/les-determinants/determinants-indefinis/accord-du-determinant-indefini-aucun', 'Le déterminant aucun'),
  ],
  ni: [tex('neg4', 'Aucun, ni … ni and que')],
  personne: [
    tex('neg3', 'Jamais, rien, personne and plus'),
    oqlf('22893/la-syntaxe/la-negation-et-la-restriction/le-pronom-indefini-personne', 'Le pronom personne'),
  ],
  // The past
  'passe-compose': [
    tex('tap2', 'Passé composé with avoir'),
    oqlf('24218/la-grammaire/le-verbe/temps-grammaticaux/passe/generalites-sur-le-passe-compose', 'Le passé composé'),
  ],
  'passe-compose-etre': [
    tex('tap3', 'Passé composé with être'),
    oqlf('24224/la-grammaire/le-verbe/auxiliaires/emploi-des-auxiliaires-avoir-et-etre', 'Emploi des auxiliaires avoir et être'),
  ],
  'passe-compose-reflexive': [
    tex('tap4', 'Passé composé of pronominal verbs'),
    oqlf('22954/la-grammaire/le-verbe/verbes-pronominaux/verbe-pronominal-de-sens-reflechi', 'Participe passé des verbes de sens réfléchi'),
  ],
  'agreement-etre': [
    oqlf('21547/la-grammaire/le-verbe/accord-du-participe-passe/avec-lauxiliaire-etre/accord-du-participe-passe-employe-avec-lauxiliaire-etre', 'Accord du participe passé avec être'),
  ],
  'agreement-avoir': [
    oqlf('21546/la-grammaire/le-verbe/accord-du-participe-passe/avec-lauxiliaire-avoir/accord-du-participe-passe-employe-avec-lauxiliaire-avoir', 'Accord du participe passé avec avoir'),
  ],
  imparfait: [
    tex('tap5', 'Imparfait: formation'),
    oqlf('24195/la-grammaire/le-verbe/conjugaison/formes-de-limparfait', 'Formes de l’imparfait'),
  ],
  'imparfait-use': [
    tex('tap6', 'Imparfait: states and habits'),
    oqlf('24197/la-grammaire/le-verbe/temps-grammaticaux/passe/valeur-temporelle-de-limparfait', 'Valeur temporelle de l’imparfait'),
  ],
  narration: [
    tex('tap8', 'Passé composé and imparfait'),
    oqlf('24197/la-grammaire/le-verbe/temps-grammaticaux/passe/valeur-temporelle-de-limparfait', 'Valeur temporelle de l’imparfait'),
  ],
  'plus-que-parfait': [tex('tap9', 'Plus-que-parfait')],
  'passe-simple': [
    tex('tap10', 'Passé simple'),
    oqlf('24210/la-grammaire/le-verbe/temps-grammaticaux/passe/generalites-sur-le-passe-simple', 'Le passé simple'),
  ],
  'passe-simple-forms': [
    tex('tap10', 'Passé simple'),
    oqlf('24207/la-grammaire/le-verbe/conjugaison/formes-du-passe-simple', 'Formes du passé simple'),
  ],
  'passe-simple-imparfait': [
    oqlf('24196/la-grammaire/le-verbe/temps-grammaticaux/passe/generalites-sur-limparfait', 'L’imparfait et le passé simple dans un récit'),
  ],
  'past-infinitive': [tex('vinf1', 'Infinitive constructions, including the past')],
  // The future and the conditional
  future: [
    tex('taf2', 'Simple future: regular verbs'),
    oqlf('24127/la-grammaire/le-verbe/temps-grammaticaux/futur/le-futur-simple', 'Le futur simple'),
  ],
  'future-irregular': [tex('taf3', 'Simple future: irregular verbs')],
  'future-use': [tex('taf4', 'Use of the future')],
  'future-perfect': [
    tex('taf5', 'Futur antérieur'),
    oqlf('24129/la-grammaire/le-verbe/temps-grammaticaux/futur/le-futur-anterieur', 'Le futur antérieur'),
  ],
  conditional: [
    tex('tac1', 'The conditional'),
    oqlf('24137/la-grammaire/le-verbe/conjugaison/formes-du-conditionnel', 'Formes du conditionnel'),
  ],
  'conditional-wish': [
    tex('tac1', 'The conditional'),
    oqlf('24148/la-grammaire/le-verbe/temps-grammaticaux/conditionnel/valeur-modale-du-conditionnel', 'Valeur modale du conditionnel'),
  ],
  si: [
    tex('tac3', 'Si clauses'),
    oqlf('24140/la-grammaire/le-verbe/temps-grammaticaux/conditionnel/conditionnel-dans-les-phrases-hypothetiques', 'Le conditionnel dans les phrases hypothétiques'),
  ],
  'past-conditional': [
    tex('tac2', 'The past conditional'),
    oqlf('24141/la-grammaire/le-verbe/temps-grammaticaux/conditionnel/conditionnel-passe-et-plus-que-parfait-du-subjonctif', 'Conditionnel passé et plus-que-parfait'),
  ],
  'conditional-past-future': [
    oqlf('24138/la-grammaire/le-verbe/temps-grammaticaux/conditionnel/valeur-temporelle-du-conditionnel', 'Le conditionnel comme futur du passé'),
  ],
  // The subjunctive
  'subjunctive-forms': [
    tex('tas1', 'Regular subjunctive'),
    oqlf('24237/la-grammaire/le-verbe/conjugaison/formes-du-subjonctif', 'Formes du subjonctif'),
  ],
  'subjunctive-irregular': [
    tex('tas2', 'Irregular subjunctive'),
    oqlf('24237/la-grammaire/le-verbe/conjugaison/formes-du-subjonctif', 'Formes du subjonctif'),
  ],
  'subjunctive-obligation': [tex('tas3a', 'Subjunctive: obligation')],
  'subjunctive-doubt': [
    tex('tas3b', 'Subjunctive: doubt'),
    oqlf('24236/la-grammaire/le-verbe/modes/subjonctif/generalites-sur-le-subjonctif', 'Le subjonctif'),
  ],
  'subjunctive-feelings': [
    tex('tas4', 'Subjunctive: will, emotion and desire'),
    oqlf('24253/la-grammaire/le-verbe/modes/subjonctif/subjonctif-apres-certains-verbes', 'Le subjonctif après certains verbes'),
  ],
  'subjunctive-conjunctions': [
    tex('tas5', 'Conjunctions with the subjunctive'),
    oqlf('24238/la-grammaire/le-verbe/modes/subjonctif/subjonctif-ou-indicatif-apres-les-subordonnants-composes', 'Subjonctif ou indicatif après les conjonctions'),
  ],
  'subjunctive-past': [
    tex('tas6', 'Past subjunctive'),
    oqlf('21175/la-grammaire/le-verbe/modes/concordance-des-temps/principes-de-la-correspondance-des-temps', 'La correspondance des temps'),
  ],
  'ne-expletif': [
    oqlf('22467/la-syntaxe/la-negation-et-la-restriction/constructions-avec-un-ne-expletif', 'Le ne explétif'),
  ],
  'a-ce-que': [
    oqlf('25221/la-syntaxe/le-complement-du-verbe/subordonnee-completive-introduite-par-que-a-ce-que-et-de-ce-que', 'Que, à ce que et de ce que'),
  ],
  'tout-le-monde': [
    oqlf('24121/la-grammaire/le-verbe/accord-du-verbe-avec-le-sujet/sujet-qui-comporte-un-indefini/accord-du-verbe-avec-tout-le-monde', 'Accord du verbe avec tout le monde'),
  ],
  // Pronouns
  'direct-pronouns': [tex('pro5', 'Direct object pronouns')],
  'indirect-pronouns': [tex('pro8', 'Indirect object pronouns')],
  y: [tex('pro6', 'The pronoun y')],
  en: [
    tex('pro7', 'The pronoun en'),
    oqlf('23513/la-grammaire/les-pronoms/pronoms-personnels/le-pronom-personnel-en', 'Le pronom en'),
  ],
  'pronoun-order': [tex('pro9', 'Order of object pronouns')],
  'qui-que': [tex('pror1', 'Relative pronouns qui and que')],
  ou: [
    tex('pror3', 'Relative pronouns dont, où and lequel'),
    oqlf('21461/la-grammaire/les-pronoms/pronoms-relatifs/ou-employe-comme-pronom-relatif-ou-adverbe', 'Où, pronom relatif ou adverbe'),
  ],
  dont: [
    tex('pror3', 'Relative pronouns dont, où and lequel'),
    oqlf('22904/la-grammaire/les-pronoms/pronoms-relatifs/le-pronom-relatif-dont', 'Le pronom relatif dont'),
  ],
  lequel: [
    tex('pror3', 'Relative pronouns dont, où and lequel'),
    oqlf('23508/la-grammaire/les-pronoms/pronoms-relatifs/le-pronom-relatif-lequel-et-les-formes-contractees-duquel-et-auquel', 'Lequel, duquel et auquel'),
  ],
  'lequel-question': [tex('int6', 'The interrogative pronoun lequel')],
  'ce-qui': [tex('pror2', 'Relative pronouns ce qui and ce que')],
  'ce-dont': [tex('pror3', 'Relative pronouns dont, ce dont, où and lequel')],
  // Sentences
  passive: [tex('tav1', 'Active and passive voice')],
  participle: [
    tex('vpp1', 'The present participle'),
    oqlf('22915/la-grammaire/le-verbe/modes/distinction-entre-le-participe-present-et-ladjectif-participe', 'Participe présent et adjectif participe'),
  ],
  gerund: [
    tex('vpp1', 'The present participle and the gérondif'),
    oqlf('24712/la-syntaxe/constructions-syntaxiques-boiteuses/logique-syntaxique-sujet-sous-entendu-du-participe-present', 'Le sujet du participe et du gérondif'),
  ],
  'verbal-adjective': [
    tex('adj9', 'Participles as adjectives'),
    oqlf('22915/la-grammaire/le-verbe/modes/distinction-entre-le-participe-present-et-ladjectif-participe', 'Participe présent et adjectif participe'),
  ],
  'reported-speech': [tex('tad1', 'Reported speech in the present')],
  'reported-questions': [
    tex('tad1', 'Reported speech in the present'),
    oqlf('23281/la-syntaxe/linterrogation/formules-interrogatives-ce-que-et-quest-ce-que', 'Ce que et qu’est-ce que'),
  ],
  'reported-past': [tex('tad2', 'Reported speech in the past')],
  'grace-a': [
    oqlf('22315/le-vocabulaire/nuances-semantiques/difference-entre-grace-a-et-a-cause-de', 'Grâce à et à cause de'),
  ],
  puisque: [
    oqlf('23501/la-syntaxe/les-conjonctions/emploi-de-parce-que-et-de-puisque', 'Parce que et puisque'),
  ],
  'si-bien-que': [tlfi('bien/adverbe', 'Bien: si bien que')],
  'au-point-que': [tlfi('point', 'Point: au point que, à tel point que')],
  'dautant-plus-que': [tlfi('autant', 'Autant: d’autant plus que')],
  'surtout-que': [tlfi('surtout/adverbe', 'Surtout que')],
  'au-cas-ou': [tlfi('cas', 'Cas: au cas où')],
  // Climbing
  // Numbers and days
  numbers: [
    academie('QDL057', 'Les nombres en toutes lettres'),
    oqlf('23494/la-typographie/nombres/ecriture-des-determinants-numeraux', 'Écriture des déterminants numéraux'),
  ],
  weekdays: [
    oqlf('22685/la-grammaire/le-nom/nombre-des-noms-dans-certains-emplois/cas-particuliers-du-nombre-du-nom/pluriel-des-jours-de-la-semaine-et-des-divisions-de-la-journee', 'Pluriel des jours de la semaine'),
    academie('DNP0163', 'Jours et mois: majuscule et pluriel'),
  ],
  'climbing-words': [
    {
      title: 'Terminologie de l’escalade',
      publisher: 'Fédération française de la montagne et de l’escalade',
      url: 'https://www.ffme.fr/wp-content/uploads/2024/03/Terminologie_Escalade_v5.pdf',
    },
  ],
  'climbing-slab': [oqlf('fiche-gdt/fiche/26558962/dalle', 'Dalle')],
  'climbing-corner': [oqlf('fiche-gdt/fiche/26559238/diedre', 'Dièdre')],
} as const satisfies Record<string, readonly [Source, ...Source[]]>;

export type FrenchTopic = keyof typeof frenchTopics;
