// AI Job Assistant - OpenAI Integration
// Generates intelligent follow-up questions and final job descriptions

interface Question {
  id: string;
  question: string;
  type: 'text' | 'checkbox' | 'radio' | 'number' | 'select';
  options?: string[];
  required?: boolean;
  placeholder?: string;
  conditionalOn?: string;
  conditionalValue?: string;
}

// ==========================================
// PREDEFINED QUESTIONS PER CATEGORY
// ==========================================

export const jobQuestions: Record<string, Question[]> = {
  'Baderomsrenovering': [
    {
      id: 'desiredBudget',
      question: 'Hva er ditt ønskede budsjett for denne jobben?',
      type: 'radio',
      options: [
        'Under 50 000 kr',
        '50 000 - 100 000 kr',
        '100 000 - 200 000 kr',
        '200 000 - 300 000 kr',
        'Over 300 000 kr',
        'Vet ikke / Ønsker pristilbud'
      ],
      required: true
    },
    {
      id: 'size',
      question: 'Hvor stort er badet (ca. antall kvm)?',
      type: 'number',
      placeholder: 'F.eks. 6',
      required: true
    },
    {
      id: 'scope',
      question: 'Hva ønsker du å bytte ut?',
      type: 'checkbox',
      options: [
        'Fliser (gulv)',
        'Fliser (vegger)',
        'Servant og toalett',
        'Dusjkabinett',
        'Badekar',
        'Varmekabler i gulv',
        'Ventilasjon',
        'Belysning',
        'Maling'
      ],
      required: true
    },
    {
      id: 'materials',
      question: 'Har du valgt materialer selv?',
      type: 'radio',
      options: [
        'Ja, har kjøpt alt',
        'Ja, har valgt noe',
        'Nei, håndverker leverer alt',
        'Trenger hjelp med å velge'
      ],
      required: true
    },
    {
      id: 'materialDetails',
      question: 'Hvilke materialer har du valgt? (valgfritt)',
      type: 'text',
      placeholder: 'F.eks. Geberit servant, Porcelanosa fliser...',
      conditionalOn: 'materials',
      conditionalValue: 'Ja, har valgt noe'
    },
    {
      id: 'propertyType',
      question: 'Bor du i leilighet eller hus?',
      type: 'radio',
      options: ['Leilighet', 'Hus'],
      required: true
    },
    {
      id: 'floor',
      question: 'Hvilken etasje?',
      type: 'number',
      placeholder: 'F.eks. 3',
      conditionalOn: 'propertyType',
      conditionalValue: 'Leilighet'
    },
    {
      id: 'access',
      question: 'Tilkomst',
      type: 'checkbox',
      options: [
        'Heis tilgjengelig',
        'God tilkomst for materialer',
        'Kan plassere søppelcontainer',
        'Parkering tilgjengelig for håndverker'
      ]
    },
    {
      id: 'alternative',
      question: 'Har du alternativt bad som kan brukes under arbeidet?',
      type: 'radio',
      options: ['Ja', 'Nei'],
      required: true
    },
    {
      id: 'timeline',
      question: 'Når ønsker du at arbeidet starter?',
      type: 'radio',
      options: [
        'Så snart som mulig',
        'Innen 2 uker',
        'Innen 1 måned',
        'Innen 3 måneder',
        'Fleksibel'
      ],
      required: true
    }
  ],

  'ror': [ // Rørleggerarbeid
    {
      id: 'desiredBudget',
      question: 'Hva er ditt ønskede budsjett for denne jobben?',
      type: 'radio',
      options: [
        'Under 10 000 kr',
        '10 000 - 30 000 kr',
        '30 000 - 50 000 kr',
        '50 000 - 100 000 kr',
        'Over 100 000 kr',
        'Vet ikke / Ønsker pristilbud'
      ],
      required: true
    },
    {
      id: 'workType',
      question: 'Hva skal gjøres?',
      type: 'radio',
      options: [
        'Lekkasje (akutt)',
        'Installere nytt',
        'Bytte gammelt',
        'Oppgradering',
        'Vedlikehold',
        'Annet'
      ],
      required: true
    },
    {
      id: 'specificJob',
      question: 'Hva skal installeres/byttes?',
      type: 'checkbox',
      options: [
        'Servant/toalett',
        'Dusj/badekar',
        'Varmtvannstank',
        'Vannrør',
        'Avløpsrør',
        'Varmekabler',
        'Annet'
      ],
      required: true
    },
    {
      id: 'age',
      question: 'Hvor gammelt er anlegget (ca. år)?',
      type: 'number',
      placeholder: 'F.eks. 30'
    },
    {
      id: 'materials',
      question: 'Har du kjøpt utstyr?',
      type: 'radio',
      options: [
        'Ja, har alt',
        'Ja, har noe',
        'Nei, håndverker leverer',
        'Usikker, trenger råd'
      ],
      required: true
    },
    {
      id: 'location',
      question: 'Hvor er arbeidet?',
      type: 'checkbox',
      options: [
        'Bad',
        'Kjøkken',
        'Kjeller',
        'Vaskerom',
        'Utvendig',
        'Annet'
      ]
    },
    {
      id: 'access',
      question: 'Tilkomst',
      type: 'checkbox',
      options: [
        'Lett tilgang til rør',
        'Må åpne gulv/vegger',
        'God adkomst for materialer',
        'Parkering tilgjengelig'
      ]
    },
    {
      id: 'urgency',
      question: 'Hastegrad',
      type: 'radio',
      options: [
        'Akutt (innen 24 timer)',
        'Haster (innen uke)',
        'Normal (innen måned)',
        'Fleksibel'
      ],
      required: true
    },
    {
      id: 'waterOff',
      question: 'Kan vannet være avstengt under arbeid?',
      type: 'radio',
      options: ['Ja', 'Nei, må ha vann'],
      required: true
    }
  ],

  'elektrisk': [ // Elektrisk arbeid
    {
      id: 'desiredBudget',
      question: 'Hva er ditt ønskede budsjett for denne jobben?',
      type: 'radio',
      options: [
        'Under 5 000 kr',
        '5 000 - 15 000 kr',
        '15 000 - 30 000 kr',
        '30 000 - 50 000 kr',
        'Over 50 000 kr',
        'Vet ikke / Ønsker pristilbud'
      ],
      required: true
    },
    {
      id: 'workType',
      question: 'Hva skal gjøres?',
      type: 'checkbox',
      options: [
        'Installere nye uttak/brytere',
        'Oppgradering av sikringskap',
        'Installere belysning',
        'Feilsøking',
        'Komplett ny installasjon',
        'Annet'
      ],
      required: true
    },
    {
      id: 'quantity',
      question: 'Hvor mange uttak/brytere skal installeres?',
      type: 'number',
      placeholder: 'F.eks. 8'
    },
    {
      id: 'rooms',
      question: 'Hvor mange rom berøres?',
      type: 'number',
      placeholder: 'F.eks. 2'
    },
    {
      id: 'grooving',
      question: 'Skal det graves/spores i vegger?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke'],
      required: true
    },
    {
      id: 'age',
      question: 'Hvor gammelt er anlegget?',
      type: 'select',
      options: [
        'Ukjent',
        'Under 10 år',
        '10-20 år',
        '20-40 år',
        'Over 40 år'
      ]
    },
    {
      id: 'grounded',
      question: 'Er anlegget jordet?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke']
    },
    {
      id: 'materials',
      question: 'Har du kjøpt utstyr selv?',
      type: 'radio',
      options: [
        'Ja, har alt',
        'Ja, har noe',
        'Nei, håndverker leverer',
        'Trenger råd'
      ]
    },
    {
      id: 'access',
      question: 'Tilkomst',
      type: 'checkbox',
      options: [
        'Lett tilgang til sikringskap',
        'Møbler kan flyttes',
        'Arbeid i trange rom/loft',
        'Parkering tilgjengelig'
      ]
    },
    {
      id: 'powerOff',
      question: 'Kan strømmen være av i perioder?',
      type: 'radio',
      options: ['Ja', 'Nei, må ha strøm'],
      required: true
    },
    {
      id: 'approval',
      question: 'Kreves det godkjenning/ferdigattest?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke']
    }
  ],

  'trevare': [ // Snekkerarbeid / Tømrer
    {
      id: 'desiredBudget',
      question: 'Hva er ditt ønskede budsjett for denne jobben?',
      type: 'radio',
      options: [
        'Under 20 000 kr',
        '20 000 - 50 000 kr',
        '50 000 - 100 000 kr',
        '100 000 - 200 000 kr',
        'Over 200 000 kr',
        'Vet ikke / Ønsker pristilbud'
      ],
      required: true
    },
    {
      id: 'workType',
      question: 'Hva skal gjøres?',
      type: 'radio',
      options: [
        'Kledning/panel (vegg/fasade)',
        'Bygging (terrasse, bod, etc.)',
        'Reparasjon',
        'Installasjon (dører, vinduer)',
        'Tilpasning/endring',
        'Annet'
      ],
      required: true
    },
    {
      id: 'claddingType',
      question: 'Type kledning?',
      type: 'radio',
      options: [
        'Liggende kledning',
        'Stående kledning',
        'Begge',
        'Vet ikke / trenger råd'
      ],
      conditionalOn: 'workType',
      conditionalValue: 'Kledning/panel (vegg/fasade)'
    },
    {
      id: 'wallSize',
      question: 'Størrelse på vegg(er)?',
      type: 'text',
      placeholder: 'F.eks. 12m lang x 8m høy, eller totalt 96 kvm',
      conditionalOn: 'workType',
      conditionalValue: 'Kledning/panel (vegg/fasade)',
      required: true
    },
    {
      id: 'claddingMaterial',
      question: 'Hvilken type kledning ønsker du?',
      type: 'checkbox',
      options: [
        'Panel (furukledning)',
        'Stående bord (vertikalt)',
        'Liggende bord (horisontalt)',
        'Trepanel (treprofil)',
        'Fiber-sement (eternit)',
        'Vinyl/plast',
        'Vet ikke / trenger råd'
      ],
      conditionalOn: 'workType',
      conditionalValue: 'Kledning/panel (vegg/fasade)'
    },
    {
      id: 'removeOld',
      question: 'Skal gammel kledning fjernes først?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke'],
      conditionalOn: 'workType',
      conditionalValue: 'Kledning/panel (vegg/fasade)'
    },
    {
      id: 'surfaceTreatment',
      question: 'Overflatebehandling?',
      type: 'radio',
      options: [
        'Maling (oppgi farge)',
        'Beis/Lasur',
        'Treolje',
        'Ubehandlet',
        'Håndverker bestemmer',
        'Vet ikke'
      ],
      conditionalOn: 'workType',
      conditionalValue: 'Kledning/panel (vegg/fasade)'
    },
    {
      id: 'color',
      question: 'Hvilken farge ønsker du? (hvis maling/beis)',
      type: 'text',
      placeholder: 'F.eks. hvit, sort, rød, naturlig tre...',
      conditionalOn: 'surfaceTreatment',
      conditionalValue: 'Maling (oppgi farge)'
    },
    {
      id: 'scope',
      question: 'Omfang',
      type: 'text',
      placeholder: 'F.eks. 20 kvm terrasse, 3 dører...',
      required: true
    },
    {
      id: 'location',
      question: 'Innendørs eller utendørs?',
      type: 'radio',
      options: ['Innendørs', 'Utendørs', 'Begge'],
      required: true
    },
    {
      id: 'materials',
      question: 'Har du materialer?',
      type: 'radio',
      options: [
        'Ja, har alt',
        'Ja, har noe',
        'Nei, håndverker leverer',
        'Trenger hjelp med valg'
      ],
      required: true
    },
    {
      id: 'woodType',
      question: 'Type tre/materiale ønsket?',
      type: 'text',
      placeholder: 'F.eks. impregnert furu, eik...'
    },
    {
      id: 'drawings',
      question: 'Har du tegninger/målskisse?',
      type: 'radio',
      options: ['Ja', 'Nei'],
      required: true
    },
    {
      id: 'demolition',
      question: 'Må gammelt rives først?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke']
    },
    {
      id: 'access',
      question: 'Tilkomst',
      type: 'checkbox',
      options: [
        'Plass til verktøy/materialer',
        'Kreves stillas',
        'Materialer kan leveres nært',
        'Parkering tilgjengelig'
      ]
    },
    {
      id: 'deadline',
      question: 'Har du en deadline?',
      type: 'radio',
      options: ['Ja, må være ferdig til bestemt dato', 'Nei, fleksibel'],
      required: true
    },
    {
      id: 'permit',
      question: 'Kreves det byggetillatelse?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke']
    }
  ],

  'maling': [ // Malerarbeid
    {
      id: 'desiredBudget',
      question: 'Hva er ditt ønskede budsjett for denne jobben?',
      type: 'radio',
      options: [
        'Under 10 000 kr',
        '10 000 - 30 000 kr',
        '30 000 - 50 000 kr',
        '50 000 - 100 000 kr',
        'Over 100 000 kr',
        'Vet ikke / Ønsker pristilbud'
      ],
      required: true
    },
    {
      id: 'what',
      question: 'Hva skal males?',
      type: 'checkbox',
      options: [
        'Vegger og tak',
        'Panel/listverk',
        'Dører og vinduer',
        'Fasade (utendørs)',
        'Annet'
      ],
      required: true
    },
    {
      id: 'rooms',
      question: 'Antall rom?',
      type: 'number',
      placeholder: 'F.eks. 3',
      required: true
    },
    {
      id: 'sqm',
      question: 'Total kvm vegger/tak (ca.)?',
      type: 'number',
      placeholder: 'F.eks. 50'
    },
    {
      id: 'coats',
      question: 'Hvor mange strøk?',
      type: 'radio',
      options: ['1 strøk', '2 strøk', '3 strøk', 'Vet ikke'],
      required: true
    },
    {
      id: 'prep',
      question: 'Forarbeid',
      type: 'checkbox',
      options: [
        'Må fjerne gammelt tapet/maling',
        'Kreves spartling/pussing',
        'Jeg dekker til møbler/gulv selv'
      ]
    },
    {
      id: 'paint',
      question: 'Har du valgt farge?',
      type: 'radio',
      options: ['Ja', 'Nei, trenger hjelp'],
      required: true
    },
    {
      id: 'paintType',
      question: 'Type maling ønsket?',
      type: 'radio',
      options: [
        'Matt',
        'Silkematt',
        'Blank/semiblank',
        'Vet ikke'
      ]
    },
    {
      id: 'quality',
      question: 'Kvalitet på maling?',
      type: 'radio',
      options: [
        'Budsjett',
        'Standard (f.eks. Jotun Lady)',
        'Premium',
        'Usikker'
      ]
    },
    {
      id: 'furniture',
      question: 'Må møbler flyttes?',
      type: 'radio',
      options: [
        'Ja, av maler',
        'Ja, gjør det selv',
        'Nei, rommene er tomme'
      ]
    },
    {
      id: 'scaffolding',
      question: 'Kreves det stillas? (fasademaling)',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke']
    },
    {
      id: 'occupancy',
      question: 'Kan du bo der under arbeid?',
      type: 'radio',
      options: ['Ja', 'Nei, flytter ut'],
      required: true
    }
  ],

  'entreprenor': [ // Entreprenørarbeid
    {
      id: 'desiredBudget',
      question: 'Hva er ditt ønskede budsjett for denne jobben?',
      type: 'radio',
      options: [
        'Under 30 000 kr',
        '30 000 - 75 000 kr',
        '75 000 - 150 000 kr',
        '150 000 - 300 000 kr',
        'Over 300 000 kr',
        'Vet ikke / Ønsker pristilbud'
      ],
      required: true
    },
    {
      id: 'workType',
      question: 'Hva skal gjøres?',
      type: 'checkbox',
      options: [
        'Graving',
        'Planering',
        'Fundamentarbeid',
        'Drenering',
        'Asfaltering',
        'Plenarbeid',
        'Annet'
      ],
      required: true
    },
    {
      id: 'scope',
      question: 'Omfang (kvm eller meter)?',
      type: 'text',
      placeholder: 'F.eks. 50 kvm, 20 meter drenering...',
      required: true
    },
    {
      id: 'access',
      question: 'Tilkomst for maskiner?',
      type: 'radio',
      options: [
        'God tilkomst, store maskiner OK',
        'Begrenset tilkomst, små maskiner',
        'Dårlig tilkomst, manuelt arbeid',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'soil',
      question: 'Type grunn? (hvis du vet)',
      type: 'radio',
      options: [
        'Jord/gress',
        'Stein/fjell',
        'Grus/sand',
        'Vet ikke'
      ]
    },
    {
      id: 'disposal',
      question: 'Hvor skal masser kjøres?',
      type: 'radio',
      options: [
        'Håndverker ordner',
        'Kan deponeres på eiendommen',
        'Må kjøres til deponi',
        'Vet ikke'
      ]
    },
    {
      id: 'season',
      question: 'Sesong-begrensninger?',
      type: 'radio',
      options: [
        'Må gjøres i tørre forhold',
        'Kan gjøres hele året',
        'Vet ikke'
      ]
    },
    {
      id: 'permit',
      question: 'Kreves det tillatelser/søknader?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke']
    }
  ],

  'garasjeport': [ // Garasjeport
    {
      id: 'desiredBudget',
      question: 'Hva er ditt ønskede budsjett for denne jobben?',
      type: 'radio',
      options: [
        'Under 10 000 kr',
        '10 000 - 20 000 kr',
        '20 000 - 40 000 kr',
        '40 000 - 60 000 kr',
        'Over 60 000 kr',
        'Vet ikke / Ønsker pristilbud'
      ],
      required: true
    },
    {
      id: 'workType',
      question: 'Hva skal gjøres?',
      type: 'radio',
      options: [
        'Installere ny garasjeport',
        'Bytte eksisterende port',
        'Reparasjon',
        'Service/vedlikehold',
        'Automatisering (motor)'
      ],
      required: true
    },
    {
      id: 'size',
      question: 'Størrelse på port (bredde x høyde)?',
      type: 'text',
      placeholder: 'F.eks. 250 cm x 200 cm',
      required: true
    },
    {
      id: 'portType',
      question: 'Type port ønsket?',
      type: 'radio',
      options: [
        'Seksjonport',
        'Skyveport',
        'Slagport',
        'Vet ikke, trenger råd'
      ]
    },
    {
      id: 'automation',
      question: 'Ønsker du motor/automatikk?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Har allerede'],
      required: true
    },
    {
      id: 'materials',
      question: 'Har du valgt/kjøpt port?',
      type: 'radio',
      options: [
        'Ja, har kjøpt',
        'Vet hvilken jeg vil ha',
        'Nei, trenger hjelp'
      ],
      required: true
    },
    {
      id: 'demolition',
      question: 'Må gammel port fjernes?',
      type: 'radio',
      options: ['Ja', 'Nei']
    },
    {
      id: 'timeline',
      question: 'Tidslinje',
      type: 'radio',
      options: [
        'Så snart som mulig',
        'Innen måneden',
        'Fleksibel'
      ],
      required: true
    }
  ],

  'varmepumpe': [ // Varmepumpe
    {
      id: 'pumpType',
      question: 'Type varmepumpe?',
      type: 'radio',
      options: [
        'Luft til luft',
        'Luft til vann',
        'Bergvarme',
        'Vet ikke, trenger råd'
      ],
      required: true
    },
    {
      id: 'propertyAge',
      question: 'Hvor gammel er boligen?',
      type: 'radio',
      options: [
        'Nybygg (0-5 år)',
        'Relativt ny (5-15 år)',
        'Middels (15-30 år)',
        'Eldre (30-50 år)',
        'Gammel (over 50 år)',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'insulation',
      question: 'Hvor godt er boligen isolert?',
      type: 'radio',
      options: [
        'Svært godt isolert (nybygg-standard)',
        'Godt isolert (oppgradert)',
        'Moderat isolert (original)',
        'Dårlig isolert (gammel standard)',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'sqm',
      question: 'Hvor mange kvm skal oppvarmes?',
      type: 'number',
      placeholder: 'F.eks. 150',
      required: true
    },
    {
      id: 'roomSize',
      question: 'Hvor stort er rommet der innedel skal installeres? (kvm)',
      type: 'number',
      placeholder: 'F.eks. 25',
      required: true
    },
    {
      id: 'ceilingHeight',
      question: 'Hvor høyt er det fra gulv til tak i rommet?',
      type: 'radio',
      options: [
        'Standard (2,4 - 2,7 meter)',
        'Høyt (over 2,7 meter)',
        'Lavt (under 2,4 meter)',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'units',
      question: 'Hvor mange innendørsenheter?',
      type: 'number',
      placeholder: 'F.eks. 2'
    },
    {
      id: 'distance',
      question: 'Hvor lang avstand er det mellom innedel og utedel?',
      type: 'radio',
      options: [
        'Under 5 meter',
        '5-10 meter',
        '10-15 meter',
        'Over 15 meter',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'indoorWallType',
      question: 'Hvilken type vegg er det der innedel skal installeres?',
      type: 'radio',
      options: [
        'Betongvegg',
        'Trevegg',
        'Gipsvegg',
        'Murvegg (tegl)',
        'Annet',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'outdoorWallType',
      question: 'Hvilken type vegg er det der utedel skal installeres?',
      type: 'radio',
      options: [
        'Betongvegg',
        'Trevegg',
        'Murvegg (tegl)',
        'Skal stå på bakken',
        'Annet',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'outdoorPlacement',
      question: 'Hvor skal utedel plasseres?',
      type: 'radio',
      options: [
        'Henges på vegg (høyt)',
        'Henges på vegg (lavt)',
        'Skal stå på bakken',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'outdoorHeight',
      question: 'Hvor høyt på veggen skal utedel installeres? (hvis veggmontert)',
      type: 'text',
      placeholder: 'F.eks. 2 meter over bakken',
      conditionalOn: 'outdoorPlacement',
      conditionalValue: 'Henges på vegg'
    },
    {
      id: 'groundStand',
      question: 'Trenger du bakkestativ eller terrassefotter?',
      type: 'radio',
      options: [
        'Ja, bakkestativ',
        'Ja, terrassefotter',
        'Har allerede',
        'Vet ikke',
        'Ikke relevant'
      ],
      conditionalOn: 'outdoorPlacement',
      conditionalValue: 'Skal stå på bakken'
    },
    {
      id: 'groundedOutletIndoor',
      question: 'Er det jordet stikkontakt i nærheten av innedel?',
      type: 'radio',
      options: [
        'Ja, innen 2 meter',
        'Ja, men lengre unna',
        'Nei, må trekkes ny',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'groundedOutletOutdoor',
      question: 'Er det jordet stikkontakt i nærheten av utedel?',
      type: 'radio',
      options: [
        'Ja, innen 2 meter',
        'Ja, men lengre unna',
        'Nei, må trekkes ny',
        'Vet ikke'
      ],
      required: true
    },
    {
      id: 'access',
      question: 'Hvordan er tilkomsten til der utedel skal installeres?',
      type: 'checkbox',
      options: [
        'Lett tilgang fra bakken',
        'Krever stige/stillas',
        'God plass for arbeid',
        'Trange forhold',
        'Parkering tilgjengelig'
      ],
      required: true
    },
    {
      id: 'specialConsiderations',
      question: 'Er det spesielle ting det må tas høyde for ved installasjon?',
      type: 'text',
      placeholder: 'F.eks. nærhet til naboer, støy, estetikk, vindforhold...',
    },
    {
      id: 'materials',
      question: 'Har du valgt pumpe?',
      type: 'radio',
      options: [
        'Ja, har kjøpt',
        'Ja, vet hvilken (f.eks. Mitsubishi, Panasonic, Nibe)',
        'Nei, trenger hjelp med valg'
      ],
      required: true
    },
    {
      id: 'brand',
      question: 'Hvilken merke/modell har du valgt?',
      type: 'text',
      placeholder: 'F.eks. Mitsubishi MSZ-LN25VGW, Panasonic Etherea...',
      conditionalOn: 'materials',
      conditionalValue: 'Ja, vet hvilken (f.eks. Mitsubishi, Panasonic, Nibe)'
    },
    {
      id: 'drilling',
      question: 'Har du boretillatelse? (bergvarme)',
      type: 'radio',
      options: ['Ja', 'Nei', 'Ikke relevant'],
      conditionalOn: 'pumpType',
      conditionalValue: 'Bergvarme'
    },
    {
      id: 'electrical',
      question: 'Er det nok strømkapasitet i sikringsskapet?',
      type: 'radio',
      options: ['Ja', 'Nei', 'Vet ikke'],
      required: true
    },
    {
      id: 'timeline',
      question: 'Når ønsker du installasjon?',
      type: 'radio',
      options: [
        'Så snart som mulig',
        'Før vinteren',
        'Fleksibel'
      ],
      required: true
    }
  ]
};

// ==========================================
// AI DESCRIPTION GENERATOR (OpenAI)
// ==========================================

export async function generateJobDescription(
  category: string,
  initialDescription: string,
  answers: Record<string, any>
): Promise<string> {
  const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
  
  if (!openaiApiKey) {
    // Fallback: Generate description without AI
    return generateSimpleDescription(category, initialDescription, answers);
  }

  try {
    // Prepare answers as readable text
    const answersText = Object.entries(answers)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return `${key}: ${value.join(', ')}`;
        }
        return `${key}: ${value}`;
      })
      .join('\n');

    const systemPrompt = `Du er en ekspert på å skrive profesjonelle jobbeskrivelser for norske håndverkere.

Din oppgave er å lage en SAMMENHENGENDE, FLYTENDE TEKST som beskriver jobben på en naturlig måte.

VIKTIGE REGLER:
1. Skriv som et BREV eller BESKRIVELSE, ikke som punktliste
2. Bruk hele setninger og naturlig språkflyt
3. Integrer all informasjon på en lesbar måte
4. Start med en kort intro om hva som skal gjøres
5. Beskriv deretter omfanget, spesielle behov, og viktige detaljer
6. Avslutt med praktisk informasjon (tidspunkt, tilgang, etc.)
7. IKKE bruk strekpunkter eller nummererte lister
8. IKKE list opp "spørsmål: svar" format
9. Skriv naturlig norsk bokmål som om du beskriver jobben til en venn

EKSEMPEL PÅ GOD STIL:
"Jeg trenger hjelp til å installere en varmepumpe i stua mi på cirka 30 kvm. Veggen der innedelen skal monteres er i gips, og jeg ønsker at enheten henges høyt på veggen for best luftsirkulasjon. Utedelen skal plasseres på baksiden av huset ved terrassen, der den kan stå på bakken med bakkestativ. Det er allerede jordet stikkontakt både inne og ute i nærheten av monteringsstedene. Huset er av nyere standard med god isolasjon, og jeg har fleksibel tidsplan for gjennomføring."

Kategori: ${category}
Språk: Norsk (Bokmål)
Tone: Profesjonell men personlig og lesbar`;

    const userPrompt = `${initialDescription ? `Kundens opprinnelige beskrivelse: "${initialDescription}"\n\n` : ''}Basert på disse svarene, lag en SAMMENHENGENDE og NATURLIG jobbeskrivelse (ikke punktliste):

${answersText}

Lag nå en profesjonell, flytende beskrivelse som håndverkere lett kan forstå:`; 

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.5,
        max_tokens: 1000,
      })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenAI API error:', error);
      // Fallback to simple description
      return generateSimpleDescription(category, initialDescription, answers);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();

  } catch (error) {
    console.error('AI description generation failed:', error);
    // Fallback to simple description
    return generateSimpleDescription(category, initialDescription, answers);
  }
}

// ==========================================
// SIMPLE DESCRIPTION (Fallback)
// ==========================================

function generateSimpleDescription(
  category: string,
  initialDescription: string,
  answers: Record<string, any>
): string {
  // Build a natural, flowing description instead of bullet points
  
  let parts: string[] = [];
  
  // Start with initial description if provided
  if (initialDescription && initialDescription.trim()) {
    parts.push(initialDescription);
  }
  
  // Category-specific intelligent text generation
  if (category === 'varmepumpe') {
    const pumpType = answers.pumpType || 'varmepumpe';
    const sqm = answers.sqm || 'ukjent areal';
    const roomSize = answers.roomSize || 'ukjent størrelse';
    
    parts.push(`Jeg trenger hjelp til installasjon av ${pumpType}.`);
    
    if (answers.sqm) {
      parts.push(`Boligen som skal oppvarmes er på cirka ${sqm} kvadratmeter.`);
    }
    
    if (answers.roomSize) {
      parts.push(`Rommet der innedelen skal monteres er på ${roomSize} kvm.`);
    }
    
    if (answers.indoorWallType) {
      parts.push(`Veggen for innedel er av ${answers.indoorWallType.toLowerCase()}.`);
    }
    
    if (answers.outdoorPlacement) {
      parts.push(`Utedelen skal ${answers.outdoorPlacement.toLowerCase()}.`);
    }
    
    if (answers.outdoorWallType && !answers.outdoorPlacement?.includes('bakken')) {
      parts.push(`Utevegg er av ${answers.outdoorWallType.toLowerCase()}.`);
    }
    
    if (answers.distance) {
      parts.push(`Avstanden mellom innedel og utedel er ${answers.distance.toLowerCase()}.`);
    }
    
    if (answers.groundedOutletIndoor && answers.groundedOutletOutdoor) {
      const indoorPower = answers.groundedOutletIndoor;
      const outdoorPower = answers.groundedOutletOutdoor;
      
      if (indoorPower.includes('innen 2 meter') && outdoorPower.includes('innen 2 meter')) {
        parts.push('Det er jordet stikkontakt i nærheten av både innedel og utedel.');
      } else if (indoorPower.includes('Nei') || outdoorPower.includes('Nei')) {
        parts.push('Det må trekkes ny strøm til én eller begge enhetene.');
      } else {
        parts.push(`Strømtilgang: ${indoorPower.toLowerCase()} for inne, ${outdoorPower.toLowerCase()} for ute.`);
      }
    }
    
    if (answers.insulation) {
      parts.push(`Boligen har ${answers.insulation.toLowerCase()}.`);
    }
    
    if (answers.propertyAge) {
      parts.push(`Bygget er ${answers.propertyAge.toLowerCase()}.`);
    }
    
    if (answers.materials) {
      if (answers.materials === 'Ja, har kjøpt') {
        parts.push('Varmepumpen er allerede kjøpt.');
        if (answers.brand) {
          parts.push(`Modell: ${answers.brand}.`);
        }
      } else if (answers.materials.includes('vet hvilken')) {
        parts.push('Jeg vet hvilken pumpe jeg vil ha.');
        if (answers.brand) {
          parts.push(`${answers.brand}.`);
        }
      } else {
        parts.push('Jeg trenger hjelp med å velge riktig varmepumpe.');
      }
    }
    
    if (answers.access && Array.isArray(answers.access) && answers.access.length > 0) {
      parts.push(`Tilkomst: ${answers.access.join(', ').toLowerCase()}.`);
    }
    
    if (answers.specialConsiderations) {
      parts.push(`Spesielle hensyn: ${answers.specialConsiderations}`);
    }
    
    if (answers.timeline) {
      parts.push(`Tidslinje: ${answers.timeline.toLowerCase()}.`);
    }
    
  } else if (category === 'Baderomsrenovering') {
    parts.push('Jeg skal renovere badet.');
    
    if (answers.size) {
      parts.push(`Badet er på ${answers.size} kvadratmeter.`);
    }
    
    if (answers.scope && Array.isArray(answers.scope) && answers.scope.length > 0) {
      parts.push(`Det skal byttes: ${answers.scope.join(', ').toLowerCase()}.`);
    }
    
    if (answers.materials) {
      if (answers.materials === 'Ja, har kjøpt alt') {
        parts.push('Alle materialer er allerede kjøpt.');
      } else if (answers.materials === 'Nei, håndverker leverer alt') {
        parts.push('Håndverker leverer alle materialer.');
      } else if (answers.materials.includes('Trenger hjelp')) {
        parts.push('Jeg trenger hjelp med materialvalg.');
      }
    }
    
    if (answers.propertyType) {
      parts.push(`Boligen er ${answers.propertyType === 'Leilighet' ? 'en leilighet' : 'et hus'}.`);
      if (answers.floor && answers.propertyType === 'Leilighet') {
        parts.push(`${answers.floor}. etasje.`);
      }
    }
    
    if (answers.alternative) {
      parts.push(answers.alternative === 'Ja' 
        ? 'Vi har alternativt bad å bruke under arbeidet.'
        : 'Vi har ikke annet bad tilgjengelig.');
    }
    
    if (answers.timeline) {
      parts.push(`Ønsket oppstart: ${answers.timeline.toLowerCase()}.`);
    }
    
  } else if (category === 'maling') {
    parts.push('Jeg trenger malerarbeid.');
    
    if (answers.what && Array.isArray(answers.what) && answers.what.length > 0) {
      parts.push(`Skal males: ${answers.what.join(', ').toLowerCase()}.`);
    }
    
    if (answers.rooms) {
      parts.push(`Antall rom: ${answers.rooms}.`);
    }
    
    if (answers.sqm) {
      parts.push(`Totalt areal: cirka ${answers.sqm} kvadratmeter.`);
    }
    
    if (answers.coats) {
      parts.push(`Det skal males ${answers.coats.toLowerCase()}.`);
    }
    
    if (answers.prep && Array.isArray(answers.prep) && answers.prep.length > 0) {
      parts.push(`Forarbeid: ${answers.prep.join(', ').toLowerCase()}.`);
    }
    
    if (answers.paint === 'Ja' && answers.paintType) {
      parts.push(`Ønsket maling: ${answers.paintType.toLowerCase()}.`);
    } else if (answers.paint === 'Nei, trenger hjelp') {
      parts.push('Jeg trenger hjelp med fargevalg.');
    }
    
  } else if (category === 'trevare') {
    if (answers.workType) {
      parts.push(`Type arbeid: ${answers.workType.toLowerCase()}.`);
    }
    
    if (answers.workType === 'Kledning/panel (vegg/fasade)') {
      if (answers.wallSize) {
        const sizeMatch = answers.wallSize.match(/(\d+)\s*m?\s*x\s*(\d+)\s*m?/i);
        if (sizeMatch) {
          const length = parseFloat(sizeMatch[1]);
          const height = parseFloat(sizeMatch[2]);
          const area = length * height;
          parts.push(`Veggen som skal kles er ${length} meter lang og ${height} meter høy, totalt ${area} kvadratmeter.`);
        } else {
          parts.push(`Størrelse: ${answers.wallSize}.`);
        }
      }
      
      if (answers.claddingType) {
        parts.push(`Type kledning: ${answers.claddingType.toLowerCase()}.`);
      }
      
      if (answers.claddingMaterial && Array.isArray(answers.claddingMaterial)) {
        parts.push(`Ønsket materiale: ${answers.claddingMaterial.join(', ').toLowerCase()}.`);
      }
      
      if (answers.removeOld === 'Ja') {
        parts.push('Gammel kledning skal fjernes først.');
      }
      
      if (answers.surfaceTreatment) {
        parts.push(`Overflatebehandling: ${answers.surfaceTreatment.toLowerCase()}.`);
        if (answers.color) {
          parts.push(`Farge: ${answers.color}.`);
        }
      }
    } else if (answers.scope) {
      parts.push(`Omfang: ${answers.scope}.`);
    }
    
    if (answers.location) {
      parts.push(`Arbeidet skal gjøres ${answers.location.toLowerCase()}.`);
    }
    
    if (answers.materials) {
      parts.push(`Materialer: ${answers.materials.toLowerCase()}.`);
    }
    
  } else if (category === 'elektrisk') {
    if (answers.workType && Array.isArray(answers.workType) && answers.workType.length > 0) {
      parts.push(`Type arbeid: ${answers.workType.join(', ').toLowerCase()}.`);
    }
    
    if (answers.quantity) {
      parts.push(`Antall uttak/brytere: ${answers.quantity}.`);
    }
    
    if (answers.rooms) {
      parts.push(`Antall rom: ${answers.rooms}.`);
    }
    
    if (answers.grooving) {
      parts.push(answers.grooving === 'Ja' 
        ? 'Det må graves/spores i vegger.'
        : 'Ingen graving i vegger nødvendig.');
    }
    
    if (answers.age) {
      parts.push(`Anleggets alder: ${answers.age.toLowerCase()}.`);
    }
    
  } else if (category === 'ror') {
    if (answers.workType) {
      parts.push(`Type arbeid: ${answers.workType.toLowerCase()}.`);
    }
    
    if (answers.specificJob && Array.isArray(answers.specificJob) && answers.specificJob.length > 0) {
      parts.push(`Skal installeres/byttes: ${answers.specificJob.join(', ').toLowerCase()}.`);
    }
    
    if (answers.location && Array.isArray(answers.location) && answers.location.length > 0) {
      parts.push(`Plassering: ${answers.location.join(', ').toLowerCase()}.`);
    }
    
    if (answers.urgency) {
      parts.push(`Hastegrad: ${answers.urgency.toLowerCase()}.`);
    }
    
  } else if (category === 'entreprenor') {
    if (answers.workType && Array.isArray(answers.workType) && answers.workType.length > 0) {
      parts.push(`Type arbeid: ${answers.workType.join(', ').toLowerCase()}.`);
    }
    
    if (answers.scope) {
      parts.push(`Omfang: ${answers.scope}.`);
    }
    
    if (answers.access) {
      parts.push(`Tilkomst: ${answers.access.toLowerCase()}.`);
    }
    
  } else {
    // Generic fallback for other categories
    for (const [key, value] of Object.entries(answers)) {
      if (Array.isArray(value) && value.length > 0) {
        parts.push(`${key}: ${value.join(', ')}.`);
      } else if (value && typeof value === 'string') {
        parts.push(`${key}: ${value}.`);
      } else if (typeof value === 'number') {
        parts.push(`${key}: ${value}.`);
      }
    }
  }
  
  // Join all parts with proper spacing
  return parts.join(' ');
}

// ==========================================
// BUDGET ESTIMATOR
// ==========================================

export function estimateBudget(
  category: string,
  answers: Record<string, any>
): { min: number; max: number; message: string } | null {
  // Simple heuristics based on category and size
  
  if (category === 'Baderomsrenovering' && answers.size) {
    const sqm = parseInt(answers.size);
    const min = sqm * 12000;
    const max = sqm * 25000;
    return {
      min,
      max,
      message: `Basert på ${sqm} kvm baderomsrenovering`
    };
  }

  if (category === 'maling' && answers.sqm) {
    const sqm = parseInt(answers.sqm);
    const min = sqm * 200;
    const max = sqm * 500;
    return {
      min,
      max,
      message: `Basert på ${sqm} kvm malerarbeid`
    };
  }

  if (category === 'varmepumpe' && answers.sqm) {
    const sqm = parseInt(answers.sqm);
    
    // Adjust based on insulation
    let insulationMultiplier = 1.0;
    if (answers.insulation === 'Svært godt isolert (nybygg-standard)') {
      insulationMultiplier = 0.8; // Less power needed
    } else if (answers.insulation === 'Godt isolert (oppgradert)') {
      insulationMultiplier = 0.9;
    } else if (answers.insulation === 'Dårlig isolert (gammel standard)') {
      insulationMultiplier = 1.3; // More power needed
    }
    
    // Adjust based on property age
    let ageMultiplier = 1.0;
    if (answers.propertyAge === 'Gammel (over 50 år)' || answers.propertyAge === 'Eldre (30-50 år)') {
      ageMultiplier = 1.2; // May need electrical upgrades
    }
    
    // Adjust based on ceiling height
    let ceilingMultiplier = 1.0;
    if (answers.ceilingHeight === 'Høyt (over 2,7 meter)') {
      ceilingMultiplier = 1.15; // More volume to heat
    }
    
    const totalMultiplier = insulationMultiplier * ageMultiplier * ceilingMultiplier;
    
    if (answers.pumpType === 'Bergvarme') {
      const min = Math.round(150000 * totalMultiplier);
      const max = Math.round(300000 * totalMultiplier);
      return { 
        min, 
        max, 
        message: 'Bergvarmepumpe (inkl. boring)' 
      };
    } else {
      const min = Math.round(30000 * totalMultiplier);
      const max = Math.round(80000 * totalMultiplier);
      
      let message = 'Luft til luft varmepumpe';
      if (answers.insulation === 'Dårlig isolert (gammel standard)') {
        message += ' - Dårlig isolasjon krever større kapasitet';
      } else if (answers.ceilingHeight === 'Høyt (over 2,7 meter)') {
        message += ' - Høyt tak krever større kapasitet';
      }
      
      return { min, max, message };
    }
  }

  return null;
}