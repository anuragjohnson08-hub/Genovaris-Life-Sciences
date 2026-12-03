export interface MedicalProduct {
  id: string;
  code: string;
  numberPrefix: string;
  name: string;
  category: string;
  therapeuticSegment: string;
  keyIngredients: string;
  description: string;
  clinicalRationale: string;
  metricLabel: string;
  metricValue: string;
  status: 'FSSAI Approved' | 'Clinical Ready' | 'In Stock' | 'Coming Soon';
  dosageForm: string;
  packSize: string;
  compliance: string;
  featured?: boolean;
  isComingSoon?: boolean;
}

export interface IngredientMonograph {
  id: string;
  formulation: string;
  activeCompound: string;
  therapeuticSegment: string;
  clinicalIndication: string;
  assayPurity: string;
  bioavailabilityScore: number;
  regulatoryStatus: 'FSSAI Approved' | 'Pharmacopoeial' | 'GMP Validated' | 'Coming Soon';
}

export interface FocusArea {
  id: 'health' | 'nutrition' | 'living';
  number: string;
  title: string;
  summary: string;
  detailIntro: string;
  highlightsTitle: string;
  highlights: string[];
}

export const COMPANY_INFO = {
  legalName: 'Genovaris Lifesciences Private Limited',
  shortName: 'Genovaris Lifesciences',
  fssaiLicense: '21126016000816',
  gstin: '20AMDPA2242F2Z2',
  phoneDisplay: '+91 8102946105',
  phoneRaw: '8102946105',
  email: 'genovarislifesciences@gmail.com',
  website: 'https://genovarislifesciences.in/',
  addressLine1: '3A, Third Floor, Aparajita Apt.',
  addressLine2: 'Dhobi Ghat Road, Lalpur',
  addressCityState: 'Ranchi, Jharkhand – 834001, India',
  stateJurisdiction: 'Jharkhand (State Code 20)',
} as const;

export const MEDICAL_PRODUCTS: MedicalProduct[] = [
  {
    id: 'prod-bonebro',
    code: 'GNV-MED-01',
    numberPrefix: '01',
    name: 'BONEBRO',
    category: 'Bone & Nutritional Support',
    therapeuticSegment: 'Orthopedics & Osteo-Wellness',
    keyIngredients: 'Calcium, Vitamin K2-7, Zinc, Magnesium, Vitamin D3',
    description:
      "A specialized formula designed to support normal bone health. BONEBRO provides essential calcium nutritional support alongside crucial vitamins and minerals that assist in the body's natural maintenance processes.",
    clinicalRationale:
      'Synergistic calcium-mineral chelate enhanced with Vitamin K2-7 (menaquinone) to direct calcium into osteoid matrix rather than vascular tissue.',
    metricLabel: 'Mineral Bioavailability',
    metricValue: '99.4% Chelation',
    status: 'FSSAI Approved',
    dosageForm: 'Tablets / Softgels',
    packSize: '30 Tablets (3 x 10 Blister)',
    compliance: 'FSSAI Lic: 21126016000816',
    featured: true,
  },
  {
    id: 'prod-redxt',
    code: 'GNV-MED-02',
    numberPrefix: '02',
    name: 'RED-XT',
    category: 'Iron & Micronutrient Support',
    therapeuticSegment: 'Hematology & RBC Synthesis',
    keyIngredients: 'Ferrous Ascorbate, Folic Acid, Cyanocobalamin, Pyridoxine, Vitamin D3',
    description:
      'Comprehensive iron nutrition. RED-XT combines highly absorbable iron forms with folate and Vitamin B12, providing essential nutritional support related to normal red blood cell formation.',
    clinicalRationale:
      'Ferrous ascorbate complex provides dual elemental iron release with ascorbic reduction to maintain high mucosal absorption without standard gastric irritation.',
    metricLabel: 'GI Tolerability',
    metricValue: 'Gentle & Non-Constipating',
    status: 'FSSAI Approved',
    dosageForm: 'Film-Coated Tablets',
    packSize: '10 x 10 Strip Pack',
    compliance: 'FSSAI Lic: 21126016000816',
    featured: true,
  },
  {
    id: 'prod-cerebracb',
    code: 'GNV-MED-03',
    numberPrefix: '03',
    name: 'CEREBRA-CB',
    category: 'Cognitive Nutritional Support',
    therapeuticSegment: 'Neuro-Nutritional Health',
    keyIngredients: 'Cerebroprotein, Omega-3, Vitamin E, Vitamin D3, Vitamin B12',
    description:
      'Targeted neuro-nutritional support. Formulated with Omega-3 and essential vitamins to support general cognitive function and overall nervous system health as part of a balanced lifestyle.',
    clinicalRationale:
      'Active cerebroprotein bio-peptides paired with neuro-protective DHA/EPA fatty acids to nourish myelin sheath integrity and neurotransmitter homeostasis.',
    metricLabel: 'Neuro-Active Potency',
    metricValue: 'High DHA/EPA Ratio',
    status: 'FSSAI Approved',
    dosageForm: 'Soft Gelatin Capsules',
    packSize: '10 x 10 Softgels',
    compliance: 'FSSAI Lic: 21126016000816',
    featured: true,
  },
  {
    id: 'prod-protizenhp',
    code: 'GNV-MED-04',
    numberPrefix: '04',
    name: 'PROTIZEN-HP',
    category: 'Protein & Daily Nutrition',
    therapeuticSegment: 'Clinical Nutrition & Convalescence',
    keyIngredients: 'High-quality protein profile, Whey isolate, BCAAs & balanced micronutrients',
    description:
      'Comprehensive daily nutritional support. Protizen-HP provides essential protein nutrition necessary for muscle support and overall recovery, ideal for maintaining an active and healthy life.',
    clinicalRationale:
      'High-biological-value protein matrix engineered with branched-chain amino acids for post-operative recovery, sarcopenia prevention, and immune synthesis.',
    metricLabel: 'Protein Purity (PDCAAS)',
    metricValue: '1.0 Score Profile',
    status: 'FSSAI Approved',
    dosageForm: 'High Protein Powder',
    packSize: '400g Food-Grade Tin',
    compliance: 'FSSAI Lic: 21126016000816',
    featured: true,
  },
  {
    id: 'prod-cardiovaris',
    code: 'GNV-MED-05',
    numberPrefix: '05',
    name: 'CARDIOVARIS-Q',
    category: 'Cardiovascular Support',
    therapeuticSegment: 'Cardiology & Cellular Bioenergetics',
    keyIngredients: 'Coenzyme Q10 (Ubiquinone), L-Carnitine, Lycopene, Piperine',
    description:
      'Advanced mitochondrial antioxidant complex formulated to support myocardial contractility, cellular adenosine triphosphate (ATP) synthesis, and vascular elasticity.',
    clinicalRationale:
      'Bio-enhanced with piperine extract for 3x greater CoQ10 plasma concentration, supporting cellular bioenergetics and cardiovascular management.',
    metricLabel: 'Pipeline Status',
    metricValue: 'Coming Soon',
    status: 'Coming Soon',
    dosageForm: 'Soft Gelatin Capsules',
    packSize: '3 x 10 Blisters',
    compliance: 'Formulation Phase · Launching Soon',
    featured: false,
    isComingSoon: true,
  },
];

export const INGREDIENT_MONOGRAPHS: IngredientMonograph[] = [
  {
    id: 'MONO-01',
    formulation: 'BONEBRO',
    activeCompound: 'Calcium Citrate Malate + Menaquinone-7 (Vit K2-7)',
    therapeuticSegment: 'Orthopedics',
    clinicalIndication: 'Osteopenia, osteoporosis prophylaxis, fracture healing acceleration',
    assayPurity: '99.8% Purity',
    bioavailabilityScore: 99.4,
    regulatoryStatus: 'FSSAI Approved',
  },
  {
    id: 'MONO-02',
    formulation: 'RED-XT',
    activeCompound: 'Ferrous Ascorbate + L-Methylfolate + Mecobalamin',
    therapeuticSegment: 'Hematology',
    clinicalIndication: 'Iron deficiency anemia, chronic blood loss, prenatal hematinics',
    assayPurity: '99.5% Purity',
    bioavailabilityScore: 99.1,
    regulatoryStatus: 'FSSAI Approved',
  },
  {
    id: 'MONO-03',
    formulation: 'CEREBRA-CB',
    activeCompound: 'Cerebroprotein Hydrolysate + Docosahexaenoic Acid (DHA)',
    therapeuticSegment: 'Neurology',
    clinicalIndication: 'Cognitive decline, cerebral microvascular recovery, neuro-fatigue',
    assayPurity: '98.9% Purity',
    bioavailabilityScore: 98.7,
    regulatoryStatus: 'FSSAI Approved',
  },
  {
    id: 'MONO-04',
    formulation: 'PROTIZEN-HP',
    activeCompound: 'Whey Protein Isolate + L-Glutamine + Branched Chain Amino Acids',
    therapeuticSegment: 'Clinical Nutrition',
    clinicalIndication: 'Hypoalbuminemia, convalescence, sarcopenia, high-metabolic demand',
    assayPurity: '99.2% Purity',
    bioavailabilityScore: 99.7,
    regulatoryStatus: 'FSSAI Approved',
  },
  {
    id: 'MONO-05',
    formulation: 'CARDIOVARIS-Q',
    activeCompound: 'Bioactive Ubiquinone (CoQ10 100mg) + Levocarnitine',
    therapeuticSegment: 'Cardiology',
    clinicalIndication: 'Cellular bioenergetics, mitochondrial ATP optimization, upcoming launch',
    assayPurity: 'Formulation R&D',
    bioavailabilityScore: 98.9,
    regulatoryStatus: 'Coming Soon',
  },
];

export const THERAPEUTIC_SEGMENTS = [
  'Orthopedics',
  'Hematology',
  'Neurology',
  'Clinical Nutrition',
  'Cardiology',
] as const;

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'health',
    number: '01',
    title: 'Everyday Health',
    summary:
      'Foundational nutritional support designed to fit into daily routines, strengthening natural physiological resilience and micronutrient balance.',
    detailIntro:
      'Everyday vitality starts at the micronutrient baseline. Genovaris Lifesciences formulates foundational supplements to support daily physiological resilience against metabolic depletion and dietary gaps.',
    highlightsTitle: 'Clinical Focus Pillars',
    highlights: [
      'Sustained micronutrient repletion with gentle gastric tolerability',
      'Balanced co-factor integration across Zinc, Magnesium, and Folate',
      'Consistent support for immune defense and daily physical vitality',
    ],
  },
  {
    id: 'nutrition',
    number: '02',
    title: 'Targeted Nutrition',
    summary:
      'Formulations focused on specific nutritional needs—from bone mineral density and hemoglobin synthesis to neuro-cognitive support.',
    detailIntro:
      'Targeted nutrition goes beyond generic multivitamins. We deliver precision formulations designed around specific physiological needs—from bone matrix mineralization (BONEBRO) to neuro-nutritional care (CEREBRA-CB).',
    highlightsTitle: 'Bioavailability Optimization',
    highlights: [
      'Vitamin K2-7 (MK-7) paired with calcium for targeted bone utilization',
      'Ferrous Ascorbate chelate engineered for high mucosal tolerance',
      'High-PDCAAS whey isolate and amino acid profile in PROTIZEN-HP',
    ],
  },
  {
    id: 'living',
    number: '03',
    title: 'Better Living',
    summary:
      'Practical nutritional solutions designed for patient adherence, clean formulation standards, and reliable long-term wellness.',
    detailIntro:
      'Health solutions must be practical, safe, and comfortable for consistent long-term use. Genovaris designs each dosage format to maximize patient adherence and maintain strict safety benchmarks.',
    highlightsTitle: 'Adherence & Purity Principles',
    highlights: [
      'High GI tolerance designed to avoid metallic aftertaste',
      'Moisture-sealed blister strips and food-grade protective tins',
      'Assayed raw ingredients compliant with FSSAI standards',
    ],
  },
];
