export interface TransformationItem {
  id: string;
  name: string;
  age: number;
  duration: string;
  goal: string;
  weightChange: string;
  bodyFatChange: string;
  story: string;
  category: 'dimagrimento' | 'ipertrofia' | 'ricomposizione';
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  forWho: string;
  iconName: string;
}

export interface MethodStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  program: string;
  duration: string;
  quote: string;
}

export interface FacilitySpotlight {
  id: string;
  title: string;
  category: string;
  description: string;
  specs: string[];
}

export const GYM_CONTACTS = {
  name: "Olympia Gym DS",
  coach: "Denj Settimo",
  studioBrand: "Studio Personal Coaching DS",
  address: "Via Pietro Mascagni",
  city: "Piazza Armerina",
  province: "EN",
  cap: "94015",
  country: "Italia",
  phoneFormatted: "333 3700628",
  phoneRaw: "+393333700628",
  phoneTel: "tel:+393333700628",
  whatsappNumber: "393333700628",
  whatsappUrl: "https://wa.me/393333700628?text=Ciao%2C%20vorrei%20ricevere%20informazioni%20sui%20vostri%20percorsi%20di%20allenamento.",
  instagramUsername: "olympiagymds",
  instagramUrl: "https://www.instagram.com/olympiagymds/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Via+Pietro+Mascagni+94015+Piazza+Armerina+EN",
  hours: [
    { days: "Lunedì - Venerdì", time: "07:30 - 21:30" },
    { days: "Sabato", time: "08:30 - 18:00" },
    { days: "Domenica", time: "Chiuso (Sessioni speciali su prenotazione)" }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "personal-training-1to1",
    title: "Personal Training 1-to-1",
    subtitle: "Affiancamento esclusivo in studio",
    description: "Sessioni individuali di allenamento con Denj Settimo. Correzione biomeccanica millimetrica di ogni ripetizione, gestione dell'intensità e focus assoluto sui tuoi parametri fisici.",
    benefits: [
      "Attenzione al 100% durante tutta la sessione",
      "Controllo posturale e prevenzione infortuni",
      "Massimizzazione del reclutamento muscolare",
      "Adattamento carichi in tempo reale"
    ],
    forWho: "Chi vuole la massima efficienza e risultati tangibili senza perdere tempo in palestra da solo.",
    iconName: "UserCheck"
  },
  {
    id: "ricomposizione-corporea",
    title: "Ricomposizione Corporea",
    subtitle: "Massa magra e riduzione adipe",
    description: "Il protocollo ideale per rimodellare il fisico: perdere massa grassa preservando e aumentando la massa muscolare attraverso un perfetto equilibrio tra stimolo meccanico e recupero.",
    benefits: [
      "Miglioramento del rapporto muscolo/grasso",
      "Aumento del metabolismo basale",
      "Definizione delle linee muscolari",
      "Nessun effetto yo-yo o deperimento"
    ],
    forWho: "Uomini e donne che vogliono un corpo tonico, compatto e atletico, non semplicemente pesare di meno sulla bilancia.",
    iconName: "TrendingUp"
  },
  {
    id: "dimagrimento-definizione",
    title: "Dimagrimento & Definizione",
    subtitle: "Perdita di peso progressiva e sana",
    description: "Percorso strutturato per bruciare grasso ostinato salvaguardando il tono muscolare. Strategie di allenamento ad alto impatto metabolico con monitoraggio costante delle circonferenze.",
    benefits: [
      "Perdita di centimetri nei punti critici",
      "Mantenimento di forza e vitalità",
      "Supporto costante e motivazione continua",
      "Strategia sostenibile sul lungo termine"
    ],
    forWho: "Chi cerca una reale trasformazione fisica senza diete estreme o sessioni infinite di cardio noioso.",
    iconName: "Flame"
  },
  {
    id: "ipertrofia-massa",
    title: "Aumento Massa Muscolare",
    subtitle: "Costruzione muscolare e densità",
    description: "Metodologia scientifica di sovraccarico progressivo mirata all'ipertrofia. Programmazione su misura con split calibrati, gestione del volume efficace e lavoro su gruppi carenti.",
    benefits: [
      "Aumento documentato di volume e spessore",
      "Sviluppo simmetrico e proporzionato",
      "Progressione calcolata dei carichi",
      "Esercizi multiarticolari e macchinari di isolamento"
    ],
    forWho: "Chi vuole costruire un fisico imponente, denso e forte con una programmazione rigorosa.",
    iconName: "Dumbbell"
  },
  {
    id: "tonificazione-postura",
    title: "Tonificazione & Postura",
    subtitle: "Compattezza, armonia e benessere",
    description: "Rinforzo della muscolatura profonda, glutei, addome e correzione degli atteggiamenti viziati dalla sedentarietà o dal lavoro sedentario.",
    benefits: [
      "Glutei e addome più tonici e reattivi",
      "Eliminazione di tensioni a schiena e collo",
      "Migliore postura e sicurezza nei movimenti",
      "Benessere generale ed energia quotidiana"
    ],
    forWho: "Donne e uomini che desiderano rimodellare il corpo eliminando i dolori posturali quotidiani.",
    iconName: "ShieldCheck"
  },
  {
    id: "preparazione-fisica",
    title: "Preparazione Atletica",
    subtitle: "Forza, potenza ed esplosività",
    description: "Conditioning atletico avanzato per sportivi (calcio, arti marziali, running, tennis) o per superamento di prove fisiche per concorsi nelle forze dell'ordine.",
    benefits: [
      "Incremento di potenza esplosiva e velocità",
      "Resistenza lattacida e cardiovascolare",
      "Miglioramento dell'agilità e mobilità",
      "Programmi specifici per concorsi militari/VFP"
    ],
    forWho: "Atleti e candidati a concorsi pubblici che richiedono parametri atletici precisi e certificati.",
    iconName: "Activity"
  },
  {
    id: "programmi-personalizzati",
    title: "Programmi & Coaching Ibrido",
    subtitle: "Scheda su misura e monitoraggio",
    description: "Schede di allenamento create da Denj Settimo dopo attenta anamnesi, con video analisi dell'esecuzione, check settimanali e aggiornamenti continui per allenarti in autonomia.",
    benefits: [
      "Schede strutturate sui tuoi attrezzi e giorni disponibili",
      "Video verifiche delle alzate chiave via WhatsApp",
      "Check periodico delle misure e feedback costante",
      "Flessibilità oraria totale"
    ],
    forWho: "Chi vuole la guida di Denj Settimo anche con orari variabili o allenamenti indipendenti.",
    iconName: "CalendarClock"
  }
];

export const METHOD_STEPS: MethodStep[] = [
  {
    number: "01",
    title: "VALUTAZIONE INIZIALE",
    subtitle: "Anamnesi & Biomeccanica",
    description: "Nessun percorso parte a caso. Analizziamo la tua storia motoria, eventuali limitazioni articolari, abitudini quotidiane e fissiamo obiettivi misurabili.",
    details: [
      "Colloquio individuale conoscitivo",
      "Analisi posturale e test di mobilità",
      "Rilevazione parametri di partenza (peso, foto, circonferenze)",
      "Definizione chiara della timeline e traguardi"
    ]
  },
  {
    number: "02",
    title: "PROGRAMMAZIONE",
    subtitle: "Strategia su misura",
    description: "Creazione del piano di allenamento specifico per il tuo biotipo e i tuoi impegni. Niente schede standard scaricate da internet: ogni volume e carico è cucito su di te.",
    details: [
      "Calcolo del volume settimanale ottimale",
      "Selezione esercizi per la tua conformazione biomeccanica",
      "Pianificazione del sovraccarico progressivo",
      "Integrazione di mobilità e riscaldamento specifico"
    ]
  },
  {
    number: "03",
    title: "ALLENAMENTO GUIDATO",
    subtitle: "Tecnica, Intensità e Sicurezza",
    description: "L'esecuzione fa la differenza tra un esercizio inutile e uno che trasforma il muscolo. Imparerai a spingere con la corretta traiettoria senza disperdere energie né rischiare infortuni.",
    details: [
      "Spiegazione del 'mind-muscle connection'",
      "Cura meticolosa della traiettoria e del respiro",
      "Intensità reale ad ogni serie target (RPE / RIR)",
      "Ambiente motivante e privo di distrazioni"
    ]
  },
  {
    number: "04",
    title: "MONITORAGGIO COSTANTE",
    subtitle: "Dati, Check e Adattamenti",
    description: "Il corpo cambia e il programma deve evolversi con esso. Misuriamo i progressi ogni 2-4 settimane, rimodulando carichi, serie e stimoli per continuare a progredire senza stalli.",
    details: [
      "Check periodici delle circonferenze e del peso",
      "Confronto fotografico dell'evoluzione estetica",
      "Riadattamento dei parametri di carico",
      "Supporto diretto via WhatsApp tra una sessione e l'altra"
    ]
  }
];

export const TRANSFORMATIONS_DATA: TransformationItem[] = [
  {
    id: "trans-1",
    name: "Marco C.",
    age: 32,
    duration: "16 Settimane",
    goal: "Ricomposizione Corporea & Definizione",
    weightChange: "-9.4 kg grasso",
    bodyFatChange: "Da 22% a 11% BF",
    story: "Arrivato con anni di tentativi fai-da-te e un metabolismo bloccato. Con 3 sessioni settimanali strutturate e sovraccarico progressivo ha dimezzato la percentuale di massa grassa rivelando un addome cesellato e spalle piene.",
    category: "ricomposizione",
    highlights: ["-14 cm girovita", "+2.8 kg massa magra", "Squat da 70kg a 130kg"]
  },
  {
    id: "trans-2",
    name: "Elena G.",
    age: 27,
    duration: "14 Settimane",
    goal: "Tonificazione & Glutei",
    weightChange: "-6.2 kg peso totale",
    bodyFatChange: "-7% massa grassa",
    story: "Cercava tonificazione alle gambe e glutei senza ingrossare le cosce. Con esercizi specifici per la catena cinetica posteriore e cura dell'intensità ha trasformato completamente la silhouette.",
    category: "dimagrimento",
    highlights: ["Rimodellamento glutei", "Cellulite visibilmente ridotta", "Postura eretta ed elegante"]
  },
  {
    id: "trans-3",
    name: "Salvatore P.",
    age: 39,
    duration: "24 Settimane",
    goal: "Ipertrofia & Spessore Muscolare",
    weightChange: "+6.8 kg massa muscolare",
    bodyFatChange: "Massa grassa stabile (<12%)",
    story: "Fisico longilineo con difficoltà storica a prendere peso. La programmazione mirata sui fondamentali e l'incremento di densità di allenamento hanno costruito schiena a V e braccia potenti.",
    category: "ipertrofia",
    highlights: ["+5 cm circonferenza braccio", "+8 cm circonferenza torace", "Panca piana a 120kg"]
  },
  {
    id: "trans-4",
    name: "Davide R.",
    age: 45,
    duration: "20 Settimane",
    goal: "Ricomposizione & Salute Generale",
    weightChange: "-13.5 kg",
    bodyFatChange: "Da 26% a 14% BF",
    story: "Lavoro d'ufficio e dolori lombari costanti. In 5 mesi ha perso oltre 13 chili, eliminato completamente i dolori alla schiena e ritrovato l'energia dei vent'anni.",
    category: "dimagrimento",
    highlights: ["Zero dolori lombari", "Circonferenza addome -18cm", "Energia e vitalità raddoppiate"]
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Giuseppe Nasello",
    role: "Professionista",
    location: "Piazza Armerina",
    rating: 5,
    program: "Personal Training 1-to-1",
    duration: "Cliente da 10 mesi",
    quote: "Non è la solita palestra dove ti mollano una scheda stampata e ti arrangi. Denj segue ogni singola ripetizione con una precisione chirurgica. I risultati che ho ottenuto in 6 mesi qui superano 4 anni di palestre tradizionali."
  },
  {
    id: "test-2",
    name: "Chiara Spina",
    role: "Insegnante",
    location: "Piazza Armerina",
    rating: 5,
    program: "Ricomposizione Corporea",
    duration: "Cliente da 6 mesi",
    quote: "Avevo paura che sollevare pesi mi rendesse 'grossa'. Denj mi ha fatto capire la scienza dietro l'allenamento: oggi ho un fisico asciutto, glutei alti e una forza che non avrei mai immaginato di avere."
  },
  {
    id: "test-3",
    name: "Roberto Arena",
    role: "Imprenditore",
    location: "Enna / Piazza Armerina",
    rating: 5,
    program: "Programmazione Personalizzata",
    duration: "Cliente da 1 anno",
    quote: "L'ambiente all'Olympia Gym DS è serio, curato e focalizzato. Macchinari di altissimo livello, pulizia impeccabile e soprattutto un coach che sa esattamente cosa sta facendo. Consigliatissimo a chi vuole risultati veri."
  },
  {
    id: "test-4",
    name: "Alessio Messina",
    role: "Studente Universitario",
    location: "Piazza Armerina",
    rating: 5,
    program: "Aumento Massa Muscolare",
    duration: "Cliente da 8 mesi",
    quote: "Denj Settimo è una garanzia. Ti insegna la disciplina, la corretta traiettoria di spinta e non ti lascia mollare. In 8 mesi sono passato da un fisico scheletrico a una corporatura muscolare e atletica."
  }
];

export const FACILITY_HIGHLIGHTS: FacilitySpotlight[] = [
  {
    id: "fac-1",
    title: "Area Pesi Liberi & Manubri Heavy Duty",
    category: "Forza & Ipertrofia",
    description: "Rastrelliera completa con manubri da 1 a 50kg, bilancieri olimpionici calibrati da 20kg e bumper plates per sessioni di spinta e trazione senza limiti.",
    specs: ["Dumbbells 1-50 kg in uretano", "Bilancieri olimpionici calibrati", "Panchine inclinabili regolabili ad alta stabilità"]
  },
  {
    id: "fac-2",
    title: "Pedane Stacco & Power Racks",
    category: "Fondamentali & Sicurezza",
    description: "Postazioni squat e stacco con barre di sicurezza regolabili e pedane anti-rimbalzo per eseguire i grandi sollevamenti con la massima stabilità biomeccanica.",
    specs: ["Power Racks con pin di sicurezza", "Pedana in gomma ad alta densità", "Cinture e accessori da sollevamento a disposizione"]
  },
  {
    id: "fac-3",
    title: "Macchinari Biomeccanici di Isolamento",
    category: "Isolamento & Tensione Continua",
    description: "Pulegge regolabili, lat machine a traiettoria convergente, leg press a 45 gradi e macchinari di isolamento progettati per mantenere tensione continua sul muscolo target.",
    specs: ["Cavetteria multifunzione regolabile", "Leg Press 45° con cuscinetti fluidi", "Hack Squat & Leg Curl ergonomici"]
  },
  {
    id: "fac-4",
    title: "Studio Personal Coaching DS Riservato",
    category: "1-to-1 Dedicato",
    description: "Spazio esclusivo riservato alle sessioni one-to-one con Denj Settimo: valutazione iniziale, test posturali e allenamento senza code o sguardi indiscreti.",
    specs: ["Massima riservatezza e concentrazione", "Attrezzatura riservata alla sessione", "Climatizzazione e acustica dedicata"]
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    tag: "COACHING",
    caption: "La costanza batte il talento ogni volta che il talento smette di lavorare. Sessione di stacco con focus sul blocco scapolare e spinta di gambe.",
    likes: 184,
    comments: 24,
    date: "2 giorni fa"
  },
  {
    id: "ig-2",
    tag: "TRANSFORMATION",
    caption: "16 settimane di pura dedizione. -11kg e una nuova consapevolezza del proprio corpo. Il metodo non mente.",
    likes: 295,
    comments: 41,
    date: "5 giorni fa"
  },
  {
    id: "ig-3",
    tag: "DISCIPLINA",
    caption: "Non aspettare il lunedì giusto. Inizia oggi con ciò che hai. Olympia Gym DS ti aspetta in Via Pietro Mascagni.",
    likes: 212,
    comments: 18,
    date: "1 settimana fa"
  },
  {
    id: "ig-4",
    tag: "METODO DS",
    caption: "Perché la traiettoria del gomito cambia tutto nell'ipertrofia del gran dorsale. Tecnica prima dei carichi.",
    likes: 340,
    comments: 52,
    date: "2 settimane fa"
  }
];
