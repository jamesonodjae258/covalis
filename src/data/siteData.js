export const RECALL_NOTICE = {
  badgeDesktop: 'SAFETY ADVISORY',
  badgeMobile: 'NOTICE',
  title: 'Voluntary Lot Review — Valifen 200 mg & CovaSinus Dual',
  cta: 'VIEW DETAILS',
};

export const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#glance' },
  { label: 'Patients', href: '#support' },
  { label: 'Partners', href: '#partners' },
  { label: 'Careers', href: '#contact' },
  { label: 'News', href: '#news' },
];

export const CONSUMER_PRODUCTS = [
  {
    id: 'valifen-200',
    name: 'Valifen 200',
    subtitle: 'Rapid everyday pain relief',
    tag: 'PAIN & INFLAMMATION',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'IBUPROFEN', strength: '200 mg' }],
  },
  {
    id: 'covasinus-dual',
    name: 'CovaSinus Dual',
    subtitle: 'Day & night nasal congestion relief',
    tag: 'SINUS & COLD',
    image: '/images/pack-cold.jpg',
    doses: [
      { active: 'ACETAMINOPHEN', strength: '500 mg' },
      { active: 'PHENYLEPHRINE', strength: '5 mg' },
    ],
  },
  {
    id: 'allerclear-24',
    name: 'AllerClear 24H',
    subtitle: 'Non-drowsy seasonal defense',
    tag: 'ALLERGY CARE',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'LORATADINE', strength: '10 mg' }],
  },
  {
    id: 'flexamove-xr',
    name: 'FlexaMove XR',
    subtitle: 'Extended muscle & joint comfort',
    tag: 'JOINT & MUSCLE',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'ACETAMINOPHEN', strength: '650 mg' }],
  },
  {
    id: 'valifen-liquigel',
    name: 'Valifen LiquiGel',
    subtitle: 'Fast-release liquid softgels',
    tag: 'LIQUID CAPSULE',
    image: '/images/pack-cold.jpg',
    doses: [{ active: 'IBUPROFEN', strength: '400 mg' }],
  },
  {
    id: 'deconza-relief',
    name: 'Deconza Clear',
    subtitle: 'Targeted sinus pressure relief',
    tag: 'RESPIRATORY',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'PSEUDOEPHEDRINE', strength: '30 mg' }],
  },
  {
    id: 'cetrashield',
    name: 'CetraShield',
    subtitle: '24-hour antihistamine tablets',
    tag: 'ALLERGY CARE',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'CETIRIZINE', strength: '10 mg' }],
  },
  {
    id: 'pyraease-rapid',
    name: 'PyraEase Rapid',
    subtitle: 'Gentle fever & headache caplets',
    tag: 'FEVER & PAIN',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'ACETAMINOPHEN', strength: '500 mg' }],
  },
  {
    id: 'acidguard-24',
    name: 'AcidGuard 24',
    subtitle: 'Delayed-release reflux control',
    tag: 'DIGESTIVE HEALTH',
    image: '/images/pack-cold.jpg',
    doses: [{ active: 'OMEPRAZOLE', strength: '20 mg' }],
  },
  {
    id: 'bronchoease',
    name: 'BronchoEase Syrup',
    subtitle: 'Mucus-clearing oral expectorant',
    tag: 'CHEST CARE',
    image: '/images/pack-cold.jpg',
    doses: [{ active: 'GUAIFENESIN', strength: '200 mg' }],
  },
  {
    id: 'dermasooth-hc',
    name: 'DermaSooth 1%',
    subtitle: 'Calm topical skin ointment',
    tag: 'DERMATOLOGY',
    image: '/images/pack-allergy.jpg',
    doses: [{ active: 'HYDROCORTISONE', strength: '10 mg/g' }],
  },
  {
    id: 'articgel-pro',
    name: 'ArticGel Pro',
    subtitle: 'Deep-penetrating joint gel',
    tag: 'TOPICAL CARE',
    image: '/images/pack-pain.jpg',
    doses: [{ active: 'DICLOFENAC', strength: '23.2 mg/g' }],
  },
];

export const GLANCE_METRICS = [
  { value: '4,200+', label: 'PARTNER PHARMACIES' },
  { value: '240+', label: 'CLINICAL & HOSPITAL SITES' },
  { value: '65+', label: 'CONSUMER FORMULATIONS' },
  { value: '480M+', label: 'TABLETS ANNUAL CAPACITY' },
  { value: '190M+', label: 'CAPSULES ANNUAL CAPACITY' },
  { value: '45M+', label: 'SOFTGELS ANNUAL CAPACITY' },
];

export const RX_MEDICINES = [
  {
    id: 'esocova',
    product: 'Esocova',
    active: 'Esomeprazole magnesium',
    strengths: ['20 mg', '40 mg'],
    form: 'Enteric Tablet',
    packSize: '30-count blister',
    reference: 'Proton-pump inhibitor',
    schedule: 'Rx Only · FDA / EMA',
  },
  {
    id: 'covagel-forte',
    product: 'CovaGel Forte',
    active: 'Diclofenac diethylamine',
    strengths: ['23.2 mg/g'],
    form: 'Topical Emulgel',
    packSize: '100 g laminate tube',
    reference: 'Topical NSAID therapy',
    schedule: 'Pharmacy / OTC',
  },
  {
    id: 'atorvalis',
    product: 'Atorvalis',
    active: 'Atorvastatin calcium',
    strengths: ['10 mg', '20 mg', '40 mg', '80 mg'],
    form: 'Film-Coated Tablet',
    packSize: '30-count bottle',
    reference: 'Lipid-lowering statin',
    schedule: 'Rx Only · FDA / EMA',
  },
  {
    id: 'rosucore',
    product: 'Rosucore',
    active: 'Rosuvastatin calcium',
    strengths: ['5 mg', '10 mg', '20 mg'],
    form: 'Film-Coated Tablet',
    packSize: '30-count bottle',
    reference: 'HMG-CoA reductase inhibitor',
    schedule: 'Rx Only · FDA / EMA',
  },
  {
    id: 'glucovan-xr',
    product: 'Glucovan XR',
    active: 'Metformin hydrochloride',
    strengths: ['500 mg', '1000 mg'],
    form: 'Extended-Release Tablet',
    packSize: '60 / 90-count bottle',
    reference: 'Glycaemic control therapy',
    schedule: 'Rx Only · FDA / EMA',
  },
  {
    id: 'pantovex',
    product: 'Pantovex',
    active: 'Pantoprazole sodium',
    strengths: ['20 mg', '40 mg'],
    form: 'Gastro-Resistant Tablet',
    packSize: '30-count blister',
    reference: 'Acid-suppression therapy',
    schedule: 'Rx Only · FDA / EMA',
  },
  {
    id: 'cardioval',
    product: 'Cardioval',
    active: 'Perindopril arginine',
    strengths: ['2.5 mg', '5 mg', '10 mg'],
    form: 'Scored Tablet',
    packSize: '30-count blister',
    reference: 'ACE inhibitor therapy',
    schedule: 'Rx Only · FDA / EMA',
  },
  {
    id: 'dermaval',
    product: 'Dermaval 0.05%',
    active: 'Betamethasone dipropionate',
    strengths: ['0.5 mg/g'],
    form: 'Cream & Ointment',
    packSize: '15 g / 30 g tube',
    reference: 'Corticosteroid dermatology',
    schedule: 'Rx Only · FDA / EMA',
  },
  {
    id: 'melocova',
    product: 'Melocova',
    active: 'Meloxicam',
    strengths: ['7.5 mg', '15 mg'],
    form: 'Oral Capsule',
    packSize: '30-count blister',
    reference: 'Selective COX-2 NSAID',
    schedule: 'Rx Only · FDA / EMA',
  },
];

export const DOSAGE_FORMS = [
  {
    id: 'tablets',
    code: '001',
    name: 'Tablets',
    description: 'Precision-compressed, film-coated tablets built for stable daily dosing.',
    examples: 'VALIFEN 200 · ATORVALIS 40 MG · PYRAEASE RAPID',
  },
  {
    id: 'hard-capsules',
    code: '002',
    name: 'Hard Capsules',
    description: 'Two-piece enteric shells engineered for controlled intestinal release.',
    examples: 'MELOCOVA 15 MG · ACIDGUARD 24 · CETRASHIELD PRO',
  },
  {
    id: 'soft-gels',
    code: '003',
    name: 'Soft Gel Capsules',
    description: 'Hermetically sealed liquid matrices formulated for rapid absorption.',
    examples: 'VALIFEN LIQUIGEL · COVASINUS RAPID · OMEGAPURE D3',
  },
  {
    id: 'creams',
    code: '004',
    name: 'Creams and Ointments',
    description: 'Balanced dermal emulsions crafted for targeted localised relief.',
    examples: 'COVAGEL FORTE · DERMASOOTH 1% · DERMAVAL 0.05%',
  },
  {
    id: 'liquids',
    code: '005',
    name: 'Liquids',
    description: 'Dye-free paediatric suspensions and calibrated oral care solutions.',
    examples: 'BRONCHOEASE SYRUP · PAEDIDROP FEVER · SINUS MIST',
  },
];

export const PARTNER_TILES = [
  { id: 'veridian-rx', name: 'VERIDIAN RX', col: 1, row: 1, mono: 'VERIDIAN RX' },
  { id: 'claro-health', name: 'CLARO HEALTH', col: 2, row: 1, mono: 'CLARO HEALTH' },
  { id: 'alder-care', name: 'ALDER CARE', col: 4, row: 1, mono: 'ALDER CARE' },
  { id: 'crestline-rx', name: 'CRESTLINE', col: 2, row: 2, mono: 'CRESTLINE' },
  { id: 'beacon-health', name: 'BEACON HEALTH', col: 3, row: 2, mono: 'BEACON HEALTH' },
  { id: 'solaris-med', name: 'SOLARIS MED', col: 4, row: 2, mono: 'SOLARIS MED' },
  { id: 'kestrel-care', name: 'KESTREL CARE', col: 1, row: 3, mono: 'KESTREL CARE' },
  { id: 'vanguard-rx', name: 'VANGUARD RX', col: 2, row: 3, mono: 'VANGUARD RX' },
];

export const NEWS_ITEMS = [
  {
    id: 'gmp-aseptic-suite',
    date: '03.12.2026',
    category: 'PRESS RELEASE',
    title: 'Covalis commissions automated liquid-softgel suite at Boston campus',
    image: '/images/news-tablets.jpg',
  },
  {
    id: 'cold-chain-resilience',
    date: '19.11.2026',
    category: 'SUPPLY INSIGHT',
    title: 'Dual-hub API buffering strengthens hospital formulary continuity',
    image: '/images/news-sphere.jpg',
  },
  {
    id: 'clinical-pharmacy-expansion',
    date: '04.10.2026',
    category: 'PARTNERSHIPS',
    title: 'Expanding everyday OTC care lines across 1,600+ community pharmacies',
    image: '/images/lab-microscope.jpg',
  },
  {
    id: 'mono-blister-esg',
    date: '18.09.2026',
    category: 'QUALITY & ESG',
    title: 'Transitioning solid-dose retail packs to recyclable mono-polymer film',
    image: '/images/pack-cold.jpg',
  },
];

export const FAQ_CATEGORIES = {
  ABOUT: [
    {
      q: 'What does Covalis Pharmaceuticals specialise in?',
      a: 'Founded in 2011, Covalis develops, manufactures, and distributes GMP-certified specialty prescription generics and everyday over-the-counter medicines across North America and Europe.',
    },
    {
      q: 'Which regulatory standards govern Covalis formulations?',
      a: 'All Covalis prescription and consumer healthcare products are manufactured in FDA-inspected and EMA-compliant facilities audited under PIC/S Good Manufacturing Practice guidelines.',
    },
    {
      q: 'Where are Covalis corporate and clinical hubs located?',
      a: 'Our global headquarters and regulatory affairs team operate out of Boston, Massachusetts, supported by European QA and logistics hubs in Dublin and Zurich.',
    },
    {
      q: 'How does Covalis safeguard supply continuity for hospitals?',
      a: 'We maintain dual-qualified active pharmaceutical ingredient (API) sources, rolling regional reserve inventory, and direct EDI fulfillment with major healthcare wholesalers.',
    },
  ],
  PRODUCTS: [
    {
      q: 'Where can clinicians access Prescribing Information and Medication Guides?',
      a: 'Updated Prescribing Information and patient Medication Guides are listed inside the Prescription Therapies directory or available on demand from our Medical Information desk.',
    },
    {
      q: 'Are Covalis generics bioequivalent to reference therapies?',
      a: 'Yes. Every prescription formulation completes rigorous pharmacokinetic bioequivalence studies to confirm identical active strength, purity, and clinical performance.',
    },
    {
      q: 'How can patients or pharmacists report an adverse event?',
      a: 'Patients and clinicians can reach our 24/7 Pharmacovigilance team on +1 (800) 555-0194 or write to safety@covalispharma.com.',
    },
    {
      q: 'Do your oral solid dosage forms contain gluten or lactose?',
      a: 'Inactive excipients vary by product strength. Review the full excipient table on the product leaflet or request an allergen verification sheet from medinfo@covalispharma.com.',
    },
  ],
  PARTNERSHIPS: [
    {
      q: 'How can pharmacy networks partner on private-label healthcare?',
      a: 'Our Commercial Partnerships team delivers turnkey dossier licensing, regulatory artwork review, serialization setup, and scheduled regional DC replenishment.',
    },
    {
      q: 'What batch minimums apply to contract manufacturing or co-branding?',
      a: 'Batch sizes depend on dosage form and primary blister or bottle tooling. Submit an enquiry through Connect with Us to schedule a technical scoping call.',
    },
    {
      q: 'Can hospital groups order directly from Covalis?',
      a: 'Yes. Licensed hospital pharmacies and health systems can establish direct institutional accounts via supply@covalispharma.com or contracted national distributors.',
    },
    {
      q: 'What is the typical timeline for launching a licensed SKU?',
      a: 'Approved dossier extensions generally reach distribution within 10–14 weeks of final artwork approval, while bespoke formulations follow a milestone validation plan.',
    },
  ],
  INDUSTRY: [
    {
      q: 'Does Covalis support full DSCSA and EU-FMD serialisation?',
      a: 'Yes. Every prescription carton carries GS1 DataMatrix 2D barcodes with tamper-evident seals for end-to-end unit traceability.',
    },
    {
      q: 'How are quality audits managed across your contract sites?',
      a: 'Our internal Quality Assurance group conducts scheduled on-site GMP audits, stability pull-testing, and annual product quality reviews across every manufacturing line.',
    },
    {
      q: 'How do you handle proactive shortage alerts?',
      a: 'We monitor distributor stock velocity weekly and issue early restock advisories and therapeutic pack alternatives to hospital buyers whenever demand spikes.',
    },
    {
      q: 'Is Covalis evaluating dossier acquisitions or out-licensing?',
      a: 'We actively partner with formulation R&D labs on late-stage solid oral, softgel, and topical dossiers across US and EU markets.',
    },
  ],
};
