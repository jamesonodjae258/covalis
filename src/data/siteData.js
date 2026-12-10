export const RECALL_NOTICE = {
  badgeDesktop: 'PRODUCT RECALL',
  badgeMobile: 'RECALL',
  title: 'CORA & SOLVEX Cold & Flu Day & Night',
  cta: 'READ NOTICE',
};

export const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#glance' },
  { label: 'Patients', href: '#support' },
  { label: 'Partners', href: '#partners' },
  { label: 'Career', href: '#contact' },
  { label: 'News', href: '#news' },
];

export const CONSUMER_PRODUCTS = [
  {
    id: 'coraprofen',
    name: 'Coraprofen',
    subtitle: 'Rapid pain relief',
    tag: 'HEADACHES, PAIN & FEVER',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'IBUPROFEN', strength: '200 mg' }],
  },
  {
    id: 'solvex-dn',
    name: 'Solvex Day & Night',
    subtitle: 'Multi-symptom sinus & cold relief',
    tag: 'COLD & FLU',
    image: '/images/pack-cold.jpg',
    doses: [
      { active: 'PARACETAMOL', strength: '500 mg' },
      { active: 'PHENYLEPHRINE', strength: '5 mg' },
    ],
  },
  {
    id: 'clarivant',
    name: 'Clarivant 24H',
    subtitle: 'Non-drowsy allergy relief',
    tag: 'HAYFEVER & ALLERGY',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'LORATADINE', strength: '10 mg' }],
  },
  {
    id: 'osteoflex',
    name: 'OsteoFlex MR',
    subtitle: 'Sustained joint & muscle comfort',
    tag: 'ACUTE PAIN & FEVER',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'PARACETAMOL', strength: '665 mg' }],
  },
  {
    id: 'coraprofen-400',
    name: 'Coraprofen Forte',
    subtitle: 'Targeted anti-inflammatory capsules',
    tag: 'LIQUIFAST',
    image: '/images/pack-cold.jpg',
    doses: [{ active: 'IBUPROFEN', strength: '400 mg' }],
  },
  {
    id: 'solvex-pe',
    name: 'Solvex Sinus Clear',
    subtitle: 'Fast nasal decongestion',
    tag: 'SINUS & CONGESTION',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'PSEUDOEPHEDRINE', strength: '30 mg' }],
  },
  {
    id: 'cetravant',
    name: 'Cetravant Rapid',
    subtitle: 'Once-daily antihistamine tablets',
    tag: 'ALLERGY CARE',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'CETIRIZINE', strength: '10 mg' }],
  },
  {
    id: 'paraclear-rapid',
    name: 'Paraclear Rapid',
    subtitle: 'Fast-absorbing caplets',
    tag: 'HEADACHES, PAIN & FEVER',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'PARACETAMOL', strength: '500 mg' }],
  },
  {
    id: 'gastrocalm',
    name: 'GastroCalm Duo',
    subtitle: '24-hour acid & reflux control',
    tag: 'DIGESTIVE HEALTH',
    image: '/images/pack-cold.jpg',
    doses: [{ active: 'OMEPRAZOLE', strength: '20 mg' }],
  },
  {
    id: 'solvex-cough',
    name: 'Solvex Chest Elixir',
    subtitle: 'Expectorant oral solution',
    tag: 'CHESTY COUGH',
    image: '/images/pack-cold.jpg',
    doses: [{ active: 'GUAIFENESIN', strength: '200 mg' }],
  },
  {
    id: 'dermabond-hc',
    name: 'DermaCalm 1%',
    subtitle: 'Topical anti-itch cream',
    tag: 'DERMATOLOGY',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'HYDROCORTISONE', strength: '10 mg/g' }],
  },
  {
    id: 'flexigel-topical',
    name: 'FlexiGel Forte',
    subtitle: 'Targeted topical joint gel',
    tag: 'MUSCLE & JOINT',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'DICLOFENAC', strength: '23.2 mg/g' }],
  },
];

export const GLANCE_METRICS = [
  { value: '5,500+', label: 'PHARMACIES RANGED' },
  { value: '180+', label: 'HOSPITALS SUPPLIED' },
  { value: '80+', label: 'ACTIVE GROCERY SKUS' },
  { value: '600M+', label: 'TABLETS PRODUCED A YEAR' },
  { value: '150M+', label: 'CAPSULES PRODUCED A YEAR' },
  { value: '35M+', label: 'SOFTGELS PRODUCED A YEAR' },
];

export const RX_MEDICINES = [
  {
    id: 'corazol',
    product: 'Corazol',
    active: 'Esomeprazole magnesium',
    strengths: ['20 mg', '40 mg'],
    form: 'Enteric Tablet',
    packSize: '30 tablets (PBS)',
    reference: 'Nexium® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
  {
    id: 'covadac-gel',
    product: 'Covadac Once Daily Gel',
    active: 'Diclofenac diethylamine',
    strengths: ['23.2 mg/g'],
    form: 'Topical Gel',
    packSize: '100 g laminate tube',
    reference: 'Voltaren Osteo Gel® equivalent',
    schedule: 'S2 / S3 Pharmacy Medicine',
  },
  {
    id: 'dostamed',
    product: 'Dostamed',
    active: 'Atorvastatin calcium',
    strengths: ['10 mg', '20 mg', '40 mg', '80 mg'],
    form: 'Film-Coated Tablet',
    packSize: '30 tablets (PBS)',
    reference: 'Lipitor® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
  {
    id: 'restivar',
    product: 'Restivar',
    active: 'Rosuvastatin calcium',
    strengths: ['5 mg', '10 mg', '20 mg'],
    form: 'Film-Coated Tablet',
    packSize: '30 tablets (PBS)',
    reference: 'Crestor® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
  {
    id: 'metclor',
    product: 'Metclor XR',
    active: 'Metformin hydrochloride',
    strengths: ['500 mg', '1000 mg'],
    form: 'Modified Release Tablet',
    packSize: '60 / 90 tablets (PBS)',
    reference: 'Diabex XR® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
  {
    id: 'zyvona',
    product: 'Zyvona',
    active: 'Pantoprazole sodium',
    strengths: ['20 mg', '40 mg'],
    form: 'Gastro-Resistant Tablet',
    packSize: '30 tablets (PBS)',
    reference: 'Somac® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
  {
    id: 'relacor',
    product: 'Relacor',
    active: 'Perindopril arginine',
    strengths: ['2.5 mg', '5 mg', '10 mg'],
    form: 'Scored Tablet',
    packSize: '30 tablets (PBS)',
    reference: 'Coversyl® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
  {
    id: 'diprocort',
    product: 'Diprocort',
    active: 'Betamethasone dipropionate',
    strengths: ['0.5 mg/g'],
    form: 'Cream & Ointment',
    packSize: '15 g / 30 g tube',
    reference: 'Diprosone® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
  {
    id: 'melara',
    product: 'Melara',
    active: 'Meloxicam',
    strengths: ['7.5 mg', '15 mg'],
    form: 'Oral Capsule',
    packSize: '30 capsules (PBS)',
    reference: 'Mobic® equivalent',
    schedule: 'S4 Prescription Medicine',
  },
];

export const DOSAGE_FORMS = [
  {
    id: 'tablets',
    code: '001',
    name: 'Tablets',
    description: 'Compressed, scored and film-coated for consistent daily dosing.',
    examples: 'CORAPROFEN 400 MG · PARACLEAR RAPID · OSTEOPURE MR',
  },
  {
    id: 'hard-capsules',
    code: '002',
    name: 'Hard Capsules',
    description: 'Two-piece precision shells engineered for targeted enteric and sustained release.',
    examples: 'MELARA 15 MG · GASTROCALM 20 MG · CLARIVANT PRO',
  },
  {
    id: 'soft-gels',
    code: '003',
    name: 'Soft Gel Capsules',
    description: 'Hermetically sealed liquid-core matrices formulated for rapid absorption.',
    examples: 'CORAPROFEN LIQUIFAST · SOLVEX RAPID · VITAPURE D3',
  },
  {
    id: 'creams',
    code: '004',
    name: 'Creams and Ointments',
    description: 'Stable dermal emulsions delivering localised anti-inflammatory relief.',
    examples: 'COVADAC GEL · DERMACALM 1% · DIPROCORT 0.5 MG/G',
  },
  {
    id: 'liquids',
    code: '005',
    name: 'Liquids',
    description: 'Sugar-free paediatric suspensions and calibrated adult oral solutions.',
    examples: 'SOLVEX CHEST ELIXIR · PAEDICARE FEVER · SINUS CLEAR SYRUP',
  },
];

export const PARTNER_TILES = [
  { id: 'harbour-fresh', name: 'HARBOUR FRESH', col: 1, row: 1, mono: 'HARBOUR FRESH' },
  { id: 'meridian-market', name: 'MERIDIAN MART', col: 2, row: 1, mono: 'MERIDIAN' },
  { id: 'northstar-grocer', name: 'NORTHSTAR', col: 4, row: 1, mono: 'NORTHSTAR' },
  { id: 'southern-coop', name: 'SOUTHERN CO-OP', col: 2, row: 2, mono: 'SOUTHERN CO-OP' },
  { id: 'pantry-group', name: 'PANTRY GROUP', col: 3, row: 2, mono: 'PANTRY GROUP' },
  { id: 'pacific-direct', name: 'PACIFIC DIRECT', col: 4, row: 2, mono: 'PACIFIC DIRECT' },
  { id: 'metro-pharmacy', name: 'METRO CARE', col: 1, row: 3, mono: 'METRO CARE' },
  { id: 'express-lane', name: 'EXPRESS 24', col: 2, row: 3, mono: 'EXPRESS 24' },
];

export const NEWS_ITEMS = [
  {
    id: 'tga-gmp-expansion',
    date: '03.12.2026',
    category: 'PRESS RELEASE',
    title: 'Covalis commissions automated softgel packaging line in Bella Vista',
    image: '/images/news-tablets.jpg',
  },
  {
    id: 'supply-resilience',
    date: '19.11.2026',
    category: 'INDUSTRY INSIGHT',
    title: 'Strengthening domestic medicine buffer stock for Australian community pharmacies',
    image: '/images/news-sphere.jpg',
  },
  {
    id: 'private-label-launch',
    date: '04.10.2026',
    category: 'PARTNERSHIPS',
    title: 'Expanding everyday analgesic and allergy ranges across 1,400+ national stores',
    image: '/images/lab-microscope.jpg',
  },
  {
    id: 'sustainability-blister',
    date: '18.09.2026',
    category: 'QUALITY & ESG',
    title: 'Transitioning high-volume OTC cartons to FSC-certified mono-material board',
    image: '/images/pack-cold.jpg',
  },
];

export const FAQ_CATEGORIES = {
  ABOUT: [
    {
      q: 'What does Covalis Pharmaceuticals specialise in?',
      a: 'Founded in 2003, Covalis develops, manufactures, and commercialises TGA-registered prescription generics and over-the-counter consumer healthcare medicines across Australia and New Zealand.',
    },
    {
      q: 'Are Covalis medicines registered with the TGA?',
      a: 'Yes. Every prescription and listed/registered over-the-counter product in our portfolio complies with Therapeutic Goods Administration (TGA) quality, safety, and GMP manufacturing standards.',
    },
    {
      q: 'Where are your corporate and distribution operations located?',
      a: 'Our corporate headquarters and regulatory hub are based in Bella Vista, NSW, supported by temperature-controlled warehousing and cold-chain partners across Sydney, Melbourne, and Brisbane.',
    },
    {
      q: 'How does Covalis ensure reliable medicine supply?',
      a: 'We maintain dual-qualified active pharmaceutical ingredient (API) sourcing, multi-month safety buffers in Australia, and direct EDI integration with major pharmacy wholesalers and retail DCs.',
    },
  ],
  PRODUCTS: [
    {
      q: 'Where can I find Product Information (PI) and Consumer Medicine Information (CMI)?',
      a: 'Current PI and CMI sheets for all Covalis prescription and pharmacy-only formulations are available from the Prescription Medicines directory or by contacting our Medical Information desk.',
    },
    {
      q: 'Do your prescription generics match originator bioequivalence?',
      a: 'Yes. Each generic medicine undergoes full bioequivalence testing against the Australian reference brand to verify identical active strength, safety profile, and therapeutic performance.',
    },
    {
      q: 'How do I report a suspected adverse event or product quality query?',
      a: 'Patients and healthcare professionals can contact our Pharmacovigilance team 24/7 on 1800 004 290 or email pv@covalis.com.au.',
    },
    {
      q: 'Are your softgel and tablet ranges gluten and lactose free?',
      a: 'Excipients vary by formulation. Check the individual CMI or carton declaration, or request a full allergen statement from our Medical Information team.',
    },
  ],
  PARTNERSHIPS: [
    {
      q: 'How can retail or pharmacy groups partner on private-label healthcare?',
      a: 'Our Commercialisation division manages end-to-end dossier licensing, artwork compliance, TGA variation filings, and national DC replenishment for supermarket and banner-group partners.',
    },
    {
      q: 'What minimum order quantities apply for contract packaging or private label?',
      a: 'MOQs depend on dosage form and blister tooling. Reach out via Work with Us to arrange a feasibility review with our commercial engineering team.',
    },
    {
      q: 'Can hospitals order directly through Covalis?',
      a: 'Yes. Public and private hospital pharmacies can place direct trade orders via orders@covalis.com.au or through approved national state health wholesalers.',
    },
    {
      q: 'What lead times apply to new SKU launches?',
      a: 'Registered dossier extensions typically launch within 12–16 weeks of artwork sign-off, while custom formulation programs follow a dedicated regulatory timeline.',
    },
  ],
  INDUSTRY: [
    {
      q: 'What GMP certifications govern your manufacturing network?',
      a: 'All partner manufacturing sites hold current TGA GMP clearance or PIC/S mutual recognition certification audited routinely by our Quality Assurance division.',
    },
    {
      q: 'Does Covalis support serialisation and GS1 barcode standards?',
      a: 'Yes. All hospital and retail packs adhere to GS1 Australia DataMatrix and GTIN-13 requirements for rapid inventory and batch traceability.',
    },
    {
      q: 'How do you manage medicine shortage notifications?',
      a: 'In alignment with TGA mandatory reporting protocols, we notify wholesalers, hospital buyers, and regulators proactively with confirmed restock ETAs and alternative pack options.',
    },
    {
      q: 'Are you open to dossier in-licensing across ANZ?',
      a: 'We actively evaluate S2, S3, and S4 dossiers ready for Australian and New Zealand registration. Contact our Business Development desk for dossier criteria.',
    },
  ],
};
