import type { WordId } from '../../vocabulary';
import type { NorwegianSentences } from './sentence';

export const norwegianSentences: Readonly<Record<WordId, NorwegianSentences>> = {
  // Neighbourhood
  quartier: {
    simple: ['Jeg liker [dette nabolaget|det her nabolaget].'],
    inflected: ['preteritum', 'Nabolaget var [stille|rolig].'],
  },
  maison: {
    simple: ['Huset er stort.'],
    inflected: ['preteritum', 'De solgte huset.'],
  },
  supermarche: {
    simple: ['Supermarkedet er åpent.'],
    inflected: ['preteritum', 'Hun [dro|gikk] [til|på] supermarkedet.'],
  },
  cafe: {
    simple: ['Kafeen er ved siden av skolen.', 'Kafeen ligger ved siden av skolen.'],
    inflected: ['preteritum', 'Han ventet [foran|utenfor] kafeen.'],
  },
  ecole: {
    simple: ['Skolen er stengt i dag.', 'I dag er skolen stengt.'],
    inflected: ['preteritum', 'Barna [gikk|dro] [på|til] skolen.'],
  },
  eglise: {
    simple: ['[Kirken|Kirka] er [veldig|svært] gammel.'],
    inflected: ['framtid', 'De [skal|kommer til å] besøke [kirken|kirka].'],
  },
  immeuble: {
    simple: ['[Boligblokka|Boligblokken] er høy.'],
    inflected: ['preteritum', 'Hun [bodde|pleide å bo] i denne [boligblokka|boligblokken].'],
  },
  mairie: {
    simple: ['Rådhuset er til venstre.', 'Rådhuset ligger til venstre.'],
    inflected: ['preteritum', 'De giftet seg [på|i] rådhuset.'],
  },
  'maison-bleue': {
    simple: ['Det blå huset er lite.'],
    inflected: ['kondisjonalis', 'Jeg ville [kjøpt|kjøpe|ha kjøpt] det blå huset.'],
  },
  'maison-jaune': {
    simple: ['Jeg foretrekker det gule huset.', 'Jeg liker det gule huset best.'],
    inflected: ['preteritum', 'De bygde det gule huset.', 'De bygget det gule huset.'],
  },
  'maison-rouge': {
    simple: ['Det røde huset er [nær|i nærheten av|ved] [elva|elven].', 'Det røde huset ligger [nær|i nærheten av|ved] [elva|elven].'],
    inflected: ['preteritum', 'Det røde huset var hvitt før.', 'Det røde huset pleide å være hvitt.'],
  },
  pharmacie: {
    simple: ['Jeg [leter|ser] etter apoteket.'],
    inflected: ['preteritum', 'Han fant apoteket.'],
  },
  parking: {
    simple: ['Parkeringsplassen er full.'],
    inflected: ['framtid', 'Parkeringsplassen [kommer til å være|vil være|blir] tom.'],
  },
  'passage-pieton': {
    simple: ['Jeg venter ved gangfeltet.'],
    inflected: ['preteritum', 'Hun brukte gangfeltet.'],
  },
  pont: {
    simple: ['Båten er under [brua|bruen].'],
    inflected: ['preteritum', 'Vi [krysset|kryssa] [brua|bruen].', 'Vi gikk over [brua|bruen].'],
  },
  'rond-point': {
    simple: ['[Rundkjøringen|Rundkjøringa] er stor.'],
    inflected: ['framtid', 'Han [skal|kommer til å] svinge i [rundkjøringen|rundkjøringa].'],
  },
  rue: {
    simple: ['[Gata|Gaten] er lang.'],
    inflected: ['preteritum', 'Barna [krysset|kryssa] [gata|gaten].', 'Barna gikk over [gata|gaten].'],
  },
  trottoir: {
    simple: ['Hun går på fortauet.'],
    inflected: ['preteritum', 'Fortauet var vått.'],
  },
  'arret-de-bus': {
    simple: ['Hvor er bussholdeplassen?'],
    inflected: ['preteritum', 'Vi ventet på bussholdeplassen.'],
  },
  banc: {
    simple: ['Han sitter på benken.'],
    inflected: ['preteritum', 'Hun satte seg på benken.'],
  },
  bateau: {
    simple: ['Båten er på [elva|elven].'],
    inflected: ['preteritum', 'Båten [dro|gikk|reiste] i [morges|dag tidlig].'],
  },
  'boite-aux-lettres': {
    simple: ['[Postkassen|Postkassa] er gul.'],
    inflected: ['preteritum', 'Jeg [åpnet|åpna] [postkassen|postkassa].'],
  },
  bus: {
    simple: ['Bussen er [forsinket|forsinka|sen].'],
    inflected: ['preteritum', 'Han mistet bussen.', 'Han rakk ikke bussen.'],
  },
  'feu-tricolore': {
    simple: ['Trafikklyset er rødt.'],
    inflected: ['preteritum', 'Trafikklyset ble grønt.'],
  },
  fontaine: {
    simple: ['Fontenen er [vakker|fin|pen].'],
    inflected: ['framtid', 'De [skal|kommer til å] reparere fontenen.'],
  },
  lampadaire: {
    simple: ['[Gatelykta|Gatelykten] er ødelagt.', '[Gatelykta|Gatelykten] virker ikke.'],
    inflected: ['preteritum', '[Gatelykta|Gatelykten] lyste opp [gata|gaten].'],
  },
  poubelle: {
    simple: ['[Søppelbøtta|Søppelbøtten] er full.'],
    inflected: ['preteritum', 'Jeg tømte [søppelbøtta|søppelbøtten].'],
  },
  velo: {
    simple: ['Sykkelen min er rød.', 'Min sykkel er rød.'],
    inflected: ['preteritum', 'Hun lærte å sykle.', 'Hun lærte seg å sykle.'],
  },
  voiture: {
    simple: ['Bilen er blå.'],
    inflected: ['preteritum', 'Bilen [stoppet|stoppa|stanset].'],
  },
  arbre: {
    simple: ['Fuglen er i treet.', 'Fuglen sitter i treet.'],
    inflected: ['preteritum', 'Katten [klatret|klatra] opp i treet.'],
  },
  balancoire: {
    simple: ['[Jenta|Jenten] er på [huska|husken].', '[Jenta|Jenten] sitter på [huska|husken].'],
    inflected: ['preteritum', 'Barnet [lekte|huska|husket] på [huska|husken].'],
  },
  canard: {
    simple: ['[Anda|Anden] svømmer.'],
    inflected: ['preteritum', 'Endene spiste brødet.', 'Endene åt brødet.'],
  },
  chien: {
    simple: ['Hunden er sulten.'],
    inflected: ['preteritum', 'Hunden løp i parken.'],
  },
  etang: {
    simple: ['Endene er på dammen.'],
    inflected: ['preteritum', 'Dammen var [frossen|frosset].'],
  },
  fleurs: {
    simple: ['Blomstene er røde.'],
    inflected: ['preteritum', 'Han kjøpte blomster til moren sin.', 'Han kjøpte blomster til mora si.'],
  },
  parc: {
    simple: ['Barna leker i parken.'],
    inflected: [
      'kondisjonalis',
      'Jeg [skulle gjerne gått|skulle gjerne dratt|ville gjerne gå|ville gjerne dra|vil gjerne gå|vil gjerne dra] [i|til] parken.',
    ],
  },
  petanque: {
    simple: ['De spiller petanque.'],
    inflected: ['preteritum', 'Bestefaren min [pleide å spille|spilte] petanque.'],
  },
  riviere: {
    simple: ['[Elva|Elven] er kald.'],
    inflected: ['preteritum', 'Han [svømte|bada|badet] i [elva|elven].'],
  },
  toboggan: {
    simple: ['Gutten er på [sklia|sklien].'],
    inflected: ['preteritum', 'Barnet falt av [sklia|sklien].'],
  },
  bebe: {
    simple: ['Babyen sover.'],
    inflected: ['preteritum', 'Babyen gråt hele [natta|natten].'],
  },
  facteur: {
    simple: ['Postbudet har et brev.'],
    inflected: ['preteritum', 'Postbudet kom i [morges|dag tidlig].'],
  },
  femme: {
    simple: ['[Kvinnen|Kvinna] leser [ei|en] bok.'],
    inflected: ['preteritum', '[Kvinnen|Kvinna] gikk ut.'],
  },
  fille: {
    simple: ['[Jenta|Jenten] synger.'],
    inflected: ['preteritum', '[Jenta|Jenten] kom [sent|for sent].'],
  },
  garcon: {
    simple: ['Gutten leker med en ball.'],
    inflected: ['preteritum', 'Guttene mistet ballen.'],
  },
  'grand-mere': {
    simple: [
      'Bestemora mi er sytti år.',
      'Bestemoren min er sytti år.',
      'Bestemora mi er sytti år gammel.',
      'Bestemoren min er sytti år gammel.',
    ],
    inflected: ['preteritum', 'Bestemora mi [lagde|laget|bakte] [ei|en] kake.', 'Bestemoren min [lagde|laget|bakte] [ei|en] kake.'],
  },
  'grand-pere': {
    simple: ['Bestefaren min bor i Lyon.'],
    inflected: ['preteritum', 'Bestefaren min ble født i Frankrike.'],
  },
  homme: {
    simple: ['Mannen drikker en kaffe.', 'Mannen drikker kaffe.'],
    inflected: ['preteritum', 'Mannen tok toget.'],
  },
  policiere: {
    simple: ['Politibetjenten hjelper mannen.'],
    inflected: ['preteritum', 'Politibetjenten [stoppet|stoppa|stanset] bilen.'],
  },

  // House
  cuisine: {
    simple: ['Hun er på kjøkkenet.'],
    inflected: ['presens perfektum', 'Vi [har malt|malte] kjøkkenet.'],
  },
  salon: {
    simple: ['[Stua|Stuen] er lys.'],
    inflected: ['preteritum', 'De [danset|dansa] i [stua|stuen].'],
  },
  chambre: {
    simple: ['Soverommet mitt er lite.'],
    inflected: ['framtid', 'Jeg [skal|kommer til å] rydde soverommet mitt i morgen.', 'I morgen skal jeg rydde soverommet mitt.'],
  },
  'salle-de-bains': {
    simple: ['Badet er rent.'],
    inflected: ['preteritum', 'Han [vasket|vaska] badet.'],
  },
  cave: {
    simple: ['Kjelleren er mørk.'],
    inflected: ['preteritum', 'Han gikk ned i kjelleren.'],
  },
  bouteille: {
    simple: ['[Flasken|Flaska] er tom.'],
    inflected: ['preteritum', 'Hun [åpnet|åpna] [flasken|flaska].'],
  },
  casserole: {
    simple: ['Kasserollen er varm.'],
    inflected: ['preteritum', 'Jeg [vasket|vaska] kasserollen.'],
  },
  chaise: {
    simple: ['Katten er under stolen.', 'Katten sitter under stolen.'],
    inflected: ['preteritum', 'Stolen [gikk i stykker|knakk|brakk].'],
  },
  cuisiniere: {
    simple: ['Komfyren er varm.'],
    inflected: ['preteritum', 'Han [slo|skrudde] av komfyren.'],
  },
  evier: {
    simple: ['Koppen er i oppvaskkummen.', 'Koppen står i oppvaskkummen.'],
    inflected: ['preteritum', 'Hun [satte|la] glassene i oppvaskkummen.'],
  },
  fenetre: {
    simple: ['Vinduet er åpent.'],
    inflected: ['preteritum', 'Jeg [lukket|lukka] vinduet.'],
  },
  horloge: {
    simple: ['[Klokka|Klokken] er rund.'],
    inflected: ['preteritum', '[Klokka|Klokken] [stoppet|stoppa|stanset].'],
  },
  refrigerateur: {
    simple: ['[Melka|Melken] er i kjøleskapet.', '[Melka|Melken] står i kjøleskapet.'],
    inflected: ['preteritum', 'Hun glemte å lukke kjøleskapet.'],
  },
  table: {
    simple: ['[Boka|Boken] er på bordet.', '[Boka|Boken] ligger på bordet.'],
    inflected: ['preteritum', 'Han [dekket|dekka|dekte] bordet.'],
  },
  tasse: {
    simple: ['Koppen er full.'],
    inflected: ['preteritum', 'Hun drakk en kopp te.'],
  },
  bibliotheque: {
    simple: ['[Bokhylla|Bokhyllen] er full av bøker.'],
    inflected: ['framtid', 'Jeg [skal|kommer til å] kjøpe [ei|en] bokhylle.'],
  },
  canape: {
    simple: ['Katten er på sofaen.', 'Katten ligger på sofaen.'],
    inflected: ['preteritum', 'Jeg sov på sofaen.'],
  },
  chat: {
    simple: ['Katten er svart.'],
    inflected: ['preteritum', 'Katten drakk [melka|melken].'],
  },
  lampe: {
    simple: ['[Lampen|Lampa] er på bordet.', '[Lampen|Lampa] står på bordet.'],
    inflected: ['preteritum', 'Hun [slo|skrudde] på [lampen|lampa].', 'Hun tente [lampen|lampa].'],
  },
  plante: {
    simple: ['[Planten|Planta] er grønn.'],
    inflected: ['preteritum', 'Jeg [vannet|vanna] [planten|planta].'],
  },
  tableau: {
    simple: ['Jeg liker dette maleriet.'],
    inflected: ['preteritum', 'Han solgte maleriet.'],
  },
  tapis: {
    simple: ['Teppet er mykt.'],
    inflected: ['preteritum', 'Hunden sov på teppet.'],
  },
  television: {
    simple: ['Jeg ser på tv.'],
    inflected: ['preteritum', 'Vi så på tv.'],
  },
  armoire: {
    simple: ['Kjolen er i klesskapet.', 'Kjolen henger i klesskapet.'],
    inflected: ['preteritum', 'Katten gjemte seg i klesskapet.'],
  },
  couette: {
    simple: ['[Dyna|Dynen] er varm.'],
    inflected: ['presens perfektum', 'Jeg [har kjøpt|kjøpte] [ei|en] ny dyne.'],
  },
  etagere: {
    simple: ['Vasen er på [hylla|hyllen].', 'Vasen står på [hylla|hyllen].'],
    inflected: ['preteritum', 'Han [satte|la] bøkene på [hylla|hyllen].'],
  },
  lit: {
    simple: ['[Senga|Sengen] er [god|komfortabel|behagelig].'],
    inflected: ['preteritum', 'Hun redde opp [senga|sengen].', 'Hun redde [senga|sengen].'],
  },
  livres: {
    simple: ['Bøkene er gamle.'],
    inflected: ['presens perfektum', 'Han [har lest|leste] to bøker.'],
  },
  oreiller: {
    simple: ['[Puta|Puten] er hvit.'],
    inflected: ['framtid', 'Jeg [kommer til å|vil] trenge [ei|en] pute.'],
  },
  reveil: {
    simple: ['[Vekkerklokka|Vekkerklokken] er på nattbordet.', '[Vekkerklokka|Vekkerklokken] står på nattbordet.'],
    inflected: ['preteritum', '[Vekkerklokka|Vekkerklokken] ringte klokka sju.', '[Vekkerklokka|Vekkerklokken] ringte klokken sju.'],
  },
  rideaux: {
    simple: ['Gardinene er grønne.'],
    inflected: ['preteritum', 'Hun [trakk|dro] fra gardinene.', 'Hun åpnet gardinene.'],
  },
  'table-de-chevet': {
    simple: ['Det er [en|ei] lampe på nattbordet.', 'Det står [en|ei] lampe på nattbordet.'],
    inflected: ['preteritum', 'Brillene mine [var|lå] på nattbordet.'],
  },
  vase: {
    simple: ['Vasen er tom.'],
    inflected: ['preteritum', 'Katten knuste vasen.'],
  },
  baignoire: {
    simple: ['Badekaret er blått.'],
    inflected: ['preteritum', 'Han fylte badekaret.'],
  },
  'brosse-a-dents': {
    simple: ['Hvor er tannbørsten min?'],
    inflected: ['presens perfektum', 'Jeg [har glemt|glemte] tannbørsten min.'],
  },
  lavabo: {
    simple: ['Vasken er ren.'],
    inflected: ['preteritum', 'Vasken var tett.'],
  },
  miroir: {
    simple: ['Speilet er over vasken.', 'Speilet henger over vasken.'],
    inflected: ['preteritum', 'Hun så seg i speilet.', 'Hun så på seg selv i speilet.'],
  },
  'papier-toilette': {
    simple: ['Det er ikke mer toalettpapir.', 'Det er tomt for toalettpapir.'],
    inflected: ['preteritum', 'Hun kjøpte toalettpapir.'],
  },
  robinet: {
    simple: ['[Krana|Kranen] lekker.'],
    inflected: ['preteritum', 'Han [skrudde|stengte] av [krana|kranen].'],
  },
  savon: {
    simple: ['[Såpa|Såpen] lukter godt.'],
    inflected: ['preteritum', 'Jeg [vasket|vaska] hendene med såpe.'],
  },
  serviette: {
    simple: ['Håndkleet er tørt.'],
    inflected: ['framtid', 'Håndklærne [kommer til å være|vil være|blir|er] tørre i morgen.'],
  },
  toilettes: {
    simple: ['Hvor er toalettene?', 'Hvor er toalettet?'],
    inflected: ['preteritum', 'Hun [vasket|vaska] toalettet.'],
  },
  'boule-a-facettes': {
    simple: ['[Diskokula|Diskokulen] [snurrer|går rundt|roterer].'],
    inflected: ['preteritum', '[Diskokula|Diskokulen] [glitret|glitra|skinte].'],
  },
  bouton: {
    simple: ['Knappen er rød.'],
    inflected: ['preteritum', 'Roboten [trykket|trykka|trykte] på knappen.'],
  },
  'canon-laser': {
    simple: ['Laserkanonen er farlig.'],
    inflected: ['preteritum', 'De bygde en laserkanon.', 'De bygget en laserkanon.'],
  },
  cible: {
    simple: ['Blinken er langt unna.', 'Blinken er langt borte.'],
    inflected: ['preteritum', 'Hun traff blinken.'],
  },
  escalier: {
    simple: ['[Trappa|Trappen] er bratt.'],
    inflected: ['preteritum', 'Han falt ned [trappa|trappen].'],
  },
  etabli: {
    simple: ['Verktøyet er på arbeidsbenken.', 'Verktøyet ligger på arbeidsbenken.'],
    inflected: ['preteritum', 'Han [jobbet|jobba|arbeidet] ved arbeidsbenken sin.'],
  },
  hologramme: {
    simple: ['Hologrammet er blått.'],
    inflected: ['preteritum', 'Hologrammet forsvant.'],
  },
  'imprimante-laser': {
    simple: ['Laserskriveren er ødelagt.', 'Laserskriveren virker ikke.'],
    inflected: ['presens perfektum', 'Hun [har reparert|reparerte] laserskriveren.'],
  },
  'lunettes-de-protection': {
    simple: ['Han har på seg vernebriller.', 'Han bruker vernebriller.'],
    inflected: ['preteritum', 'Jeg tok på meg vernebrillene mine.', 'Jeg tok på meg vernebrillene.'],
  },
  'pointeur-laser': {
    simple: ['Katten elsker laserpekeren.'],
    inflected: ['presens perfektum', 'Hun [har mistet|mistet] laserpekeren sin.'],
  },
  prisme: {
    simple: ['Prismet er [av|laget av|lagd av] glass.'],
    inflected: ['preteritum', 'Jeg fant et prisme i kjelleren.'],
  },
  'rayon-laser': {
    simple: ['Laserstrålen er grønn.'],
    inflected: ['kondisjonalis', 'En laserstråle ville [vært|være|ha vært] raskere.'],
  },
  robot: {
    simple: ['Roboten danser.'],
    inflected: ['framtid', 'En dag [kommer roboten til å|vil roboten|skal roboten] snakke fransk.'],
  },
  'sabre-laser': {
    simple: ['Jeg vil ha et lyssverd.'],
    inflected: ['kondisjonalis', 'Jeg [ville gjerne ha|skulle gjerne hatt|vil gjerne ha] et lyssverd.'],
  },

  // Supermarket
  boissons: {
    simple: ['Drikkevarene er kalde.'],
    inflected: ['preteritum', 'Han betalte for drikkevarene.'],
  },
  boucherie: {
    simple: ['Slakterbutikken er åpen.'],
    inflected: ['preteritum', 'Hun gikk inn i slakterbutikken.'],
  },
  boulangerie: {
    simple: ['Bakeriet lukter godt.', 'Det lukter godt i bakeriet.', 'Det lukter godt av bakeriet.'],
    inflected: ['preteritum', 'Bakeriet var stengt på mandager.'],
  },
  caisse: {
    simple: ['Det er ti personer [i|ved] [kassa|kassen].', 'Det står ti personer [i|ved] [kassa|kassen].'],
    inflected: ['preteritum', 'Vi ventet [i|ved] [kassa|kassen].'],
  },
  cremerie: {
    simple: ['Osten er i [meieriavdelingen|meieriavdelinga].', 'Osten ligger i [meieriavdelingen|meieriavdelinga].'],
    inflected: ['preteritum', 'Hun [stoppet|stoppa|stanset] ved [meieriavdelingen|meieriavdelinga].'],
  },
  epicerie: {
    simple: ['Matbutikken er liten.'],
    inflected: [
      'framtid',
      'Matbutikken [skal|kommer til å] åpne klokka ni.',
      'Matbutikken [skal|kommer til å] åpne klokken ni.',
      'Matbutikken åpner [klokka|klokken] ni.',
    ],
  },
  'fruits-et-legumes': {
    simple: ['Jeg spiser frukt og grønnsaker.'],
    inflected: ['preteritum', 'De [solgte|pleide å selge] frukt og grønnsaker.'],
  },
  poissonnerie: {
    simple: ['Fiskebutikken er ved siden av slakterbutikken.', 'Fiskebutikken ligger ved siden av slakterbutikken.'],
    inflected: ['framtid', 'Fiskebutikken [skal|kommer til å] stenge.'],
  },
  aubergine: {
    simple: ['Auberginen er lilla.'],
    inflected: ['preteritum', 'Jeg [stekte|kokte|lagde] auberginene.'],
  },
  balance: {
    simple: ['[Vekta|Vekten] er på bordet.', '[Vekta|Vekten] står på bordet.'],
    inflected: ['preteritum', 'Hun la eplene på [vekta|vekten].'],
  },
  banane: {
    simple: ['Bananen er gul.'],
    inflected: ['preteritum', 'Han spiste tre bananer.'],
  },
  carotte: {
    simple: ['[Gulrota|Gulroten] er oransje.'],
    inflected: ['preteritum', 'Hun [kuttet|kutta|skar opp|skar] gulrøttene.'],
  },
  citron: {
    simple: ['Sitronen er sur.'],
    inflected: ['preteritum', 'Vi [presset|pressa] to sitroner.'],
  },
  fraises: {
    simple: ['Jeg elsker jordbær.'],
    inflected: ['kondisjonalis', 'Hun [ville gjerne ha|skulle gjerne hatt|vil gjerne ha] [noen jordbær|jordbær|litt jordbær].'],
  },
  orange: {
    simple: ['Appelsinen er søt.'],
    inflected: ['preteritum', 'Han skrelte en appelsin.'],
  },
  poireau: {
    simple: ['Jeg kjøper en purre.'],
    inflected: ['preteritum', 'Jeg [hadde|tilsatte] purrene i [suppen|suppa].', 'Jeg [hadde|tilsatte] purren i [suppen|suppa].'],
  },
  pomme: {
    simple: ['Eplet er rødt.'],
    inflected: ['preteritum', 'Hun [plukket|plukka] eplene.'],
  },
  'pomme-de-terre': {
    simple: ['[Poteten|Poteta] er varm.'],
    inflected: ['preteritum', 'Han skrelte potetene.'],
  },
  raisin: {
    simple: ['Druene er søte.'],
    inflected: ['preteritum', 'Barna spiste [alle druene|opp alle druene|opp druene].'],
  },
  salade: {
    simple: ['Salaten er fersk.'],
    inflected: ['preteritum', 'Jeg [vasket|vaska|skylte] salaten.'],
  },
  tomate: {
    simple: ['Tomatene er modne.'],
    inflected: ['framtid', 'Hun [skal|kommer til å] [kutte|skjære opp|skjære] tomatene.'],
  },
  baguette: {
    simple: ['Bagetten er fortsatt varm.', 'Bagetten er ennå varm.', 'Bagetten er fremdeles varm.'],
    inflected: ['preteritum', 'Han kjøpte to bagetter.'],
  },
  boulanger: {
    simple: ['Bakeren [baker|lager] brød.'],
    inflected: ['preteritum', 'Bakeren [sto|stod] tidlig opp.', 'Bakeren [sto|stod] opp tidlig.'],
  },
  croissant: {
    simple: ['Jeg spiser en croissant hver morgen.', 'Hver morgen spiser jeg en croissant.'],
    inflected: ['preteritum', 'Han brente croissantene.', 'Han svidde croissantene.'],
  },
  eclair: {
    simple: ['Eclairen [er|smaker] [deilig|nydelig|kjempegod].'],
    inflected: ['preteritum', 'De delte en eclair.'],
  },
  macarons: {
    simple: ['Macaronene er små.'],
    inflected: ['preteritum', 'Hun [ga|gav] meg noen macaroner.', 'Hun [ga|gav] meg macaroner.'],
  },
  'pain-au-chocolat': {
    simple: ['Han vil ha en sjokoladecroissant.'],
    inflected: ['preteritum', 'Vi spiste tre sjokoladecroissanter.'],
  },
  'pain-de-campagne': {
    simple: ['Landbrødet er stort.'],
    inflected: ['preteritum', 'Jeg skar opp landbrødet.', 'Jeg skar landbrødet i skiver.'],
  },
  'tarte-aux-pommes': {
    simple: ['Jeg lager [en|ei] epleterte.', 'Jeg baker [en|ei] epleterte.'],
    inflected: ['preteritum', 'Moren min [lagde|laget|bakte] [en|ei] epleterte.', 'Mora mi [lagde|laget|bakte] [en|ei] epleterte.'],
  },
  beurre: {
    simple: ['Smøret er mykt.'],
    inflected: ['preteritum', 'Smøret [smeltet|smelta].'],
  },
  camembert: {
    simple: ['Camemberten lukter sterkt.'],
    inflected: ['preteritum', 'Vi smakte på camemberten.'],
  },
  comte: {
    simple: ['Jeg foretrekker comté.', 'Jeg liker comté best.'],
    inflected: ['preteritum', 'Hun skar opp comtéen.', 'Hun skar comtéen.'],
  },
  'creme-fraiche': {
    simple: ['Crème fraîchen er i kjøleskapet.', 'Crème fraîchen står i kjøleskapet.'],
    inflected: ['preteritum', 'Jeg [hadde i|tilsatte] litt crème fraîche.'],
  },
  lait: {
    simple: ['Hun drikker melk.'],
    inflected: ['preteritum', 'Han sølte [melka|melken].', 'Han sølte melk.'],
  },
  oeufs: {
    simple: ['Jeg kjøper tolv egg.'],
    inflected: ['preteritum', 'Hun knuste eggene.', 'Hun knekte eggene.'],
  },
  roquefort: {
    simple: ['Roquefort er en ost.'],
    inflected: ['preteritum', 'De elsket roqueforten.', 'De elska roqueforten.'],
  },
  yaourt: {
    simple: ['Jeg spiser en yoghurt hver dag.', 'Jeg spiser yoghurt hver dag.', 'Hver dag spiser jeg yoghurt.'],
    inflected: ['preteritum', 'Han spiste en yoghurt.', 'Han spiste yoghurt.'],
  },
  bouchere: {
    simple: ['Slakteren har på seg forkleet sitt.', 'Slakteren har på seg forkleet.'],
    inflected: ['preteritum', 'Slakteren [kvesset|kvessa|slipte] kniven sin.'],
  },
  jambon: {
    simple: ['Jeg vil ha to skiver skinke.'],
    inflected: ['preteritum', 'Jeg [lagde|laget] [en|ei] skive med skinke.', 'Jeg [lagde|laget] et smørbrød med skinke.'],
  },
  pate: {
    simple: ['Posteien er [veldig|svært] god.'],
    inflected: ['preteritum', 'Katten spiste posteien.', 'Katten spiste opp posteien.'],
  },
  'poulet-roti': {
    simple: ['Den stekte kyllingen er varm.'],
    inflected: ['kondisjonalis', 'Jeg ville [spist|spise|ha spist] en hel stekt kylling.'],
  },
  saucisses: {
    simple: ['Pølsene er lange.'],
    inflected: ['preteritum', 'Vi [grillet|grilla] pølsene.'],
  },
  saucisson: {
    simple: ['Han skjærer opp [spekepølsa|spekepølsen].', 'Han skjærer [spekepølsa|spekepølsen].'],
    inflected: ['preteritum', 'Han solgte oss [ei|en] spekepølse.'],
  },
  steak: {
    simple: ['Biffen er [blodig|råstekt|lettstekt].'],
    inflected: ['preteritum', 'Hun bestilte en biff.'],
  },
  crabe: {
    simple: ['[Krabben|Krabba] er rød.'],
    inflected: ['preteritum', '[Krabben|Krabba] [kløp|klypte] meg i fingeren.'],
  },
  crevettes: {
    simple: ['Rekene er [rosa|lyserøde].'],
    inflected: ['preteritum', 'Jeg [pillet|pilla|renset|rensa] rekene.'],
  },
  glace: {
    simple: ['Fisken er på isen.', 'Fisken ligger på isen.'],
    inflected: ['preteritum', 'Isen [smeltet|smelta].'],
  },
  huitres: {
    simple: ['Han hater østers.'],
    inflected: ['preteritum', 'De spiste tolv østers.'],
  },
  moules: {
    simple: ['Blåskjellene er svarte.'],
    inflected: ['preteritum', 'Vi [pleide å spise|spiste] blåskjell på fredager.'],
  },
  poisson: {
    simple: ['Fisken er fersk.'],
    inflected: ['preteritum', 'Faren min [fanget|fanga|fikk] en fisk.'],
  },
  poissonnier: {
    simple: ['Fiskehandleren selger laks.'],
    inflected: ['preteritum', 'Fiskehandleren veide rekene.'],
  },
  saumon: {
    simple: ['Laksen er [rosa|lyserød].'],
    inflected: ['framtid', 'Vi [skal|kommer til å] spise laks i kveld.', 'I kveld skal vi spise laks.'],
  },
  biscuits: {
    simple: ['Kjeksene er i skapet.', 'Kjeksene ligger i skapet.'],
    inflected: ['preteritum', 'Barna spiste [alle kjeksene|opp alle kjeksene|opp kjeksene].'],
  },
  'boite-de-conserve': {
    simple: ['Hermetikkboksen er tung.'],
    inflected: ['preteritum', 'Han [åpnet|åpna] en hermetikkboks.'],
  },
  'cafe-moulu': {
    simple: ['Kaffen er sterk.'],
    inflected: ['presens perfektum', 'Jeg [har drukket|drakk] for mye kaffe.'],
  },
  chocolat: {
    simple: ['Hun elsker sjokolade.'],
    inflected: ['preteritum', 'Han gjemte sjokoladen.'],
  },
  confiture: {
    simple: ['Syltetøyet er søtt.'],
    inflected: ['preteritum', 'Bestemora mi [pleide å lage|lagde|laget] syltetøy.', 'Bestemoren min [pleide å lage|lagde|laget] syltetøy.'],
  },
  farine: {
    simple: ['Melet er hvitt.'],
    inflected: ['preteritum', 'Jeg [blandet|blanda] melet og eggene.', 'Jeg blandet melet med eggene.'],
  },
  'huile-d-olive': {
    simple: ['[Olivenolja|Olivenoljen] er grønn.'],
    inflected: ['preteritum', 'Hun brukte olivenolje.'],
  },
  miel: {
    simple: ['Bier lager honning.', 'Biene lager honning.'],
    inflected: ['preteritum', 'Bjørnen spiste honningen.', 'Bjørnen spiste opp honningen.'],
  },
  moutarde: {
    simple: ['Sennepen er sterk.'],
    inflected: ['preteritum', 'Han hadde sennep på kjøttet.', 'Han tok sennep på kjøttet.'],
  },
  pates: {
    simple: ['Pastaen er ferdig.', 'Pastaen er klar.'],
    inflected: ['preteritum', 'Hun kokte pastaen.', 'Hun lagde pastaen.'],
  },
  riz: {
    simple: ['Risen er hvit.'],
    inflected: ['framtid', 'Vi [skal|kommer til å] koke ris.'],
  },
  sel: {
    simple: ['Jeg [har i|tilsetter] salt.'],
    inflected: ['preteritum', 'Han glemte saltet.'],
  },
  biere: {
    simple: ['Ølet er kaldt.'],
    inflected: ['preteritum', 'De bestilte to øl.'],
  },
  cidre: {
    simple: ['Sideren kommer fra Normandie.'],
    inflected: ['preteritum', 'Vi drakk sider i Bretagne.'],
  },
  'eau-minerale': {
    simple: ['Jeg drikker mineralvann.'],
    inflected: ['kondisjonalis', 'Hun ville [foretrukket|foretrekke|ha foretrukket] mineralvann.'],
  },
  'jus-d-orange': {
    simple: ['Appelsinjuicen er fersk.'],
    inflected: ['preteritum', 'Han drakk appelsinjuicen min.', 'Han drakk opp appelsinjuicen min.'],
  },
  limonade: {
    simple: ['Limonaden er for søt.'],
    inflected: ['preteritum', 'Barna drakk limonade.'],
  },
  sirop: {
    simple: ['Jeg [blander|blander ut] [safta|saften] med vann.'],
    inflected: ['preteritum', 'Hun valgte [mintsafta|mintsaften].', 'Hun valgte safta med mint.'],
  },
  vin: {
    simple: ['Han drikker rødvin.'],
    inflected: ['preteritum', 'Jeg smakte på vinen.'],
  },
  argent: {
    simple: ['Jeg har ingen penger.', 'Jeg har ikke penger.', 'Jeg har ikke noen penger.'],
    inflected: ['presens perfektum', 'Han [har mistet|mistet] pengene sine.'],
  },
  caissiere: {
    simple: ['Kassereren snakker med broren sin.'],
    inflected: ['preteritum', 'Kassereren ble ferdig med arbeidet sitt.', 'Kassereren [fullførte|avsluttet|avslutta] arbeidet sitt.'],
  },
  'carte-bancaire': {
    simple: ['Jeg betaler med bankkortet mitt.', 'Jeg betaler med bankkort.'],
    inflected: ['presens perfektum', 'Han [har glemt|glemte] bankkortet sitt.'],
  },
  chariot: {
    simple: ['[Handlevogna|Handlevognen] er full.'],
    inflected: ['preteritum', 'Hun [dyttet|dytta|trillet|trilla|skjøv] [handlevogna|handlevognen].'],
  },
  cliente: {
    simple: ['Kunden leter etter vesken sin.', 'Kunden leter etter veska si.'],
    inflected: ['preteritum', 'Kunden betalte for brødet sitt.'],
  },
  panier: {
    simple: ['Eplene er i [kurven|kurva].', 'Eplene ligger i [kurven|kurva].'],
    inflected: ['preteritum', 'Jeg fylte kurven min.'],
  },
  sac: {
    simple: ['Posen er tung.'],
    inflected: ['preteritum', 'Han bar posene.'],
  },
  'tapis-roulant': {
    simple: ['Transportbåndet [går|beveger seg].'],
    inflected: ['preteritum', 'Hun [satte|la] [melka|melken] på transportbåndet.'],
  },
  'ticket-de-caisse': {
    simple: ['Her er [kvitteringen|kvitteringa].'],
    inflected: ['preteritum', 'Jeg [tok vare på|beholdt] [kvitteringen|kvitteringa].'],
  },

  // CERN
  accelerateur: {
    simple: ['Partikkelakseleratoren er under [bakken|jorda|jorden].'],
    inflected: ['preteritum', 'Hun [slo|skrudde] på partikkelakseleratoren.'],
  },
  aimant: {
    simple: ['Magneten er [veldig|svært] sterk.'],
    inflected: ['preteritum', 'Magneten trakk til seg nøklene.'],
  },
  casque: {
    simple: ['Han har på seg en gul hjelm.'],
    inflected: [
      'kondisjonalis',
      'Jeg ville [hatt|ha|ha hatt] på meg hjelm.',
      'Jeg ville [brukt|bruke] hjelm.',
      'Jeg ville [hatt|ha|ha hatt] på meg en hjelm.',
    ],
  },
  detecteur: {
    simple: ['Detektoren er [enorm|kjempestor|svær].'],
    inflected: ['preteritum', 'Detektoren så en ny partikkel.'],
  },
  drapeaux: {
    simple: ['Flaggene er foran bygningen.', 'Flaggene er foran bygget.'],
    inflected: ['preteritum', 'Flaggene [vaiet|vaia|blafret] i vinden.'],
  },
  globe: {
    simple: ['Globusen er [av|laget av|lagd av] tre.'],
    inflected: ['preteritum', 'Vi besøkte globusen.'],
  },
  laboratoire: {
    simple: ['Hun [jobber|arbeider] i et laboratorium.', 'Hun [jobber|arbeider] på et laboratorium.'],
    inflected: ['preteritum', 'Han [vasket|vaska|rengjorde] laboratoriet.'],
  },
  musee: {
    simple: ['Museet er gratis.'],
    inflected: ['framtid', 'De [skal|kommer til å] besøke museet.'],
  },
  ordinateur: {
    simple: ['Datamaskinen er på bordet.', 'Datamaskinen står på bordet.'],
    inflected: ['preteritum', 'Hun reparerte datamaskinen.'],
  },
  'panneaux-solaires': {
    simple: ['Solcellepanelene er på taket.'],
    inflected: ['presens perfektum', 'De [har installert|installerte|har montert|monterte] solcellepaneler.'],
  },
  scientifique: {
    simple: ['Forskeren leter etter notatene sine.'],
    inflected: [
      'preteritum',
      'Forskeren ble ferdig med eksperimentet sitt.',
      'Forskeren [fullførte|avsluttet|avslutta] eksperimentet sitt.',
    ],
  },
  sculpture: {
    simple: ['Skulpturen er moderne.'],
    inflected: ['preteritum', 'Han [tok på|rørte|rørte ved|berørte] skulpturen.'],
  },
  statue: {
    simple: ['Statuen danser.'],
    inflected: ['preteritum', 'Jeg tok et bilde av statuen.'],
  },
  technicien: {
    simple: ['Teknikeren [jobber|arbeider] sammen med broren sin.', 'Teknikeren [jobber|arbeider] med broren sin.'],
    inflected: ['preteritum', 'Teknikeren fant [problemet|feilen].'],
  },
  tunnel: {
    simple: ['Tunnelen er rund.'],
    inflected: ['preteritum', 'De [gravde|grov] en tunnel.'],
  },
  douane: {
    simple: ['Vi venter i tollen.'],
    inflected: ['preteritum', 'De gikk gjennom tollen.'],
  },
  douanier: {
    simple: ['Tolleren [sjekker|kontrollerer|undersøker] bilen.'],
    inflected: ['preteritum', 'Tolleren [åpnet|åpna] kofferten.'],
  },
  frontiere: {
    simple: ['[Grensa|Grensen] er [nær|ved|i nærheten av] landsbyen.', '[Grensa|Grensen] går [nær|ved|i nærheten av] landsbyen.'],
    inflected: ['preteritum', 'Hun [krysset|kryssa|passerte] [grensa|grensen].', 'Hun gikk over [grensa|grensen].'],
  },
  panneau: {
    simple: ['Skiltet er blått.'],
    inflected: ['preteritum', 'Han så ikke skiltet.'],
  },
  aeroport: {
    simple: ['Flyplassen er stor.'],
    inflected: ['preteritum', 'Hun [kom til|ankom] flyplassen.'],
  },
  'arret-de-tram': {
    simple: ['Trikkeholdeplassen er [nær|ved|i nærheten av] museet.', 'Trikkeholdeplassen ligger [nær|ved|i nærheten av] museet.'],
    inflected: ['framtid', 'Jeg [skal|kommer til å] vente på trikkeholdeplassen.'],
  },
  avion: {
    simple: ['Flyet er på himmelen.'],
    inflected: ['preteritum', 'Flyet [landet|landa].'],
  },
  gare: {
    simple: ['Jernbanestasjonen er stengt.'],
    inflected: ['preteritum', 'Han ventet på jernbanestasjonen.'],
  },
  piste: {
    simple: ['Flyet er på rullebanen.', 'Flyet står på rullebanen.'],
    inflected: ['preteritum', 'Flyet [forlot|dro fra] rullebanen.'],
  },
  rails: {
    simple: ['Toget er på skinnene.', 'Toget står på skinnene.'],
    inflected: ['preteritum', 'Skinnene [glitret|glitra|skinte|blinket] i [sola|solen].'],
  },
  'tour-de-controle': {
    simple: ['Kontrolltårnet er høyt.'],
    inflected: ['preteritum', 'Piloten ringte kontrolltårnet.', 'Piloten kalte opp kontrolltårnet.', 'Flygeren kalte opp kontrolltårnet.'],
  },
  train: {
    simple: ['Toget er rødt.'],
    inflected: ['preteritum', 'Hun mistet toget.', 'Hun rakk ikke toget.'],
  },
  tram: {
    simple: ['Trikken kommer.'],
    inflected: ['preteritum', 'Vi tok trikken.'],
  },
  champ: {
    simple: ['Åkeren er gul.'],
    inflected: ['preteritum', 'Jeg gikk [i|på|over] åkeren.'],
  },
  chateau: {
    simple: ['Slottet er gammelt.'],
    inflected: ['preteritum', 'En konge bodde i dette slottet.', 'En konge bodde på dette slottet.', 'Det bodde en konge i dette slottet.'],
  },
  ferme: {
    simple: ['Han [jobber|arbeider] på en gård.'],
    inflected: ['preteritum', 'Besteforeldrene mine hadde en gård.'],
  },
  tonneau: {
    simple: ['Vinen er i [tønna|tønnen].'],
    inflected: ['preteritum', 'Han fylte tønnene.'],
  },
  tracteur: {
    simple: ['Traktoren er på åkeren.', 'Traktoren står på åkeren.'],
    inflected: ['preteritum', 'Hun kjørte traktoren.'],
  },
  vache: {
    simple: ['[Kua|Kuen] spiser gress.'],
    inflected: ['preteritum', 'Kuene sov på [åkeren|jordet].'],
  },
  vigneron: {
    simple: ['Vinbonden smaker på vinen.'],
    inflected: ['preteritum', 'Vinbonden solgte vinen sin.'],
  },
  vignoble: {
    simple: ['Vingården er [vakker|fin|pen].'],
    inflected: ['preteritum', 'De kjøpte en vingård.'],
  },
  foret: {
    simple: ['Skogen er mørk.'],
    inflected: ['preteritum', 'De gikk seg bort i skogen.'],
  },
  lac: {
    simple: ['Innsjøen er [stille|rolig].'],
    inflected: ['preteritum', 'Vi gikk rundt innsjøen.'],
  },
  montagnes: {
    simple: ['Jeg elsker fjellene.', 'Jeg elsker fjellet.'],
    inflected: ['framtid', 'Vi [skal|kommer til å|vil] se fjellene i morgen.', 'I morgen skal vi se fjellene.'],
  },
  neige: {
    simple: ['Snøen er hvit.'],
    inflected: ['preteritum', 'Snøen [smeltet|smelta].'],
  },
  randonneuse: {
    simple: ['Turgåeren bærer ryggsekken sin.', 'Turgåeren bærer på ryggsekken sin.'],
    inflected: ['presens perfektum', 'Turgåeren [har mistet|mistet] kartet sitt.'],
  },
  fromagerie: {
    simple: ['Ostebutikken lukter sterkt.', 'Det lukter sterkt i ostebutikken.'],
    inflected: ['preteritum', 'Jeg kjøpte comté i ostebutikken.'],
  },
  hopital: {
    simple: ['Legen [jobber|arbeider] på sykehuset.'],
    inflected: ['preteritum', 'Babyen ble født på sykehuset.'],
  },
  hotel: {
    simple: ['Hotellet er dyrt.'],
    inflected: ['preteritum', 'De sov på hotellet.'],
  },
  marche: {
    simple: ['Markedet er på lørdager.'],
    inflected: ['preteritum', 'Hun [pleide å selge|solgte] ost på markedet.'],
  },
  piscine: {
    simple: ['Svømmebassenget er stort.'],
    inflected: ['preteritum', 'Barna [svømte|bada|badet] i svømmebassenget.'],
  },
  'terrain-de-golf': {
    simple: ['Golfbanen er grønn.'],
    inflected: ['preteritum', 'Han mistet ballen sin på golfbanen.'],
  },
  theatre: {
    simple: ['Teateret er ved siden av rådhuset.', 'Teatret er ved siden av rådhuset.', 'Teateret ligger ved siden av rådhuset.'],
    inflected: ['preteritum', 'Hun gikk [i|på|til] teateret.'],
  },

  // Café
  comptoir: {
    simple: ['Kaffen er på disken.', 'Kaffen står på disken.'],
    inflected: ['preteritum', 'Han [satte|satt] koppen sin på disken.'],
  },
  terrasse: {
    simple: ['Terrassen er full i dag.', 'I dag er terrassen full.'],
    inflected: ['framtid', 'Vi [skal|kommer til å] spise på terrassen.'],
  },
  'croque-monsieur': {
    simple: ['Jeg spiser en toast med ost og skinke.', 'Jeg spiser en toast med skinke og ost.'],
    inflected: ['preteritum', 'Hun bestilte en toast med ost og skinke.', 'Hun bestilte en toast med skinke og ost.'],
  },
  expresso: {
    simple: ['Han drikker en espresso hver morgen.', 'Hver morgen drikker han en espresso.'],
    inflected: ['kondisjonalis', 'Jeg [ville gjerne ha|skulle gjerne hatt|vil gjerne ha] en espresso.'],
  },
  gateau: {
    simple: ['[Kaka|Kaken] er [deilig|nydelig|kjempegod].'],
    inflected: ['preteritum', 'Vi spiste [hele|opp hele] [kaka|kaken].'],
  },
  'machine-a-cafe': {
    simple: ['Kaffemaskinen er ødelagt.', 'Kaffemaskinen virker ikke.'],
    inflected: ['preteritum', 'Hun [vasket|vaska|rengjorde] kaffemaskinen.'],
  },
  menu: {
    simple: ['Servitøren kommer med menyen.'],
    inflected: ['preteritum', 'Vi så på menyen.'],
  },
  serveuse: {
    simple: ['Servitøren kommer med to kaffe.', 'Servitøren kommer med to kopper kaffe.'],
    inflected: ['preteritum', 'Servitøren var [veldig|svært] [trøtt|sliten].'],
  },
  sucre: {
    simple: ['Jeg drikker kaffen min uten sukker.', 'Jeg drikker kaffe uten sukker.'],
    inflected: ['preteritum', 'Han hadde to sukkerbiter i teen sin.', 'Han hadde to sukkerbiter i teen.'],
  },
  tabouret: {
    simple: ['Krakken er for høy.'],
    inflected: ['preteritum', 'Hun satte seg på en krakk.'],
  },
  theiere: {
    simple: ['[Tekanna|Tekannen] er [veldig|svært] varm.'],
    inflected: ['preteritum', 'Tanten min knuste [tekanna|tekannen].', 'Tanta mi knuste [tekanna|tekannen].'],
  },
  verre: {
    simple: ['Det er vann i glasset.'],
    inflected: ['preteritum', 'Han drakk et glass melk.'],
  },
  accordeon: {
    simple: ['Trekkspillet er [veldig|svært] tungt.'],
    inflected: ['preteritum', 'Bestefaren min [pleide å spille|spilte] trekkspill.'],
  },
  addition: {
    simple: ['Jeg ber om [regningen|regninga].'],
    inflected: ['preteritum', 'Onkelen min betalte [regningen|regninga].'],
  },
  'appareil-photo': {
    simple: ['Kameraet hans er på bordet.', 'Kameraet hans ligger på bordet.'],
    inflected: ['presens perfektum', 'Jeg [har glemt|glemte] kameraet mitt.'],
  },
  'creme-glacee': {
    simple: ['Iskremen smelter i [sola|solen].'],
    inflected: ['preteritum', 'Hun valgte en iskrem med jordbær.', 'Hun valgte en jordbæris.'],
  },
  crepe: {
    simple: ['Vi spiser pannekaker på søndager.', 'På søndager spiser vi pannekaker.'],
    inflected: ['preteritum', 'Han spiste [ei|en] pannekake med sjokolade.'],
  },
  journal: {
    simple: ['Han leser [avisa|avisen].', 'Han leser avis.'],
    inflected: ['preteritum', 'Hun kjøpte en avis.', 'Hun kjøpte ei avis.'],
  },
  musicienne: {
    simple: ['Musikeren elsker instrumentet sitt.'],
    inflected: ['preteritum', 'Musikeren [lukket|lukka] øynene.'],
  },
  parasol: {
    simple: ['Vi sitter under parasollen.'],
    inflected: ['preteritum', 'Vinden [veltet|velta] parasollen.', 'Vinden blåste ned parasollen.'],
  },
  pigeon: {
    simple: ['[Dua|Duen] spiser brød.'],
    inflected: ['preteritum', 'Duene [fløy|fløy sin vei|fløy bort].'],
  },
  plateau: {
    simple: ['Servitøren bærer et brett.', 'Kelneren bærer et brett.'],
    inflected: ['preteritum', 'Hun mistet brettet.'],
  },
  serveur: {
    simple: ['Kelneren har det [veldig|svært] travelt.', 'Kelneren er [veldig|svært] opptatt.'],
    inflected: ['framtid', 'Kelneren [kommer|vil komme|skal komme] snart tilbake.'],
  },
  touriste: {
    simple: ['Turisten leter etter hotellet sitt.'],
    inflected: ['presens perfektum', 'Turisten [har mistet|mistet] passet sitt.'],
  },

  // School
  'cour-de-recreation': {
    simple: ['Barna leker i skolegården.'],
    inflected: ['preteritum', 'Vi løp i skolegården.'],
  },
  'salle-de-classe': {
    simple: ['Klasserommet er stort.'],
    inflected: ['preteritum', 'De [ryddet|rydda] klasserommet.'],
  },
  bureau: {
    simple: ['Pulten min er [ved|nær|i nærheten av] vinduet.', 'Pulten min står [ved|nær|i nærheten av] vinduet.'],
    inflected: ['preteritum', 'Pulten var for liten.'],
  },
  cahier: {
    simple: ['Jeg skriver i skriveboka mi.', 'Jeg skriver i skriveboken min.'],
    inflected: ['presens perfektum', 'Han [har glemt|glemte] skriveboka si.', 'Han [har glemt|glemte] skriveboken sin.'],
  },
  cartable: {
    simple: ['Skolesekken min er tung.'],
    inflected: ['framtid', 'Jeg [skal|kommer til å] kjøpe en skolesekk.'],
  },
  'carte-de-france': {
    simple: ['Det er et kart over Frankrike på veggen.', 'Det henger et kart over Frankrike på veggen.'],
    inflected: ['preteritum', 'Vi så på kartet over Frankrike.'],
  },
  ciseaux: {
    simple: ['[Saksa|Saksen] er rød.'],
    inflected: [
      'preteritum',
      'Han klippet papiret med [saksa|saksen].',
      'Han klippet i papiret med [saksa|saksen].',
      'Han klipte papiret med [saksa|saksen].',
    ],
  },
  colle: {
    simple: ['Jeg trenger lim.'],
    inflected: ['preteritum', 'Hun brukte for mye lim.'],
  },
  craie: {
    simple: ['Krittet er hvitt.'],
    inflected: ['preteritum', 'Vi [pleide å skrive|skrev] med kritt.'],
  },
  crayon: {
    simple: ['Jeg leter etter blyanten min.'],
    inflected: ['preteritum', 'Han lånte meg en blyant.', 'Han lånte bort en blyant til meg.'],
  },
  eleve: {
    simple: ['Eleven rekker opp hånda.', 'Eleven rekker opp hånden.'],
    inflected: ['preteritum', 'Eleven svarte på spørsmålet.'],
  },
  gomme: {
    simple: ['Viskelæret er lite.'],
    inflected: ['presens perfektum', 'Jeg [har mistet|mistet] viskelæret mitt.'],
  },
  maitresse: {
    simple: ['Læreren leter etter brillene sine.'],
    inflected: [
      'preteritum',
      'Læreren fortalte elevene sine [en historie|ei historie|ei fortelling|en fortelling].',
      'Læreren fortalte en historie til elevene sine.',
    ],
  },
  regle: {
    simple: ['Linjalen min er [av|laget av|lagd av] plast.'],
    inflected: [
      'preteritum',
      'Jeg [tegnet|tegna|trakk] en strek med linjalen min.',
      'Jeg [tegnet|tegna|trakk] en linje med linjalen min.',
      'Jeg [tegnet|tegna|trakk] en strek med linjalen.',
    ],
  },
  stylo: {
    simple: ['Han skriver med en blå penn.'],
    inflected: ['kondisjonalis', 'Jeg [ville gjerne ha|skulle gjerne hatt|vil gjerne ha] en rød penn.'],
  },
  'tableau-noir': {
    simple: ['Hun skriver på [tavla|tavlen].'],
    inflected: ['preteritum', 'Jeg [vasket|vaska|tørket av|tørka av] [tavla|tavlen].'],
  },
  'bac-a-sable': {
    simple: ['Barna er i [sandkassa|sandkassen].', 'Barna sitter i [sandkassa|sandkassen].'],
    inflected: [
      'preteritum',
      'Hun [glemte|la igjen|satte igjen] bøtta si i [sandkassa|sandkassen].',
      'Hun [glemte|la igjen|satte igjen] bøtten sin i [sandkassa|sandkassen].',
    ],
  },
  ballon: {
    simple: ['Ballen er rund.'],
    inflected: ['preteritum', 'Han [kastet|kasta] ballen til meg.'],
  },
  billes: {
    simple: ['De spiller klinkekuler.', 'De leker med klinkekuler.'],
    inflected: ['preteritum', 'Han vant tre klinkekuler.'],
  },
  cloche: {
    simple: ['[Skoleklokka|Skoleklokken] ringer klokka ni.', '[Skoleklokka|Skoleklokken] ringer klokken ni.'],
    inflected: ['preteritum', '[Skoleklokka|Skoleklokken] ringte ikke.'],
  },
  'corde-a-sauter': {
    simple: ['Hoppetauet hennes er blått.'],
    inflected: ['preteritum', 'Vi lekte med hoppetauet.'],
  },
  gouter: {
    simple: ['Barna spiser mellommåltidet sitt.', 'Barna spiser mellommåltid.'],
    inflected: ['preteritum', 'Bestemora mi [lagde|laget] mellommåltidet.', 'Bestemoren min [lagde|laget] mellommåltidet.'],
  },
  marelle: {
    simple: ['Jentene hopper paradis.'],
    inflected: [
      'preteritum',
      'Jeg [pleide å hoppe|hoppet|hoppa] paradis med søsteren min.',
      'Jeg [pleide å hoppe|hoppet|hoppa] paradis med søstera mi.',
    ],
  },
  'panier-de-basket': {
    simple: ['Basketkurven er for høy.', 'Basketkurven henger for høyt.'],
    inflected: ['framtid', 'Skolen [skal|kommer til å|vil] kjøpe en basketkurv.'],
  },
  pelle: {
    simple: ['Hun graver med en spade.'],
    inflected: ['preteritum', 'Han mistet spaden sin i sanden.'],
  },
  seau: {
    simple: ['[Bøtta|Bøtten] er full av sand.'],
    inflected: ['preteritum', 'Jeg fylte [bøtta|bøtten] med vann.'],
  },
  trottinette: {
    simple: [
      'Jeg [drar|kjører] til skolen med sparkesykkel.',
      'Jeg [drar|kjører] på sparkesykkel til skolen.',
      'Jeg [drar|kjører] sparkesykkel til skolen.',
    ],
    inflected: ['preteritum', 'Hun falt av sparkesykkelen sin.', 'Hun falt av sparkesykkelen.'],
  },

  // Science Gateway
  exposition: {
    simple: ['[Utstillingen|Utstillinga] er gratis.'],
    inflected: ['preteritum', 'Vi besøkte [utstillingen|utstillinga].'],
  },
  atome: {
    simple: ['Et atom er [veldig|svært] lite.'],
    inflected: ['preteritum', 'Hun [tegnet|tegna] et atom.'],
  },
  'big-bang': {
    simple: ['Det store smellet er [et mysterium|en gåte].'],
    inflected: ['preteritum', 'Det store smellet skapte universet.'],
  },
  ecran: {
    simple: ['Skjermen er svart.'],
    inflected: ['preteritum', 'Hun [vasket|vaska|rengjorde|tørket av] skjermen.'],
  },
  etoile: {
    simple: ['[Stjerna|Stjernen] skinner på himmelen.'],
    inflected: ['preteritum', 'Vi så på stjernene.'],
  },
  galaxie: {
    simple: ['Galaksen er [enorm|kjempestor|svær].'],
    inflected: ['preteritum', 'De [oppdaget|oppdaga] en ny galakse.'],
  },
  guide: {
    simple: [
      'Guiden snakker til gruppen sin.',
      'Guiden snakker til gruppa si.',
      'Guiden snakker med gruppen sin.',
      'Guiden snakker med gruppa si.',
    ],
    inflected: ['presens perfektum', 'Guiden [har mistet|mistet] navneskiltet sitt.', 'Guiden [har mistet|mistet] skiltet sitt.'],
  },
  maquette: {
    simple: ['Modellen er på bordet.', 'Modellen står på bordet.'],
    inflected: ['preteritum', 'Han bygde en modell.', 'Han bygget en modell.'],
  },
  planete: {
    simple: ['[Jorda|Jorden] er en planet.'],
    inflected: ['kondisjonalis', 'Jeg [ville gjerne|vil gjerne] besøke en annen planet.', 'Jeg skulle gjerne besøkt en annen planet.'],
  },
  telescope: {
    simple: ['Faren min har et teleskop.'],
    inflected: ['framtid', 'Hun [skal|kommer til å] kjøpe et teleskop.'],
  },
  ampoule: {
    simple: ['[Lyspæra|Lyspæren] er varm.'],
    inflected: ['framtid', 'Han [skal|kommer til å] [bytte|skifte] [lyspæra|lyspæren].'],
  },
  blouse: {
    simple: ['Labfrakken er hvit.'],
    inflected: ['preteritum', 'Hun tok på seg labfrakken sin.', 'Hun tok på seg labfrakken.'],
  },
  calculatrice: {
    simple: ['Jeg trenger en kalkulator.'],
    inflected: ['presens perfektum', 'Han [har glemt|glemte] kalkulatoren sin.'],
  },
  eprouvette: {
    simple: ['Reagensrøret er tomt.'],
    inflected: ['preteritum', 'Hun knuste et reagensrør.'],
  },
  etudiant: {
    simple: ['Studenten leter etter brillene sine.'],
    inflected: [
      'preteritum',
      'Studenten ble ferdig med leksene sine.',
      'Studenten [gjorde ferdig|fullførte] leksene sine.',
      'Studenten ble ferdig med leksene.',
    ],
  },
  'fil-electrique': {
    simple: ['[Ledningen|Ledninga] er rød.'],
    inflected: ['preteritum', 'Han [kuttet|kutta|klippet over|klippet av] [ledningen|ledninga].'],
  },
  gants: {
    simple: ['Jeg har på meg hansker.', 'Jeg har hansker på.'],
    inflected: ['presens perfektum', 'Hun [har mistet|mistet] hanskene sine.'],
  },
  loupe: {
    simple: ['Han bruker en lupe.', 'Han bruker ei lupe.'],
    inflected: ['framtid', 'Jeg [skal|kommer til å|vil] kjøpe en lupe.', 'Jeg [skal|kommer til å|vil] kjøpe ei lupe.'],
  },
  microscope: {
    simple: ['Mikroskopet er tungt.'],
    inflected: ['kondisjonalis', 'Vi ville [brukt|bruke|ha brukt] mikroskopet.'],
  },
  pile: {
    simple: ['Jeg leter etter et batteri.'],
    inflected: ['preteritum', 'Vi [byttet|bytta|skiftet|skifta] batteriene.'],
  },
  thermometre: {
    simple: ['Termometeret er ødelagt.', 'Termometeret virker ikke.'],
    inflected: ['preteritum', 'Hun mistet termometeret.', 'Hun mistet termometeret i gulvet.'],
  },
  tournevis: {
    simple: ['Skrutrekkeren er i skuffen.', 'Skrutrekkeren er i skuffa.', 'Skrutrekkeren ligger i skuffen.'],
    inflected: ['preteritum', 'Han lånte meg en skrutrekker.'],
  },

  // Climbing
  'salle-d-escalade': {
    simple: ['Klatresenteret er åpent i kveld.', 'Klatresenteret er åpent i [aften|kveld].'],
    inflected: ['preteritum', 'De åpnet et nytt klatresenter.', 'De åpna et nytt klatresenter.'],
  },
  falaise: {
    simple: ['Klatrefeltet er [nær|ved|i nærheten av] landsbyen.', 'Klatrefeltet ligger [nær|ved|i nærheten av] landsbyen.'],
    inflected: ['preteritum', 'Vi fant et fint klatrefelt.', 'Vi fant et vakkert klatrefelt.'],
  },
  bloc: {
    simple: ['Jeg foretrekker buldring.', 'Jeg liker buldring best.'],
    inflected: ['preteritum', '[Buldringen|Buldringa] var [veldig|svært] gøy.', '[Buldringen|Buldringa] var [veldig|svært] morsom.'],
  },
  'mur-d-escalade': {
    simple: ['Klatreveggen er høy.'],
    inflected: ['preteritum', 'Barna [klatret|klatra] på klatreveggen.', 'Barna [klatret|klatra] opp klatreveggen.'],
  },
  paroi: {
    simple: ['Fjellveggen er bratt.'],
    inflected: ['preteritum', 'Hun så på fjellveggen.'],
  },
  campement: {
    simple: ['Leiren er i skogen.', 'Leiren ligger i skogen.'],
    inflected: ['framtid', 'Vi [skal|kommer til å] dra tilbake til leiren.', 'Vi [skal|kommer til å] gå tilbake til leiren.'],
  },
  prise: {
    simple: ['Klatretaket er for lite.'],
    inflected: ['preteritum', 'Hun grep klatretaket.', 'Hun [grep|tok] tak i klatretaket.'],
  },
  'tapis-de-reception': {
    simple: ['Madrassen er myk.'],
    inflected: ['preteritum', 'Hun falt på madrassen.', 'Hun falt ned på madrassen.'],
  },
  grimpeuse: {
    simple: ['Klatreren er sterk.'],
    inflected: ['preteritum', 'Klatreren hvilte.', 'Klatreren tok seg en hvil.'],
  },
  magnesie: {
    simple: ['Kalken er hvit.'],
    inflected: ['preteritum', 'Jeg hadde kalk på hendene.', 'Jeg tok kalk på hendene.'],
  },
  'chaussons-d-escalade': {
    simple: ['Klatreskoene er for små.'],
    inflected: ['presens perfektum', 'Hun [har kjøpt|kjøpte] klatresko.'],
  },
  brosse: {
    simple: ['Børsten er på madrassen.', 'Børsten ligger på madrassen.'],
    inflected: ['preteritum', 'Han brukte en børste.'],
  },
  surplomb: {
    simple: ['Overhenget er vanskelig.'],
    inflected: ['preteritum', 'Hun [klatret|klatra] overhenget.', 'Hun [klatret|klatra] opp overhenget.'],
  },
  voie: {
    simple: ['Denne [ruten|ruta] er lett.', 'Denne [ruten|ruta] er enkel.'],
    inflected: ['preteritum', 'Han prøvde en vanskelig rute.', 'Han prøvde ei vanskelig rute.'],
  },
  corde: {
    simple: ['Tauet er langt.'],
    inflected: ['preteritum', 'Vi glemte tauet.'],
  },
  baudrier: {
    simple: ['Klatreselen er blå.'],
    inflected: ['preteritum', 'Hun tok på seg klatreselen sin.', 'Hun tok på seg klatreselen.'],
  },
  mousqueton: {
    simple: ['Karabineren er lukket.', 'Karabineren er lukka.'],
    inflected: ['preteritum', 'Jeg mistet en karabiner.'],
  },
  degaine: {
    simple: ['[Kortslyngen|Kortslynga] er på bolten.', '[Kortslyngen|Kortslynga] henger på bolten.'],
    inflected: ['preteritum', 'Hun [klippet|klipte|klippa] tauet i [kortslyngen|kortslynga].'],
  },
  assureur: {
    simple: ['Sikreren holder tauet.', 'Sikreren holder i tauet.'],
    inflected: ['preteritum', 'Sikreren så på klatreren.'],
  },
  descendeur: {
    simple: ['Taubremsen er på klatreselen.', 'Taubremsen henger på klatreselen.'],
    inflected: ['preteritum', 'Han [sjekket|sjekka|kontrollerte] taubremsen.'],
  },
  noeud: {
    simple: ['Knuten er [god|bra].'],
    inflected: ['preteritum', 'Jeg knyttet en knute.', 'Jeg slo en knute.'],
  },
  'sac-a-magnesie': {
    simple: ['Kalkposen er tom.'],
    inflected: ['preteritum', 'Hun fylte kalkposen.'],
  },
  fissure: {
    simple: ['Risset er smalt.', 'Risset er trangt.'],
    inflected: ['preteritum', 'Han [klatret|klatra] risset.', 'Han [klatret|klatra] opp risset.'],
  },
  dalle: {
    simple: ['Svaet er glatt.'],
    inflected: ['preteritum', 'Vi [klatret|klatra] et sva.', 'Vi [klatret|klatra] opp et sva.'],
  },
  diedre: {
    simple: ['Diederet er vått.'],
    inflected: ['preteritum', 'Hun [klatret|klatra] diederet.', 'Hun [klatret|klatra] opp diederet.'],
  },
  arete: {
    simple: ['[Eggen|Egga] er skarp.'],
    inflected: ['preteritum', 'Han fulgte [eggen|egga].'],
  },
  vire: {
    simple: ['[Hylla|Hyllen] er smal.'],
    inflected: ['preteritum', 'Vi hvilte på [hylla|hyllen].'],
  },
  spit: {
    simple: ['Borebolten er [solid|sterk].'],
    inflected: ['preteritum', 'Han satte inn en borebolt.', 'Han satte en borebolt.'],
  },
  relais: {
    simple: ['Standplassen er på [hylla|hyllen].', 'Standplassen ligger på [hylla|hyllen].'],
    inflected: ['preteritum', 'Hun [kom til|nådde] standplassen.'],
  },
  rappel: {
    simple: ['Rappellen er lang.'],
    inflected: ['preteritum', 'Vi [gjorde|tok] en lang rappell.'],
  },
  sommet: {
    simple: ['Toppen er i skyene.', 'Toppen ligger i skyene.'],
    inflected: ['framtid', 'Vi [skal|kommer til å|vil] nå toppen i morgen.'],
  },
  aigle: {
    simple: ['[Ørna|Ørnen] flyr over fjellet.'],
    inflected: ['preteritum', 'Vi så [ei|en] ørn.'],
  },
  nuage: {
    simple: ['[Skyen|Skya] er grå.'],
    inflected: ['preteritum', 'En sky dekket [sola|solen].', 'Ei sky dekket [sola|solen].'],
  },
  tente: {
    simple: ['Teltet er lite.'],
    inflected: ['preteritum', 'De sov i teltet.'],
  },
  topo: {
    simple: ['Klatreføreren er i ryggsekken.', 'Klatreføreren ligger i ryggsekken.'],
    inflected: ['presens perfektum', 'Jeg [har mistet|mistet] klatreføreren.'],
  },
  'crash-pad': {
    simple: ['[Buldrematta|Buldrematten] er under steinen.', '[Buldrematta|Buldrematten] ligger under steinen.'],
    inflected: ['preteritum', 'Han bar [buldrematta|buldrematten].'],
  },
  'sac-a-dos': {
    simple: ['Ryggsekken er tung.'],
    inflected: ['preteritum', 'Hun pakket ryggsekken.', 'Hun pakka ryggsekken.', 'Hun pakket ryggsekken sin.'],
  },
  sentier: {
    simple: ['Stien er bratt.'],
    inflected: ['preteritum', 'Vi fulgte stien.'],
  },
  coinceur: {
    simple: ['Kamkilen er i risset.', 'Kamkilen sitter i risset.'],
    inflected: ['preteritum', 'Hun [satte|plasserte] en kamkile i risset.'],
  },
  sangle: {
    simple: ['[Slynga|Slyngen] er rød.'],
    inflected: ['preteritum', 'Han brukte [ei|en] lang slynge.'],
  },
  gourde: {
    simple: ['[Drikkeflasken|Drikkeflaska] er full.'],
    inflected: ['preteritum', 'Jeg fylte drikkeflasken min.', 'Jeg fylte drikkeflaska mi.', 'Jeg fylte [drikkeflasken|drikkeflaska].'],
  },
  cairn: {
    simple: ['Varden viser veien.'],
    inflected: ['preteritum', 'De bygde en varde.', 'De bygget en varde.'],
  },
  chamois: {
    simple: ['Gemsen er på fjellet.', 'Gemsen er i fjellet.'],
    inflected: ['preteritum', 'Vi så en gemse.'],
  },
};
