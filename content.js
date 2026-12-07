/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP SANITARY SYSTEMS — SKEDARI I PËRMBAJTJES
   ---------------------------------------------------------------------
   Ky është skedari juaj. Numri i telefonit, teksti i faqes dhe të gjitha
   shërbimet qëndrojnë këtu. Nuk keni nevojë të prekni skedarët tjerë.

   This is the only file you need to edit. Phone number, every piece of
   visible text, and all services live here.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. KONTAKTI
   DISPLAY_PHONE — çfarë sheh vizitori. Formatojeni si të doni.
   CALL_PHONE    — çfarë thirret vërtet: kodi i shtetit, pastaj shifrat.
   WHATSAPP      — vetëm shifrat, pa +, pa hapësira.
   EMAIL         — adresa ku arrijnë kërkesat e dërguara me email.
   --------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const WHATSAPP      = "38349588211";
const EMAIL         = "info@zonegroup-ks.com";

const COVERAGE   = "Kosovë";
const ORAR       = "E hënë – e shtunë";

/* ---------------------------------------------------------------------
   2. ETIKETAT E NDËRFAQES
   Fjalët që përsëriten nëpër tërë faqen.
   --------------------------------------------------------------------- */
const TEXT = {
  brandLine1: "ZONE",
  brandLine2: "SANITARY SYSTEMS",

  navBallina:   "Ballina",
  navSherbimet: "Shërbimet",
  navSistemi:   "Sistemi",
  navRenovime:  "Renovime",
  navObjektet:  "Objektet",
  navProcesi:   "Procesi",
  navKontakt:   "Kontakt",

  ctaOferte:   "Kërko ofertë",
  ctaServis:   "Kërko servis",
  ctaSherbime: "Shiko shërbimet",
  ctaTelefono: "Telefono direkt",
  ctaDetajet:  "Shiko detajet",

  detajetPer:     "Shiko detajet për",
  cfarePerfshin:  "Çfarë përfshin",
  praktikisht:    "Çfarë do të thotë kjo për ju",
  mbyll:          "Mbyll",
  telefono:       "Telefono",
  shenimiThirrjes: "Pyetni për këtë shërbim me emër —",

  formEmri:        "Emri dhe mbiemri",
  formTelefoni:    "Numri i telefonit",
  formVendi:       "Qyteti ose lagjja",
  formObjekti:     "Lloji i objektit",
  formPershkrimi:  "Përshkruani shkurt punën ose problemin",
  formSherbimet:   "Zgjidhni shërbimet që ju interesojnë",
  formLlojiKerkeses: "Lloji i kërkesës",
  formDergoWhatsapp: "Dërgo në WhatsApp",
  formDergoEmail:    "Dërgo me email",
  formOseTelefono:   "ose telefononi drejtpërdrejt",

  errEmri:      "Shkruani emrin tuaj.",
  errTelefoni:  "Shkruani një numër telefoni ku mund t'ju kontaktojmë.",
  errSherbimet: "Zgjidhni së paku një shërbim.",
  errPershkrimi: "Shkruani dy fjalë për punën ose problemin.",

  formGati:  "Kërkesa u përgatit. Zgjidhni si dëshironi ta dërgoni.",
  shtoFoto:  "SHTO FOTO"
};

/* ---------------------------------------------------------------------
   3. SHËRBIMET
   Çdo shërbim është një bllok. Për të shtuar një: kopjoni një bllok nga
   { deri te } bashkë me presjen, ngjiteni, ndryshoni vlerat.

   icon:    emri i ikonës. Të disponueshme — sanitare, hidraulike,
            ujesjelles, kanalizim, tubacione, wc, dush, bojler,
            riparim, rrjedhje, mirembajtje, renovim
   headline: rreshti i madh brenda panelit të detajeve
   scope:    lista "Çfarë përfshin"
   outcome:  lista "Çfarë do të thotë kjo për ju"
   --------------------------------------------------------------------- */
const services = [

  {
    id: "instalime-sanitare",
    icon: "sanitare",
    title: "Instalime sanitare",
    kicker: "Instalime të reja",
    summary: "Montim i plotë i pajisjeve sanitare me lidhje furnizimi dhe shkarkimi të testuara para dorëzimit.",
    headline: "Instalime sanitare të realizuara si duhet, që nga dita e parë.",
    intro: "Një instalim sanitar nuk gjykohet ditën kur mbaron, por dy vjet më vonë. Prandaj punojmë me pika të matura, lidhje të pastra dhe test para se muri të mbyllet.",
    scope: [
      "WC dhe rezervuarë, përfshirë rezervuarë të fshehur",
      "Lavamanë dhe mobilier sanitar",
      "Dushe dhe vaska",
      "Rubineta dhe bateri sanitare",
      "Sifonë dhe pika shkarkimi",
      "Lidhje furnizimi me ujë të ftohtë dhe të ngrohtë",
      "Testim i lidhjeve para mbylljes së mureve"
    ],
    outcome: [
      "Pajisje të vendosura në lartësi dhe distanca të matura, jo të improvizuara",
      "Lidhje që mund të kontrollohen më vonë pa u prishur muri",
      "Më pak ndërhyrje pas dorëzimit"
    ],
    image: "images/instalime-sanitare.svg"
  },

  {
    id: "instalime-hidraulike",
    icon: "hidraulike",
    title: "Instalime hidraulike",
    kicker: "Furnizim & presion",
    summary: "Sisteme furnizimi me ujë të ftohtë dhe të ngrohtë, me valvula, degëzime dhe presion të kontrolluar.",
    headline: "Sistem i mirë hidraulik do të thotë presion, rrjedhje dhe funksionim i kontrolluar.",
    intro: "Pjesa që nuk shihet përcakton se si sillet gjithçka që shihet. Furnizimi ndahet me logjikë, me valvula aty ku nesër do të nevojiten.",
    scope: [
      "Furnizim me ujë të ftohtë",
      "Furnizim me ujë të ngrohtë",
      "Linja kryesore dhe degëzime për secilën pikë",
      "Valvula ndarëse për njësi dhe për pajisje",
      "Kolektorë dhe shpërndarje të organizuar",
      "Pompa dhe rregullim presioni, aty ku objekti e kërkon",
      "Provë presioni para mbylljes"
    ],
    outcome: [
      "Presion i qëndrueshëm edhe kur përdoren disa pika njëkohësisht",
      "Mund të mbyllet një pajisje pa e lënë tërë objektin pa ujë",
      "Ndërhyrjet e ardhshme janë më të shpejta dhe më të lira"
    ],
    image: "images/instalime-hidraulike.svg"
  },

  {
    id: "ujesjelles",
    icon: "ujesjelles",
    title: "Ujësjellës",
    kicker: "Nga lidhja hyrëse",
    summary: "Lidhje hyrëse, matës, linja kryesore dhe distribuim i brendshëm i realizuar sipas projektit.",
    headline: "Furnizim i organizuar, nga lidhja hyrëse te secila pikë.",
    intro: "Distribuimi i brendshëm vendoset një herë dhe mbetet aty për vite. Vendosja e valvulave dhe e degëzimeve bëhet duke menduar si do të mirëmbahet.",
    scope: [
      "Lidhje hyrëse dhe nyje matëse",
      "Linja kryesore brenda objektit",
      "Degëzime nëpër kate dhe njësi",
      "Valvula ndarëse në pika të arritshme",
      "Izolim i tubacioneve kundër kondensimit dhe humbjeve termike",
      "Rezervuarë dhe pompa, aty ku objekti i ka të nevojshëm",
      "Kontroll dhe provë e sistemit"
    ],
    outcome: [
      "Presion i shpërndarë në mënyrë të barabartë nëpër pika",
      "Valvula të arritshme, jo të mbyllura brenda mureve",
      "Sistem që mund të zgjerohet pa u rindërtuar"
    ],
    image: "images/ujesjelles.svg"
  },

  {
    id: "kanalizim",
    icon: "kanalizim",
    title: "Kanalizim",
    kicker: "Shkarkim & ventilim",
    summary: "Linja shkarkimi me pjerrësi të saktë, ventilim dhe pika kontrolli për mirëmbajtje.",
    headline: "Rrjedhje e sigurt. Instalime të projektuara për të shmangur problemet.",
    intro: "Shumica e bllokimeve që rikthehen çdo vit nuk janë fatkeqësi — janë pasojë e pjerrësisë së gabuar ose e mungesës së ventilimit. Ne e trajtojmë këtë në fillim.",
    scope: [
      "Kanalizim i brendshëm dhe linja shkarkimi",
      "Pjerrësi dhe organizim i linjave",
      "Ventilim i kanalizimit",
      "Pika shkarkimi dhe rrjedhëse dyshemeje",
      "Lidhje të pajisjeve sanitare me sifonë",
      "Pika kontrolli për pastrim të mëvonshëm",
      "Kontroll dhe testim i rrjedhjes"
    ],
    outcome: [
      "Uji largohet pa u mbajtur nëpër linja",
      "Më pak erë e kthyer nga sifonët",
      "Linjat mund të pastrohen pa u hapur dyshemeja"
    ],
    image: "images/kanalizim.svg"
  },

  {
    id: "tubacione",
    icon: "tubacione",
    title: "Tubacione",
    kicker: "Rrugëtim & fiksim",
    summary: "Rrugëtim i planifikuar, fiksim i rregullt dhe izolim i tubacioneve, me test para mbylljes.",
    headline: "Tubacione të organizuara për funksionim dhe mirëmbajtje afatgjatë.",
    intro: "Materiali zgjidhet sipas objektit dhe projektit, jo sipas asaj që ndodhet në kamion. Rrugëtimi vendoset para se të mbyllet muri, sepse pastaj është vonë.",
    scope: [
      "Planifikim i rrugëtimit para punimeve të mureve",
      "Sisteme PPR, PEX, shumështresore, PVC dhe PP sipas nevojës së objektit",
      "Fiksim dhe mbajtëse në distanca të rregullta",
      "Izolim termik dhe kundër kondensimit",
      "Shënim i linjave aty ku ndihmon mirëmbajtjen",
      "Provë presioni dhe kontroll para mbylljes",
      "Qasje për mirëmbajtje në pikat kritike"
    ],
    outcome: [
      "Linja që dihen ku kalojnë kur nesër duhet një ndërhyrje",
      "Më pak zhurmë dhe lëvizje të tubave",
      "Humbje më të vogla termike te uji i ngrohtë"
    ],
    image: "images/tubacione.svg"
  },

  {
    id: "wc-lavamane",
    icon: "wc",
    title: "WC & lavamanë",
    kicker: "Montim & lidhje",
    summary: "Montim i WC-ve, rezervuarëve të fshehur, lavamanëve dhe aksesorëve me lidhje të kontrolluara.",
    headline: "Montim i pastër dhe lidhje që qëndrojnë.",
    intro: "Nuk jemi shitore pajisjesh. Punojmë me pajisjet që zgjidhni ju dhe kujdesemi që të vendosen drejt, të lidhen mirë dhe të mos lëvizin.",
    scope: [
      "Montim i WC-së në dysheme ose në mur",
      "Rezervuarë të dukshëm dhe të fshehur",
      "Lavamanë, mbajtëse dhe mobilier sanitar",
      "Bide, aty ku parashihet",
      "Aksesorë të banjos",
      "Lidhje furnizimi dhe shkarkimi",
      "Kontroll i shtrëngimit dhe i rrjedhjeve pas montimit"
    ],
    outcome: [
      "Pajisje të nivelizuara dhe të fiksuara mirë në mur ose dysheme",
      "Lidhje pa rrjedhje të vogla që shfaqen pas disa javësh",
      "Silikonim dhe përfundim i pastër"
    ],
    image: "images/wc-lavamane.svg"
  },

  {
    id: "dushe-rubineta",
    icon: "dush",
    title: "Dushe & rubineta",
    kicker: "Detaji përfundimtar",
    summary: "Dushe me bateri të fshehura, rrjedhëse lineare dhe rubineta të montuara e të testuara.",
    headline: "Detajet e vogla bëjnë diferencën në një banjo që funksionon si duhet.",
    intro: "Në dush shihet menjëherë nëse puna është bërë me kujdes: si rrjedh uji te rrjedhësja, si qëndron bateria, si mbaron pllaka rreth saj.",
    scope: [
      "Bateri dushi të dukshme dhe të fshehura",
      "Sisteme me kokë shiu",
      "Bateri termostatike, aty ku parashihet",
      "Rrjedhëse dushi dhe rrjedhëse lineare",
      "Kabina dushi",
      "Bateri kuzhine dhe banjoje",
      "Koordinim me hidroizolimin dhe pllakosjen",
      "Zëvendësim dhe riparim të baterive ekzistuese"
    ],
    outcome: [
      "Uji shkon te rrjedhësja pa u mbledhur në dysheme",
      "Bateri që nuk lëviz kur përdoret",
      "Temperaturë më e qëndrueshme gjatë dushit"
    ],
    image: "images/dushe-rubineta.svg"
  },

  {
    id: "bojlere",
    icon: "bojler",
    title: "Bojlerë & ujë i ngrohtë",
    kicker: "Ngrohje uji",
    summary: "Montim, zëvendësim dhe kontroll i bojlerëve, me valvul sigurie dhe lidhje sipas rregullave.",
    headline: "Ujë i ngrohtë, i sigurt dhe i disponueshëm kur ju nevojitet.",
    intro: "Bojleri është pajisja e vetme sanitare që mban presion dhe temperaturë njëkohësisht. Valvula e sigurisë dhe lidhja e drejtë nuk janë detaj — janë pjesa më e rëndësishme e montimit.",
    scope: [
      "Montim të bojlerit të ri",
      "Zëvendësim të bojlerit ekzistues",
      "Lidhje me ujë të ftohtë dhe të ngrohtë",
      "Valvul sigurie dhe pika shkarkimi",
      "Integrim me sisteme qendrore të ujit të ngrohtë, aty ku ekzistojnë",
      "Diagnostikim kur uji nuk ngrohet ose ngrohet ngadalë",
      "Kontroll dhe mirëmbajtje periodike"
    ],
    outcome: [
      "Ujë i ngrohtë me temperaturë të qëndrueshme",
      "Valvul sigurie funksionale dhe e arritshme",
      "Konsum më i arsyeshëm kur sistemi është i rregulluar drejt"
    ],
    image: "images/bojlere.svg"
  },

  {
    id: "riparime",
    icon: "riparim",
    title: "Riparime & zhbllokime",
    kicker: "Servis",
    summary: "Riparim i rrjedhjeve, valvulave, presionit dhe zhbllokim i lavamanëve, WC-ve dhe tubacioneve.",
    headline: "Diagnostikim i saktë para riparimit.",
    intro: "Një rubinetë që pikon dhe një tub që rrjedh brenda murit duken si i njëjti problem në fillim. Prandaj shikohet burimi para se të hapet çkado.",
    scope: [
      "Rrjedhje uji dhe rubineta që pikojnë",
      "Valvula të dëmtuara ose të bllokuara",
      "Probleme me presionin e ujit",
      "Defekte në shkarkim dhe në rezervuarë",
      "Riparim të tubacioneve",
      "Zhbllokim të lavamanëve, WC-ve dhe dusheve",
      "Zhbllokim të linjave të kanalizimit",
      "Pastrim të linjave, aty ku është i mundur"
    ],
    outcome: [
      "Shkaku identifikohet para se të fillojë puna",
      "Zgjidhje që nuk e kthen të njëjtin problem pas dy javësh",
      "Nëse problemi është i përsëritur, ju themi se çfarë e shkakton"
    ],
    note: "Bllokimet që kthehen vazhdimisht zakonisht nuk zgjidhen me një ndërhyrje sipërfaqësore — ato kërkojnë inspektim më të thellë të linjës.",
    image: "images/riparime.svg"
  },

  {
    id: "zbulim-rrjedhjeve",
    icon: "rrjedhje",
    title: "Kontroll i rrjedhjeve",
    kicker: "Identifikim",
    summary: "Inspektim i tubacioneve dhe i pikave sanitare për të gjetur burimin e një rrjedhjeje.",
    headline: "Para se të hapet muri, duhet të dihet ku është problemi.",
    intro: "Njolla në tavan rrallë ndodhet mbi vendin ku rrjedh uji. Kontrolli fillon te pikat e arritshme dhe ngushtohet nga aty.",
    scope: [
      "Kontroll të rrjedhjeve të dukshme",
      "Kontroll të pikave sanitare dhe lidhjeve",
      "Inspektim të tubacioneve të arritshme",
      "Kontroll të valvulave dhe rakorderive",
      "Vlerësim të zonës së prekur",
      "Identifikim të burimit dhe propozim të zgjidhjes"
    ],
    outcome: [
      "Ndërhyrje e kufizuar vetëm aty ku duhet",
      "Dëme më të vogla në mur, dysheme dhe tavan",
      "E dini se çfarë duhet riparuar para se të fillojnë punimet"
    ],
    note: "Jo çdo rrjedhje mund të lokalizohet pa hapur asgjë. Kur inspektimi vizual nuk mjafton, ju e themi këtë hapur.",
    image: "images/zbulim-rrjedhjeve.svg"
  },

  {
    id: "mirembajtje",
    icon: "mirembajtje",
    title: "Mirëmbajtje",
    kicker: "Parandalim",
    summary: "Kontroll periodik i valvulave, bojlerëve, sifonëve dhe pikave të shkarkimit.",
    headline: "Mirëmbajtja e vogël sot mund të parandalojë ndërhyrje më të mëdha nesër.",
    intro: "Për objekte me shumë pika sanitare — hotele, restorante, zyra, ndërtesa banimi — një kontroll i planifikuar është dukshëm më i lehtë se një ndërhyrje e papritur në orën më të papërshtatshme.",
    scope: [
      "Kontroll të valvulave dhe rakorderive",
      "Kontroll të bojlerëve dhe valvulave të sigurisë",
      "Kontroll të sifonëve",
      "Inspektim të tubacioneve të arritshme",
      "Kontroll për rrjedhje në pikat kryesore",
      "Pastrim të pikave të shkarkimit",
      "Zëvendësim të pjesëve të konsumuara"
    ],
    outcome: [
      "Problemet shihen derisa janë ende të vogla",
      "Më pak ndërprerje të papritura në objekte me shumë përdorues",
      "Historik i qartë i asaj që është kontrolluar dhe ndërruar"
    ],
    image: "images/mirembajtje.svg"
  },

  {
    id: "renovime",
    icon: "renovim",
    title: "Renovime sanitare",
    kicker: "Rindërtim i plotë",
    summary: "Zëvendësim i plotë i instalimeve të vjetra, riorganizim i pikave dhe montim i pajisjeve të reja.",
    headline: "Nga instalimet e vjetra te një sistem modern dhe funksional.",
    intro: "Në një renovim, pjesa më e vështirë nuk janë pajisjet e reja — është ajo që fshihet pas mureve dhe që zakonisht nuk përputhet me atë që tregon plani i vjetër.",
    scope: [
      "Heqje të instalimeve ekzistuese",
      "Zëvendësim të tubacioneve të vjetra",
      "Riorganizim të pikave sanitare",
      "Kanalizim dhe linja të reja shkarkimi",
      "WC, lavamanë, dushe dhe vaska",
      "Bojlerë dhe sisteme të ujit të ngrohtë",
      "Rubineta dhe bateri sanitare",
      "Testim, montim dhe dorëzim"
    ],
    outcome: [
      "Pika sanitare të vendosura sipas mënyrës si e përdorni hapësirën sot",
      "Instalime të reja që nuk lidhen me tuba të vjetër të harruar",
      "Banjo ose kuzhinë që funksionon, jo vetëm që duket mirë"
    ],
    image: "images/renovime.svg"
  }
];

/* ---------------------------------------------------------------------
   4. NGA FURNIZIMI TE SHKARKIMI
   Fazat e sistemit të plotë sanitar.
   --------------------------------------------------------------------- */
const systemFlow = [
  { code: "01", title: "Furnizimi me ujë",  note: "Lidhja hyrëse, matësi dhe valvula kryesore." },
  { code: "02", title: "Distribuimi",       note: "Linja kryesore dhe degëzimet nëpër objekt." },
  { code: "03", title: "Valvulat",          note: "Ndarje për njësi dhe për pajisje, në pika të arritshme." },
  { code: "04", title: "Pikat sanitare",    note: "WC, lavaman, dush, kuzhinë — furnizim i ftohtë dhe i ngrohtë." },
  { code: "05", title: "Shkarkimi",         note: "Sifonët dhe lidhjet e secilës pajisje." },
  { code: "06", title: "Kanalizimi",        note: "Linjat kryesore, pjerrësia dhe ventilimi." }
];

/* ---------------------------------------------------------------------
   5. INSTALIME PËR OBJEKTE TË REJA
   --------------------------------------------------------------------- */
const newBuild = [
  { code: "01", title: "Projekti dhe plani",  note: "Përcaktohen pikat sanitare dhe rrugëtimi i tubacioneve para se të fillojnë muret." },
  { code: "02", title: "Tubacionet",          note: "Vendosen linjat e furnizimit dhe të shkarkimit, me fiksim dhe izolim." },
  { code: "03", title: "Testimi",             note: "Provë presioni dhe kontroll i rrjedhjes derisa gjithçka është ende e hapur." },
  { code: "04", title: "Pajisjet sanitare",   note: "Montohen WC, lavamanë, dushe, bateri dhe bojlerë pas punimeve përfundimtare." },
  { code: "05", title: "Komisionimi",         note: "Sistemi vihet në punë dhe kontrollohet pikë për pikë." },
  { code: "06", title: "Dorëzimi",            note: "Dorëzohet puna me shpjegim të valvulave dhe të pikave të kontrollit." }
];

/* ---------------------------------------------------------------------
   6. RENOVIME — RRJEDHA E PROJEKTIT
   --------------------------------------------------------------------- */
const renovationFlow = [
  { code: "01", title: "Gjendja ekzistuese", note: "Shihet çfarë ka realisht pas murit, jo çfarë tregon plani i vjetër." },
  { code: "02", title: "Heqja",              note: "Largohen instalimet dhe pajisjet e vjetra." },
  { code: "03", title: "Instalimet e reja",  note: "Vendosen tubacione dhe pika të reja sipas përdorimit të sotëm." },
  { code: "04", title: "Testimi",            note: "Provohet sistemi para se muret dhe dyshemetë të mbyllen." },
  { code: "05", title: "Pajisjet sanitare",  note: "Montohen pajisjet, bateritë dhe aksesorët." },
  { code: "06", title: "Përfundimi",         note: "Kontroll i fundit, pastrim dhe dorëzim i punës." }
];

/* ---------------------------------------------------------------------
   7. PROBLEME TË ZAKONSHME (seksioni i servisit)
   --------------------------------------------------------------------- */
const repairIssues = [
  "Rrjedhje uji",
  "Rubinetë që pikon",
  "Lavaman i bllokuar",
  "WC i bllokuar",
  "Dush që rrjedh ngadalë",
  "Presion i dobët i ujit",
  "Bojler pa ujë të ngrohtë",
  "Valvul e bllokuar",
  "Erë nga kanalizimi",
  "Rezervuar që rrjedh",
  "Tub i dëmtuar",
  "Njollë lagështie në mur"
];

/* ---------------------------------------------------------------------
   8. LLOJET E OBJEKTEVE
   --------------------------------------------------------------------- */
const buildings = [
  { title: "Shtëpi",             note: "Instalime të reja, renovime dhe riparime." },
  { title: "Banesa",             note: "Punë brenda njësisë, me kujdes ndaj fqinjëve dhe linjave të përbashkëta." },
  { title: "Vila",               note: "Sisteme me shumë pika dhe kate të ndryshme." },
  { title: "Ndërtesa banimi",    note: "Linja kryesore, degëzime dhe valvula për secilën njësi." },
  { title: "Zyre",               note: "Bloqe sanitare dhe kuzhina të vogla për stafin." },
  { title: "Hotele",             note: "Shumë pika sanitare dhe nevojë reale për mirëmbajtje të planifikuar." },
  { title: "Restorante",         note: "Kuzhina, shkarkime dhe furnizim me ujë të ngrohtë." },
  { title: "Klinika",            note: "Pika sanitare ku pastërtia dhe funksionimi nuk mund të presin." },
  { title: "Shkolla",            note: "Bloqe sanitare me përdorim intensiv." },
  { title: "Qendra tregtare",    note: "Sanitari publike dhe linja të gjata shkarkimi." },
  { title: "Objekte komerciale", note: "Zgjidhje sipas destinimit të hapësirës." },
  { title: "Objekte industriale", note: "Furnizim dhe shkarkim për ambiente pune." }
];

/* ---------------------------------------------------------------------
   9. PSE ZONE SANITARY SYSTEMS
   --------------------------------------------------------------------- */
const reasons = [
  { title: "Instalime profesionale",     note: "Pika të matura, lidhje të pastra dhe punë që mbaron ashtu si ka filluar." },
  { title: "Tubacione të organizuara",   note: "Rrugëtim i planifikuar, fiksim i rregullt dhe izolim aty ku duhet." },
  { title: "Diagnostikim para punës",    note: "Shikohet shkaku para se të hapet muri ose të ndërrohet pajisja." },
  { title: "Testim para mbylljes",       note: "Sistemi provohet derisa është ende i arritshëm, jo pasi të pllakoset." },
  { title: "Zgjidhje sipas objektit",    note: "Një banesë dhe një hotel nuk trajtohen me të njëjtin plan." },
  { title: "Renovime të plota",          note: "Nga heqja e instalimeve të vjetra deri te montimi i pajisjeve të reja." },
  { title: "Mirëmbajtje dhe servisim",   note: "Kontrolle periodike dhe ndërhyrje kur diçka prishet." },
  { title: "Fokus te funksionaliteti",   note: "Rrjedhje e kontrolluar, presion i qëndrueshëm, shkarkim i duhur." }
];

/* ---------------------------------------------------------------------
   10. SI FUNKSIONON
   --------------------------------------------------------------------- */
const steps = [
  { title: "Na kontaktoni",                    note: "Telefononi ose dërgoni kërkesën me shërbimet që ju interesojnë." },
  { title: "Analizojmë problemin ose projektin", note: "Pyesim për objektin, gjendjen dhe çfarë prisni si rezultat." },
  { title: "Inspektojmë instalimet",           note: "Shikojmë pikat sanitare, tubacionet dhe qasjen në terren." },
  { title: "Përcaktojmë zgjidhjen",            note: "Bien dakord për punën, materialet dhe rendin e ndërhyrjeve." },
  { title: "Realizojmë punën",                 note: "Instalim, riparim ose renovim, sipas asaj që u caktua." },
  { title: "Testojmë sistemin",                note: "Provë presioni, kontroll rrjedhjeje dhe kontroll i shkarkimit." },
  { title: "Montojmë dhe kontrollojmë pajisjet", note: "Vendosen pajisjet sanitare dhe kontrollohet secila pikë." },
  { title: "Dorëzojmë punën",                  note: "Ju tregojmë valvulat, pikat e kontrollit dhe mbetemi në dispozicion." }
];

/* ---------------------------------------------------------------------
   11. OPSIONET NË FORMULAR
   --------------------------------------------------------------------- */
const quoteOptions = [
  "Instalime sanitare",
  "Instalime hidraulike",
  "Ujësjellës",
  "Kanalizim",
  "Tubacione",
  "WC / Lavaman",
  "Dush",
  "Rubinetë",
  "Bojler",
  "Zhbllokim",
  "Riparim",
  "Mirëmbajtje",
  "Renovim"
];

const buildingTypes = [
  "Shtëpi", "Banesë", "Vilë", "Ndërtesë banimi", "Zyre", "Hotel",
  "Restorant", "Klinikë", "Shkollë", "Objekt komercial", "Objekt industrial"
];

window.ZONE_SANITARY = {
  DISPLAY_PHONE, CALL_PHONE, WHATSAPP, EMAIL, COVERAGE, ORAR,
  TEXT, services, systemFlow, newBuild, renovationFlow,
  repairIssues, buildings, reasons, steps, quoteOptions, buildingTypes
};
