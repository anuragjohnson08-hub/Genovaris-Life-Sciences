import type { IngredientMonograph, MedicalProduct } from '../data/catalog';

export type ProductSortOption =
  | 'default'
  | 'name-asc'
  | 'name-desc'
  | 'category'
  | 'metric'
  | 'status';

export interface SplitPortfolioResult {
  active: MedicalProduct[];
  pipeline: MedicalProduct[];
}

export function splitPortfolio(products: MedicalProduct[]): SplitPortfolioResult {
  const active: MedicalProduct[] = [];
  const pipeline: MedicalProduct[] = [];

  for (const product of products) {
    if (product.isComingSoon || product.status === 'Coming Soon') {
      pipeline.push(product);
    } else {
      active.push(product);
    }
  }

  return { active, pipeline };
}

export function sortProducts(
  products: MedicalProduct[],
  sortBy: ProductSortOption
): MedicalProduct[] {
  const list = [...products];

  switch (sortBy) {
    case 'name-asc':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return list.sort((a, b) => b.name.localeCompare(a.name));
    case 'category':
      return list.sort((a, b) => a.category.localeCompare(b.category));
    case 'metric':
      return list.sort((a, b) => {
        const numA = parseFloat(a.metricValue.replace(/[^0-9.]/g, '')) || 0;
        const numB = parseFloat(b.metricValue.replace(/[^0-9.]/g, '')) || 0;
        if (numA !== numB) return numB - numA;
        return a.metricValue.localeCompare(b.metricValue);
      });
    case 'status':
      return list.sort((a, b) => {
        const aSoon = Boolean(a.isComingSoon || a.status === 'Coming Soon');
        const bSoon = Boolean(b.isComingSoon || b.status === 'Coming Soon');
        if (aSoon !== bSoon) return aSoon ? 1 : -1;
        return a.status.localeCompare(b.status);
      });
    case 'default':
    default:
      return list;
  }
}

export function filterMonographs(
  monographs: IngredientMonograph[],
  searchQuery: string,
  filterSegment: string
): IngredientMonograph[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return monographs.filter((item) => {
    const matchesSearch =
      normalizedQuery.length === 0 ||
      item.formulation.toLowerCase().includes(normalizedQuery) ||
      item.activeCompound.toLowerCase().includes(normalizedQuery) ||
      item.clinicalIndication.toLowerCase().includes(normalizedQuery) ||
      item.id.toLowerCase().includes(normalizedQuery);

    const matchesSegment =
      filterSegment === 'ALL' || item.therapeuticSegment === filterSegment;

    return matchesSearch && matchesSegment;
  });
}

function escapeCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export function buildMonographsCsv(monographs: IngredientMonograph[]): string {
  const headers =
    'ID,Formulation,Active Compound,Therapeutic Segment,Clinical Indication,Assay Purity,Bioavailability,Regulatory Status';

  const rows = monographs.map((m) =>
    [
      m.id,
      m.formulation,
      m.activeCompound,
      m.therapeuticSegment,
      m.clinicalIndication,
      m.assayPurity,
      `${m.bioavailabilityScore}%`,
      m.regulatoryStatus,
    ]
      .map(escapeCsvCell)
      .join(',')
  );

  return [headers, ...rows].join('\n');
}

export function validateEnquiryContact(contact: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = contact.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a valid phone number or email address.' };
  }

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digitsOnly = trimmed.replace(/\D/g, '');
  const isPhone = digitsOnly.length >= 7 && digitsOnly.length <= 15 && /^[+\d\s\-().]+$/.test(trimmed);

  if (!isEmail && !isPhone) {
    return {
      valid: false,
      error: 'Enter a valid email address or phone number (at least 7 digits).',
    };
  }

  return { valid: true };
}
