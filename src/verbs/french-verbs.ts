/** What cannot be worked out from the infinitive. Persons are in the usual order, from "je" to "ils". */
export interface IrregularForms {
  /** The six forms of the present, e.g. "vais vas va allons allez vont". */
  readonly present: string;
  /** The past participle in the masculine singular. */
  readonly participle: string;
  /** The first person of the passé simple, e.g. "allai", "pris", "fus" or "vins". */
  readonly past: string;
  /** What the endings of the future are added to. Otherwise the infinitive, without a final "e". */
  readonly future?: string;
  /** What the endings of the imperfect are added to. Otherwise "nous" in the present without "-ons". */
  readonly imperfect?: string;
  /** All six forms, or the stem for "je" and the one for "nous". Otherwise from the present. */
  readonly subjunctive?: string;
  /** "tu", "nous" and "vous". Otherwise from the present. */
  readonly imperative?: string;
  readonly presentParticiple?: string;
}

export interface FrenchVerb {
  readonly en: string;
  /** The verb that is used in the compound tenses. "both" is "être", or "avoir" with an object. */
  readonly auxiliary?: 'être' | 'both';
  /** Only used with "il", like "il pleut". */
  readonly impersonal?: true;
  readonly forms?: IrregularForms;
}

const prendre = (prefix = ''): IrregularForms => ({
  present: addPrefix(prefix, 'prends prends prend prenons prenez prennent'),
  participle: `${prefix}pris`,
  past: `${prefix}pris`,
});
const mettre = (prefix = ''): IrregularForms => ({
  present: addPrefix(prefix, 'mets mets met mettons mettez mettent'),
  participle: `${prefix}mis`,
  past: `${prefix}mis`,
});
const venir = (prefix: string): IrregularForms => ({
  present: addPrefix(prefix, 'iens iens ient enons enez iennent'),
  participle: `${prefix}enu`,
  past: `${prefix}ins`,
  future: `${prefix}iendr`,
});
/** "partir" has "pars" and "partons", and "dormir" has "dors" and "dormons". */
const partir = (short: string, long: string): IrregularForms => ({
  present: `${short}s ${short}s ${short}t ${long}ons ${long}ez ${long}ent`,
  participle: `${long}i`,
  past: `${long}is`,
});
const ouvrir = (stem: string): IrregularForms => ({
  present: `${stem}re ${stem}res ${stem}re ${stem}rons ${stem}rez ${stem}rent`,
  participle: `${stem}ert`,
  past: `${stem}ris`,
});
const peindre = (stem: string): IrregularForms => ({
  present: `${stem}ins ${stem}ins ${stem}int ${stem}ignons ${stem}ignez ${stem}ignent`,
  participle: `${stem}int`,
  past: `${stem}ignis`,
});
const conduire = (stem: string): IrregularForms => ({
  present: `${stem}s ${stem}s ${stem}t ${stem}sons ${stem}sez ${stem}sent`,
  participle: `${stem}t`,
  past: `${stem}sis`,
});

function addPrefix(prefix: string, forms: string): string {
  return forms.replaceAll(/\S+/g, (form) => prefix + form);
}

/**
 * The verbs in the app and other common ones. Without `forms` a verb is regular, and follows
 * "parler", "finir" or "attendre". Changes in the spelling, as in "nous mangeons", are worked out.
 */
export const frenchVerbs: Readonly<Record<string, FrenchVerb>> = {
  être: {
    en: 'to be',
    forms: {
      present: 'suis es est sommes êtes sont',
      participle: 'été',
      past: 'fus',
      future: 'ser',
      imperfect: 'ét',
      subjunctive: 'sois sois soit soyons soyez soient',
      imperative: 'sois soyons soyez',
      presentParticiple: 'étant',
    },
  },
  avoir: {
    en: 'to have',
    forms: {
      present: 'ai as a avons avez ont',
      participle: 'eu',
      past: 'eus',
      future: 'aur',
      subjunctive: 'aie aies ait ayons ayez aient',
      imperative: 'aie ayons ayez',
      presentParticiple: 'ayant',
    },
  },
  aller: {
    en: 'to go',
    auxiliary: 'être',
    forms: {
      present: 'vais vas va allons allez vont',
      participle: 'allé',
      past: 'allai',
      future: 'ir',
      subjunctive: 'aill all',
      imperative: 'va allons allez',
    },
  },
  faire: {
    en: 'to do, to make',
    forms: {
      present: 'fais fais fait faisons faites font',
      participle: 'fait',
      past: 'fis',
      future: 'fer',
      subjunctive: 'fass fass',
    },
  },

  acheter: { en: 'to buy' },
  adorer: { en: 'to love, to adore' },
  aider: { en: 'to help' },
  aimer: { en: 'to like, to love' },
  annoncer: { en: 'to announce' },
  appeler: { en: 'to call' },
  apporter: { en: 'to bring' },
  apprendre: { en: 'to learn', forms: prendre('ap') },
  'arrêter': { en: 'to stop' },
  arriver: { en: 'to arrive', auxiliary: 'être' },
  arroser: { en: 'to water' },
  "s'asseoir": {
    en: 'to sit down',
    forms: {
      present: 'assieds|assois assieds|assois assied|assoit asseyons|assoyons asseyez|assoyez asseyent|assoient',
      participle: 'assis',
      past: 'assis',
      future: 'assiér|assoir',
    },
  },
  atteindre: { en: 'to reach', forms: peindre('atte') },
  attendre: { en: 'to wait for' },
  attraper: { en: 'to catch' },
  se_baigner: { en: 'to bathe, to swim' },
  battre: {
    en: 'to beat',
    forms: { present: 'bats bats bat battons battez battent', participle: 'battu', past: 'battis' },
  },
  blesser: { en: 'to injure' },
  boire: {
    en: 'to drink',
    forms: { present: 'bois bois boit buvons buvez boivent', participle: 'bu', past: 'bus' },
  },
  bouillir: {
    en: 'to boil',
    forms: { present: 'bous bous bout bouillons bouillez bouillent', participle: 'bouilli', past: 'bouillis' },
  },
  briller: { en: 'to shine' },
  'brûler': { en: 'to burn' },
  cacher: { en: 'to hide' },
  casser: { en: 'to break' },
  changer: { en: 'to change' },
  chanter: { en: 'to sing' },
  chercher: { en: 'to look for' },
  choisir: { en: 'to choose' },
  commander: { en: 'to order' },
  commencer: { en: 'to begin' },
  comprendre: { en: 'to understand', forms: prendre('com') },
  compter: { en: 'to count' },
  conduire: { en: 'to drive', forms: conduire('condui') },
  'connaître': {
    en: 'to know a person or a place',
    forms: {
      present: 'connais connais connaît connaissons connaissez connaissent',
      participle: 'connu',
      past: 'connus',
    },
  },
  construire: { en: 'to build', forms: conduire('construi') },
  copier: { en: 'to copy' },
  se_coucher: { en: 'to go to bed' },
  couper: { en: 'to cut' },
  courir: {
    en: 'to run',
    forms: {
      present: 'cours cours court courons courez courent',
      participle: 'couru',
      past: 'courus',
      future: 'courr',
    },
  },
  craindre: { en: 'to fear', forms: peindre('cra') },
  croire: {
    en: 'to believe',
    forms: { present: 'crois crois croit croyons croyez croient', participle: 'cru', past: 'crus' },
  },
  cuisiner: { en: 'to cook' },
  danser: { en: 'to dance' },
  'découvrir': { en: 'to discover', forms: ouvrir('découv') },
  demander: { en: 'to ask' },
  'déranger': { en: 'to disturb' },
  descendre: { en: 'to go down', auxiliary: 'both' },
  devoir: {
    en: 'to have to, must',
    forms: {
      present: 'dois dois doit devons devez doivent',
      participle: 'dû',
      past: 'dus',
      future: 'devr',
    },
  },
  dire: {
    en: 'to say',
    forms: { present: 'dis dis dit disons dites disent', participle: 'dit', past: 'dis' },
  },
  donner: { en: 'to give' },
  dormir: { en: 'to sleep', forms: partir('dor', 'dorm') },
  douter: { en: 'to doubt' },
  'écouter': { en: 'to listen to' },
  'écrire': {
    en: 'to write',
    forms: { present: 'écris écris écrit écrivons écrivez écrivent', participle: 'écrit', past: 'écrivis' },
  },
  emporter: { en: 'to take away' },
  "s'endormir": { en: 'to fall asleep', forms: partir('endor', 'endorm') },
  'énerver': { en: 'to annoy' },
  entendre: { en: 'to hear' },
  entrer: { en: 'to enter', auxiliary: 'être' },
  envoyer: {
    en: 'to send',
    forms: {
      present: 'envoie envoies envoie envoyons envoyez envoient',
      participle: 'envoyé',
      past: 'envoyai',
      future: 'enverr',
    },
  },
  escalader: { en: 'to climb' },
  'espérer': { en: 'to hope' },
  essayer: { en: 'to try' },
  'éteindre': { en: 'to turn off', forms: peindre('éte') },
  'étudier': { en: 'to study' },
  excuser: { en: 'to excuse' },
  expliquer: { en: 'to explain' },
  exploser: { en: 'to explode' },
  falloir: {
    en: 'to be necessary',
    impersonal: true,
    forms: {
      present: '- - faut - - -',
      participle: 'fallu',
      past: 'fallus',
      future: 'faudr',
      imperfect: 'fall',
      subjunctive: 'faill faill',
    },
  },
  fatiguer: { en: 'to tire' },
  fermer: { en: 'to close' },
  finir: { en: 'to finish' },
  fondre: { en: 'to melt' },
  gagner: { en: 'to win, to earn' },
  goûter: { en: 'to taste' },
  grandir: { en: 'to grow' },
  grimper: { en: 'to climb' },
  "s'habiller": { en: 'to get dressed' },
  habiter: { en: 'to live somewhere' },
  jeter: { en: 'to throw' },
  jouer: { en: 'to play' },
  laisser: { en: 'to leave, to let' },
  laver: { en: 'to wash' },
  se_lever: { en: 'to get up' },
  lire: {
    en: 'to read',
    forms: { present: 'lis lis lit lisons lisez lisent', participle: 'lu', past: 'lus' },
  },
  manger: { en: 'to eat' },
  manquer: { en: 'to miss, to lack' },
  marcher: { en: 'to walk' },
  mettre: { en: 'to put', forms: mettre() },
  monter: { en: 'to go up', auxiliary: 'both' },
  montrer: { en: 'to show' },
  mourir: {
    en: 'to die',
    auxiliary: 'être',
    forms: {
      present: 'meurs meurs meurt mourons mourez meurent',
      participle: 'mort',
      past: 'mourus',
      future: 'mourr',
    },
  },
  nager: { en: 'to swim' },
  'naître': {
    en: 'to be born',
    auxiliary: 'être',
    forms: { present: 'nais nais naît naissons naissez naissent', participle: 'né', past: 'naquis' },
  },
  neiger: { en: 'to snow', impersonal: true },
  nettoyer: { en: 'to clean' },
  nourrir: { en: 'to feed' },
  offrir: { en: 'to offer, to give', forms: ouvrir('off') },
  oublier: { en: 'to forget' },
  ouvrir: { en: 'to open', forms: ouvrir('ouv') },
  parler: { en: 'to speak' },
  partager: { en: 'to share' },
  partir: { en: 'to leave', auxiliary: 'être', forms: partir('par', 'part') },
  passer: { en: 'to pass, to spend', auxiliary: 'both' },
  payer: { en: 'to pay' },
  peindre: { en: 'to paint', forms: peindre('pe') },
  penser: { en: 'to think' },
  perdre: { en: 'to lose' },
  plaire: {
    en: 'to please',
    forms: { present: 'plais plais plaît plaisons plaisez plaisent', participle: 'plu', past: 'plus' },
  },
  pleuvoir: {
    en: 'to rain',
    impersonal: true,
    forms: {
      present: '- - pleut - - -',
      participle: 'plu',
      past: 'plus',
      future: 'pleuvr',
      imperfect: 'pleuv',
      subjunctive: 'pleuv pleuv',
      presentParticiple: 'pleuvant',
    },
  },
  porter: { en: 'to carry, to wear' },
  poser: { en: 'to put down' },
  pouvoir: {
    en: 'to be able to, can',
    forms: {
      present: 'peux|puis peux peut pouvons pouvez peuvent',
      participle: 'pu',
      past: 'pus',
      future: 'pourr',
      subjunctive: 'puiss puiss',
      imperative: '- - -',
    },
  },
  'préférer': { en: 'to prefer' },
  prendre: { en: 'to take', forms: prendre() },
  'prêter': { en: 'to lend' },
  'prévenir': { en: 'to warn', forms: venir('prév') },
  se_promener: { en: 'to go for a walk' },
  promettre: { en: 'to promise', forms: mettre('pro') },
  quitter: { en: 'to leave a person or a place' },
  rater: { en: 'to miss, to fail' },
  recevoir: {
    en: 'to receive',
    forms: {
      present: 'reçois reçois reçoit recevons recevez reçoivent',
      participle: 'reçu',
      past: 'reçus',
      future: 'recevr',
    },
  },
  recommencer: { en: 'to start again' },
  regarder: { en: 'to look at, to watch' },
  relier: { en: 'to connect' },
  remplir: { en: 'to fill' },
  rencontrer: { en: 'to meet' },
  rendre: { en: 'to give back' },
  rentrer: { en: 'to go home', auxiliary: 'both' },
  'réparer': { en: 'to repair' },
  'répéter': { en: 'to repeat' },
  'répondre': { en: 'to answer' },
  rester: { en: 'to stay', auxiliary: 'être' },
  retenir: { en: 'to hold back, to remember', forms: venir('ret') },
  retourner: { en: 'to go back', auxiliary: 'both' },
  'réussir': { en: 'to succeed' },
  se_réveiller: { en: 'to wake up' },
  revenir: { en: 'to come back', auxiliary: 'être', forms: venir('rev') },
  rire: {
    en: 'to laugh',
    forms: { present: 'ris ris rit rions riez rient', participle: 'ri', past: 'ris' },
  },
  sauter: { en: 'to jump' },
  savoir: {
    en: 'to know something',
    forms: {
      present: 'sais sais sait savons savez savent',
      participle: 'su',
      past: 'sus',
      future: 'saur',
      subjunctive: 'sach sach',
      imperative: 'sache sachons sachez',
      presentParticiple: 'sachant',
    },
  },
  sentir: { en: 'to feel, to smell', forms: partir('sen', 'sent') },
  servir: { en: 'to serve', forms: partir('ser', 'serv') },
  sonner: { en: 'to ring' },
  sortir: { en: 'to go out', auxiliary: 'both', forms: partir('sor', 'sort') },
  soupirer: { en: 'to sigh' },
  se_souvenir: { en: 'to remember', forms: venir('souv') },
  suivre: {
    en: 'to follow',
    forms: { present: 'suis suis suit suivons suivez suivent', participle: 'suivi', past: 'suivis' },
  },
  tenir: { en: 'to hold', forms: venir('t') },
  tomber: { en: 'to fall', auxiliary: 'être' },
  toucher: { en: 'to touch' },
  travailler: { en: 'to work' },
  traverser: { en: 'to cross' },
  trouver: { en: 'to find' },
  utiliser: { en: 'to use' },
  valoir: {
    en: 'to be worth',
    forms: {
      present: 'vaux vaux vaut valons valez valent',
      participle: 'valu',
      past: 'valus',
      future: 'vaudr',
      subjunctive: 'vaill val',
    },
  },
  veiller: { en: 'to stay awake, to watch over' },
  vendre: { en: 'to sell' },
  venir: { en: 'to come', auxiliary: 'être', forms: venir('v') },
  vivre: {
    en: 'to live',
    forms: { present: 'vis vis vit vivons vivez vivent', participle: 'vécu', past: 'vécus' },
  },
  voir: {
    en: 'to see',
    forms: {
      present: 'vois vois voit voyons voyez voient',
      participle: 'vu',
      past: 'vis',
      future: 'verr',
    },
  },
  voler: { en: 'to fly, to steal' },
  vouloir: {
    en: 'to want',
    forms: {
      present: 'veux veux veut voulons voulez veulent',
      participle: 'voulu',
      past: 'voulus',
      future: 'voudr',
      subjunctive: 'veuill voul',
      imperative: 'veuille|veux veuillons|voulons veuillez|voulez',
    },
  },
};
