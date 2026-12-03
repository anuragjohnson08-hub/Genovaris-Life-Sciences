import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import GenovarisLogo, { GenovarisIconMark } from './components/GenovarisLogo.tsx';
import { BubbleCard, RevealSection } from './components/InteractiveCard.tsx';
import { MobileMenuDrawer } from './components/MobileMenuDrawer.tsx';
import {
  AboutDossierModal,
  ComplianceCertModal,
  CorporateContactModal,
  CorporateEnquiryModal,
  FocusAreaModal,
  ProductDetailModal,
} from './components/Modals.tsx';
import { ThemeToggle } from './components/ThemeToggle.tsx';
import {
  COMPANY_INFO,
  FOCUS_AREAS,
  INGREDIENT_MONOGRAPHS,
  MEDICAL_PRODUCTS,
  THERAPEUTIC_SEGMENTS,
  type FocusArea,
  type MedicalProduct,
} from './data/catalog.ts';
import {
  buildMonographsCsv,
  filterMonographs,
  sortProducts,
  splitPortfolio,
  validateEnquiryContact,
  type ProductSortOption,
} from './utils/portfolio.ts';
import {
  applyThemeToDocument,
  readStoredThemePreference,
  resolveTheme,
  writeStoredThemePreference,
  type ThemePreference,
} from './utils/theme.ts';

export { MEDICAL_PRODUCTS };

const PRIMARY_NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#focus', label: 'Our Focus' },
  { href: '#monographs', label: 'Monographs' },
  { href: '#quality', label: 'Quality' },
] as const;

export default function App() {
  // Adaptive theme state (Auto / Light / Dark)
  const [themePreference, setThemePreference] = useState<ThemePreference>(() =>
    readStoredThemePreference()
  );

  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;

    const syncTheme = () => {
      const resolved = resolveTheme(themePreference, Boolean(mediaQuery?.matches));
      applyThemeToDocument(resolved);
    };

    syncTheme();
    writeStoredThemePreference(themePreference);

    if (themePreference === 'system' && mediaQuery) {
      const listener = () => syncTheme();
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [themePreference]);

  // Hover highlight state for selection hover animations
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

  // Navigation & modal states
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MedicalProduct | null>(null);
  const [selectedFocusArea, setSelectedFocusArea] = useState<FocusArea | null>(null);
  const [selectedCert, setSelectedCert] = useState<'fssai' | 'gst' | null>(null);

  // Portfolio sorting
  const [productSortBy, setProductSortBy] = useState<ProductSortOption>('default');

  // Monograph search & filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSegment, setFilterSegment] = useState('ALL');

  // Inline Corporate Enquiry form state
  const [inlineName, setInlineName] = useState('');
  const [inlineContact, setInlineContact] = useState('');
  const [inlineType, setInlineType] = useState('Hospital / Clinical Bulk Supply');
  const [inlineMessage, setInlineMessage] = useState('');
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [inlineSubmitted, setInlineSubmitted] = useState(false);

  // Modal Corporate Enquiry form state
  const [modalName, setModalName] = useState('');
  const [modalContact, setModalContact] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [modalError, setModalError] = useState<string | null>(null);
  const [modalSubmitted, setModalSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const { active: activeProducts, pipeline: pipelineProducts } = useMemo(
    () => splitPortfolio(MEDICAL_PRODUCTS),
    []
  );

  const sortedActiveProducts = useMemo(
    () => sortProducts(activeProducts, productSortBy),
    [activeProducts, productSortBy]
  );

  const filteredMonographs = useMemo(
    () => filterMonographs(INGREDIENT_MONOGRAPHS, searchQuery, filterSegment),
    [searchQuery, filterSegment]
  );

  const handleOpenProductEnquiry = (product: MedicalProduct) => {
    const isComingSoon = Boolean(product.isComingSoon || product.status === 'Coming Soon');
    setSelectedProduct(null);
    setModalSubmitted(false);
    setModalError(null);
    setModalMessage(
      isComingSoon
        ? `Launch notification request for ${product.name} (${product.category} — Coming Soon)`
        : `Enquiry regarding ${product.name} (${product.category})`
    );
    setIsEnquiryOpen(true);
  };

  const handleInlineEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateEnquiryContact(inlineContact);
    if (!result.valid) {
      setInlineError(result.error ?? 'Please enter a valid contact.');
      return;
    }
    setInlineError(null);
    setInlineSubmitted(true);
  };

  const handleModalEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateEnquiryContact(modalContact);
    if (!result.valid) {
      setModalError(result.error ?? 'Please enter a valid contact.');
      return;
    }
    setModalError(null);
    setModalSubmitted(true);
  };

  const handleExportMonographs = () => {
    const csvContent = buildMonographsCsv(filteredMonographs);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Genovaris_Clinical_Monographs_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const segmentFilterOptions = ['ALL', ...THERAPEUTIC_SEGMENTS] as const;

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen w-full bg-[#EAF2EE] dark:bg-[#121516] text-[#0C3559] dark:text-[#F2F5F4] font-sans overflow-x-hidden selection:bg-[#0C3559] selection:text-white dark:selection:bg-[#45B665] dark:selection:text-[#121516] transition-colors duration-200"
      >
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16">
          {/* Top Floating Pill Bar — Strict 3-Zone Contract with Sliding Nav Hover Pill */}
          <header className="sticky top-4 z-40 mb-14 sm:mb-20">
            <div className="bubble-nav rounded-full px-3.5 sm:px-6 py-2.5 flex items-center justify-between gap-6">
              {/* Zone 1: Brand (+ Mobile Menu Trigger) */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(true)}
                  aria-label="Open navigation menu"
                  className="md:hidden w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer"
                >
                  <Menu className="w-5 h-5" />
                </button>

                <a
                  href="#top"
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3559] dark:focus-visible:ring-[#45B665] rounded-full"
                >
                  <GenovarisLogo variant="nav" />
                </a>
              </div>

              {/* Zone 2: 5 Concise Single-Line Links with Sliding Selection Hover Pill */}
              <nav
                aria-label="Primary"
                onMouseLeave={() => setHoveredNav(null)}
                className="hidden md:flex items-center gap-1.5 text-sm font-medium text-[#3B554D] dark:text-[#B0BAB9]"
              >
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isHovered = hoveredNav === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onMouseEnter={() => setHoveredNav(item.href)}
                      onFocus={() => setHoveredNav(item.href)}
                      onBlur={() => setHoveredNav(null)}
                      className="relative px-3.5 py-1.5 rounded-full transition-colors duration-150 hover:text-[#0C3559] dark:hover:text-[#F2F5F4] whitespace-nowrap shrink-0"
                    >
                      {isHovered && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[#EAF2EE] dark:bg-[#272E31]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              {/* Zone 3: Single Primary CTA */}
              <div className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setModalSubmitted(false);
                    setModalError(null);
                    setModalMessage('');
                    setIsEnquiryOpen(true);
                  }}
                  className="group px-5 py-2.5 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </header>

          <main className="space-y-16 sm:space-y-24">
            {/* Hero Section — Immediate Zero-Latency Visibility with Subtle Polish */}
            <section className="text-center max-w-3xl mx-auto pt-2 sm:pt-4">
              <p className="text-xs sm:text-sm font-medium text-[#46635A] dark:text-[#9AA5A4] mb-5">
                <span>FSSAI Reg. </span>
                <span className="font-mono tabular-nums text-[#0C3559] dark:text-[#F2F5F4]">
                  {COMPANY_INFO.fssaiLicense}
                </span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Ranchi, Jharkhand</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl md:text-[3.75rem] font-bold tracking-[-0.025em] text-[#0C3559] dark:text-[#F2F5F4] leading-[1.06] mb-6">
                Health solutions designed around better living.
              </h1>

              <p className="text-base sm:text-lg text-[#334155] dark:text-[#B8C1C0] leading-relaxed max-w-2xl mx-auto mb-9">
                Nutrition-focused formulations created to support everyday health, clinical recovery, and normal physiological function—engineered with bioavailable actives and transparent quality standards.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#products"
                  className="group px-7 py-3.5 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm sm:text-base font-semibold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Explore Products</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="px-7 py-3.5 rounded-full bg-white dark:bg-[#1B2022] hover:bg-[#F7FBF9] dark:hover:bg-[#23292C] text-[#0C3559] dark:text-[#F2F5F4] border border-[#D4E4DC] dark:border-[#2B3235] hover:border-[#B6D0C4] dark:hover:border-[#3D474B] text-sm sm:text-base font-semibold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  Corporate Office
                </button>
              </div>
            </section>

            {/* About Genovaris — Full-Width 2-Column Bubble */}
            <RevealSection id="about" className="scroll-mt-28">
              <div className="bubble-surface rounded-[32px] p-7 sm:p-10 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-2">
                      About Genovaris Lifesciences
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#0C3559] dark:text-[#F2F5F4] leading-tight mb-4">
                      Better nutrition. Better everyday living.
                    </h2>
                    <p className="text-sm sm:text-base text-[#334155] dark:text-[#B8C1C0] leading-relaxed mb-7 max-w-xl">
                      Genovaris Lifesciences focuses on targeted nutritional products designed to support bone health, micronutrient repletion, cognitive wellness, and clinical protein recovery across Indian healthcare settings.
                    </p>

                    <button
                      type="button"
                      onClick={() => setIsAboutExpanded(true)}
                      className="group px-5 py-2.5 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] border border-[#D4E4DC] dark:border-[#343D41] text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Read Corporate Dossier</span>
                      <ArrowUpRight className="w-4 h-4 text-[#247A37] dark:text-[#45B665] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                  <div className="lg:col-span-5 lg:border-l lg:border-[#E2ECE7] dark:lg:border-[#2B3235] lg:pl-10">
                    <dl className="divide-y divide-[#E2ECE7] dark:divide-[#2B3235]">
                      <div className="py-4 first:pt-0">
                        <dt className="text-xs font-medium text-[#526A62] dark:text-[#9AA5A4] mb-1">
                          FSSAI Registration
                        </dt>
                        <dd className="text-base font-semibold font-mono text-[#0C3559] dark:text-[#F2F5F4] tabular-nums">
                          {COMPANY_INFO.fssaiLicense}
                        </dd>
                      </div>
                      <div className="py-4">
                        <dt className="text-xs font-medium text-[#526A62] dark:text-[#9AA5A4] mb-1">
                          GST Corporate Registry
                        </dt>
                        <dd className="text-base font-semibold font-mono text-[#0C3559] dark:text-[#F2F5F4] tabular-nums">
                          {COMPANY_INFO.gstin}
                        </dd>
                      </div>
                      <div className="py-4 last:pb-0">
                        <dt className="text-xs font-medium text-[#526A62] dark:text-[#9AA5A4] mb-1">
                          Core Therapeutic Areas
                        </dt>
                        <dd className="text-sm font-semibold text-[#0C3559] dark:text-[#F2F5F4]">
                          Orthopedics, Hematology, Neuro-Nutrition &amp; Clinical Protein
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* Product Portfolio — 2×2 Active Bubble Grid + Full-Width Coming Soon Banner */}
            <RevealSection id="products" className="scroll-mt-28">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
                <div>
                  <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-2">
                    Product Portfolio
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0C3559] dark:text-[#F2F5F4]">
                    Formulated for Wellness.
                  </h2>
                  <p className="text-sm sm:text-base text-[#334155] dark:text-[#B8C1C0] mt-2 max-w-xl">
                    Four active commercial formulations plus our upcoming cardiovascular pipeline product.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 bg-white dark:bg-[#1B2022] border border-[#D4E4DC] dark:border-[#2B3235] hover:border-[#B6D0C4] dark:hover:border-[#3D474B] rounded-full px-4 py-2 transition-colors">
                    <ArrowUpDown className="w-4 h-4 text-[#526A62] dark:text-[#9AA5A4] shrink-0" />
                    <label
                      htmlFor="portfolio-sort"
                      className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] whitespace-nowrap"
                    >
                      Sort:
                    </label>
                    <select
                      id="portfolio-sort"
                      value={productSortBy}
                      onChange={(e) => setProductSortBy(e.target.value as ProductSortOption)}
                      className="bg-transparent text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] focus:outline-none cursor-pointer pr-1"
                    >
                      <option value="default" className="bg-white dark:bg-[#1B2022] text-[#0C3559] dark:text-[#F2F5F4]">
                        Catalogue Order
                      </option>
                      <option value="name-asc" className="bg-white dark:bg-[#1B2022] text-[#0C3559] dark:text-[#F2F5F4]">
                        Name (A to Z)
                      </option>
                      <option value="name-desc" className="bg-white dark:bg-[#1B2022] text-[#0C3559] dark:text-[#F2F5F4]">
                        Name (Z to A)
                      </option>
                      <option value="category" className="bg-white dark:bg-[#1B2022] text-[#0C3559] dark:text-[#F2F5F4]">
                        Category (A to Z)
                      </option>
                      <option value="metric" className="bg-white dark:bg-[#1B2022] text-[#0C3559] dark:text-[#F2F5F4]">
                        Clinical Metric
                      </option>
                      <option value="status" className="bg-white dark:bg-[#1B2022] text-[#0C3559] dark:text-[#F2F5F4]">
                        Regulatory Status
                      </option>
                    </select>
                  </div>

                  {productSortBy !== 'default' && (
                    <button
                      type="button"
                      onClick={() => setProductSortBy('default')}
                      className="px-3.5 py-2 rounded-full bg-white dark:bg-[#1B2022] border border-[#D4E4DC] dark:border-[#2B3235] hover:border-[#B6D0C4] dark:hover:border-[#3D474B] text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] inline-flex items-center gap-1 cursor-pointer transition-all duration-150 active:scale-95 whitespace-nowrap"
                    >
                      <span>Reset</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* 2×2 Grid for 4 Active Commercial Formulations with Layout Reorder Motion */}
              <div
                data-testid="active-products-grid"
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
              >
                {sortedActiveProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="flex"
                  >
                    <BubbleCard
                      onClick={() => setSelectedProduct(product)}
                      ariaLabel={`View details for ${product.name} — ${product.category}`}
                      className="group rounded-[28px] p-6 sm:p-8 flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#526A62] dark:text-[#9AA5A4] mb-4">
                          <span>
                            <span className="font-mono font-semibold text-[#0C3559] dark:text-[#F2F5F4] tabular-nums">
                              {product.numberPrefix}
                            </span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{product.dosageForm}</span>
                          </span>
                          <span className="font-semibold text-[#247A37] dark:text-[#45B665] whitespace-nowrap">
                            {product.status}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0C3559] dark:text-[#F2F5F4] group-hover:text-[#247A37] dark:group-hover:text-[#45B665] transition-colors mb-1">
                          {product.name}
                        </h3>
                        <p className="text-sm font-medium text-[#526A62] dark:text-[#9AA5A4] mb-4">
                          {product.category}
                        </p>

                        <p className="text-sm text-[#334155] dark:text-[#B8C1C0] leading-relaxed mb-5">
                          {product.description}
                        </p>
                      </div>

                      <div>
                        <div className="bubble-well rounded-[20px] p-4 mb-5">
                          <span className="block text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] mb-1">
                            Key Actives
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-[#0C3559] dark:text-[#F2F5F4] leading-snug block">
                            {product.keyIngredients}
                          </span>
                        </div>

                        <div className="pt-4 border-t border-[#E2ECE7] dark:border-[#2B3235] flex items-center justify-between gap-4">
                          <div>
                            <span className="block text-xs text-[#526A62] dark:text-[#9AA5A4]">
                              {product.metricLabel}
                            </span>
                            <span className="text-sm font-semibold text-[#0C3559] dark:text-[#F2F5F4] tabular-nums">
                              {product.metricValue}
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] group-hover:text-[#247A37] dark:group-hover:text-[#45B665] transition-colors whitespace-nowrap shrink-0">
                            <span>View details</span>
                            <ChevronRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </BubbleCard>
                  </motion.div>
                ))}
              </div>

              {/* Full-Width Horizontal Coming Soon Pipeline Banner */}
              {pipelineProducts.map((product) => (
                <BubbleCard
                  key={product.id}
                  variant="pipeline"
                  onClick={() => setSelectedProduct(product)}
                  ariaLabel={`View upcoming pipeline product ${product.name}`}
                  className="group rounded-[28px] p-6 sm:p-8"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6B5B35] dark:text-[#D6C28F]">
                        <span className="font-mono tabular-nums">{product.numberPrefix}</span>
                        <span aria-hidden="true">·</span>
                        <span>Upcoming Pipeline</span>
                        <span aria-hidden="true">·</span>
                        <span>Coming Soon</span>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0C3559] dark:text-[#F2F5F4] group-hover:text-[#6B5B35] dark:group-hover:text-[#D6C28F] transition-colors">
                          {product.name}
                        </h3>
                        <span className="text-sm font-medium text-[#526A62] dark:text-[#A3ACA9]">
                          {product.category}
                        </span>
                      </div>

                      <p className="text-sm text-[#334155] dark:text-[#C5C3BA] leading-relaxed">
                        {product.description}
                      </p>

                      <p className="text-xs text-[#526A62] dark:text-[#A3ACA9]">
                        <strong className="font-semibold text-[#0C3559] dark:text-[#F2F5F4]">
                          Key Actives:{' '}
                        </strong>
                        {product.keyIngredients}
                      </p>
                    </div>

                    <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#E2DCCB] dark:border-[#3A3528] shrink-0">
                      <div className="text-left lg:text-right text-xs text-[#526A62] dark:text-[#A3ACA9]">
                        <div className="font-semibold text-[#0C3559] dark:text-[#F2F5F4]">
                          {product.dosageForm}
                        </div>
                        <div>{product.packSize}</div>
                      </div>

                      <span className="px-5 py-2.5 rounded-full bg-white dark:bg-[#2C281F] border border-[#D8D1BE] dark:border-[#4B4433] text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] group-hover:bg-[#0C3559] dark:group-hover:bg-[#D6C28F] group-hover:text-white dark:group-hover:text-[#17150F] group-hover:border-[#0C3559] dark:group-hover:border-[#D6C28F] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span>Launch Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </BubbleCard>
              ))}
            </RevealSection>

            {/* Our Focus — Editorial Numbered Bubble Cards */}
            <RevealSection id="focus" className="scroll-mt-28">
              <div className="max-w-2xl mb-8">
                <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-2">
                  Our Focus
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0C3559] dark:text-[#F2F5F4]">
                  Designed around everyday wellness.
                </h2>
                <p className="text-sm sm:text-base text-[#334155] dark:text-[#B8C1C0] mt-2">
                  Our portfolio addresses core areas of daily nutritional support with verified ingredients.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {FOCUS_AREAS.map((area) => (
                  <BubbleCard
                    key={area.id}
                    onClick={() => setSelectedFocusArea(area)}
                    ariaLabel={`Learn more about ${area.title}`}
                    className="group rounded-[28px] p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-mono text-xs font-semibold text-[#247A37] dark:text-[#45B665] tabular-nums mb-4">
                        {area.number}
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#0C3559] dark:text-[#F2F5F4] mb-2.5">
                        {area.title}
                      </h3>
                      <p className="text-sm text-[#334155] dark:text-[#B8C1C0] leading-relaxed mb-6">
                        {area.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2ECE7] dark:border-[#2B3235] flex items-center justify-between text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] group-hover:text-[#247A37] dark:group-hover:text-[#45B665] transition-colors">
                      <span>Read overview</span>
                      <ChevronRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </BubbleCard>
                ))}
              </div>
            </RevealSection>

            {/* Clinical Monograph Directory with Interactive Sliding Filter Tabs */}
            <RevealSection id="monographs" className="scroll-mt-28">
              <div className="bubble-surface rounded-[32px] p-6 sm:p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-1.5">
                      Medical Monograph Directory
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0C3559] dark:text-[#F2F5F4]">
                      Active Formulations &amp; Pharmacology
                    </h2>
                    <p className="text-sm text-[#526A62] dark:text-[#9AA5A4] mt-1">
                      Clinical specifications, assay purity profiles, and regulatory status.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleExportMonographs}
                    className="group self-start md:self-auto px-4 py-2.5 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] border border-[#D4E4DC] dark:border-[#343D41] text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] inline-flex items-center gap-2 transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 text-[#247A37] dark:text-[#45B665] transition-transform duration-150 group-hover:translate-y-0.5" />
                    <span>Download CSV</span>
                  </button>
                </div>

                {/* Search Input */}
                <div className="relative mb-4">
                  <label htmlFor="monograph-search" className="sr-only">
                    Search formulations, active compounds, or indications
                  </label>
                  <Search className="w-4 h-4 text-[#526A62] dark:text-[#9AA5A4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="monograph-search"
                    type="text"
                    placeholder="Search formulation, compound, or indication..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bubble-input rounded-full text-sm text-[#0C3559] dark:text-[#F2F5F4] placeholder:text-[#7D948C] dark:placeholder:text-[#7A8685] focus:outline-none"
                  />
                </div>

                {/* Interactive Segmented Filter Bar with Sliding Hover & Active Pill */}
                <div
                  role="tablist"
                  aria-label="Filter monographs by therapeutic area"
                  onMouseLeave={() => setHoveredSegment(null)}
                  className="flex flex-wrap items-center gap-1 p-1.5 rounded-[22px] sm:rounded-full bg-[#F3F8F5] dark:bg-[#23292C] border border-[#DCEAE3] dark:border-[#2E363A] mb-6"
                >
                  {segmentFilterOptions.map((segment) => {
                    const isActive = filterSegment === segment;
                    const isHovered = hoveredSegment === segment && !isActive;
                    const label = segment === 'ALL' ? 'All Areas' : segment;

                    return (
                      <button
                        key={segment}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setFilterSegment(segment)}
                        onMouseEnter={() => setHoveredSegment(segment)}
                        className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3559] dark:focus-visible:ring-[#45B665] ${
                          isActive
                            ? 'text-white dark:text-[#121516]'
                            : 'text-[#46635A] dark:text-[#9AA5A4] hover:text-[#0C3559] dark:hover:text-[#F2F5F4]'
                        }`}
                      >
                        {isHovered && (
                          <motion.span
                            layoutId="monograph-segment-hover"
                            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                            className="absolute inset-0 rounded-full bg-white/80 dark:bg-[#2F373B]"
                            aria-hidden="true"
                          />
                        )}
                        {isActive && (
                          <motion.span
                            layoutId="monograph-segment-active"
                            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                            className="absolute inset-0 rounded-full bg-[#0C3559] dark:bg-[#F2F5F4]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="overflow-x-auto rounded-[22px] border border-[#DCEAE3] dark:border-[#2B3235]">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#F3F8F5] dark:bg-[#23292C] border-b border-[#DCEAE3] dark:border-[#2B3235] text-[#0C3559] dark:text-[#F2F5F4] font-semibold">
                        <th className="py-3.5 px-4 whitespace-nowrap">Formulation</th>
                        <th className="py-3.5 px-4">Active Compound</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Segment</th>
                        <th className="py-3.5 px-4">Clinical Indication</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Bioavailability</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E7F0EC] dark:divide-[#272E31] bg-white dark:bg-[#1B2022]">
                      {filteredMonographs.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-[#F7FBF9] dark:hover:bg-[#22282B] transition-colors duration-150"
                        >
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span className="font-display font-bold text-[#0C3559] dark:text-[#F2F5F4] block">
                              {item.formulation}
                            </span>
                            <span className="text-[11px] font-mono text-[#526A62] dark:text-[#9AA5A4] tabular-nums">
                              {item.id}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 max-w-xs font-medium text-[#0C3559] dark:text-[#E7ECEB]">
                            {item.activeCompound}
                          </td>
                          <td className="py-3.5 px-4 text-[#526A62] dark:text-[#9AA5A4] font-medium whitespace-nowrap">
                            {item.therapeuticSegment}
                          </td>
                          <td className="py-3.5 px-4 text-[#334155] dark:text-[#B8C1C0] max-w-xs text-xs leading-relaxed">
                            {item.clinicalIndication}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span className="font-bold font-mono text-[#247A37] dark:text-[#45B665] tabular-nums block">
                              {item.bioavailabilityScore.toFixed(1)}%
                            </span>
                            <span className="text-[11px] text-[#526A62] dark:text-[#9AA5A4]">
                              {item.assayPurity}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span
                              className={`text-xs font-semibold ${
                                item.regulatoryStatus === 'Coming Soon'
                                  ? 'text-[#6B5B35] dark:text-[#D6C28F]'
                                  : 'text-[#247A37] dark:text-[#45B665]'
                              }`}
                            >
                              {item.regulatoryStatus}
                            </span>
                          </td>
                        </tr>
                      ))}

                      {filteredMonographs.length === 0 && (
                        <tr>
                          <td
                            colSpan={6}
                            className="py-10 px-4 text-center text-sm text-[#526A62] dark:text-[#9AA5A4]"
                          >
                            <p className="mb-3">
                              No formulations match your current search or filter.
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                setFilterSegment('ALL');
                              }}
                              className="px-4 py-2 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] cursor-pointer transition-colors"
                            >
                              Clear filters
                            </button>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </RevealSection>

            {/* Quality Assurance & Compliance */}
            <RevealSection id="quality" className="scroll-mt-28">
              <div className="bubble-surface rounded-[32px] p-7 sm:p-10 md:p-12">
                <div className="max-w-2xl mb-8">
                  <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-2">
                    Quality Assurance
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0C3559] dark:text-[#F2F5F4]">
                    Transparency &amp; Compliance
                  </h2>
                  <p className="text-sm sm:text-base text-[#334155] dark:text-[#B8C1C0] mt-2 leading-relaxed">
                    As a registered corporate entity in India, Genovaris Lifesciences adheres to national regulatory frameworks governing nutritional products and health supplements.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <BubbleCard
                    onClick={() => setSelectedCert('fssai')}
                    ariaLabel="Verify FSSAI Registration certificate"
                    className="group rounded-[24px] p-6 flex flex-col justify-between bg-[#F7FBF9] dark:bg-[#202629]"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-2">
                        Food Safety Authority · India
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0C3559] dark:text-[#F2F5F4] mb-1">
                        FSSAI Registration
                      </h3>
                      <div className="font-mono text-lg font-bold text-[#0C3559] dark:text-[#F2F5F4] tabular-nums mb-3">
                        {COMPANY_INFO.fssaiLicense}
                      </div>
                      <p className="text-xs sm:text-sm text-[#334155] dark:text-[#B8C1C0] leading-relaxed mb-5">
                        Compliant with the Food Safety and Standards Authority of India for nutritional formulations and dietary supplements.
                      </p>
                    </div>
                    <div className="pt-3.5 border-t border-[#DCEAE3] dark:border-[#2E363A] flex items-center justify-between text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] group-hover:text-[#247A37] dark:group-hover:text-[#45B665] transition-colors">
                      <span>Verify compliance details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </BubbleCard>

                  <BubbleCard
                    onClick={() => setSelectedCert('gst')}
                    ariaLabel="Verify GST Registration details"
                    className="group rounded-[24px] p-6 flex flex-col justify-between bg-[#F7FBF9] dark:bg-[#202629]"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] mb-2">
                        Corporate Tax Registry · Jharkhand
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0C3559] dark:text-[#F2F5F4] mb-1">
                        GST Registration
                      </h3>
                      <div className="font-mono text-lg font-bold text-[#0C3559] dark:text-[#F2F5F4] tabular-nums mb-3">
                        {COMPANY_INFO.gstin}
                      </div>
                      <p className="text-xs sm:text-sm text-[#334155] dark:text-[#B8C1C0] leading-relaxed mb-5">
                        Authorized commercial registration validating our corporate operations and supply infrastructure headquartered in Ranchi.
                      </p>
                    </div>
                    <div className="pt-3.5 border-t border-[#DCEAE3] dark:border-[#2E363A] flex items-center justify-between text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] group-hover:text-[#247A37] dark:group-hover:text-[#45B665] transition-colors">
                      <span>Verify corporate registry</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </BubbleCard>
                </div>

                <div className="rounded-[20px] bg-[#F7F5EE] dark:bg-[#211F1A] border border-[#E2DCCB] dark:border-[#3A3528] p-4 sm:p-5 text-xs text-[#4A4331] dark:text-[#D0C6AA] leading-relaxed">
                  <strong className="font-semibold text-[#2F2A1E] dark:text-[#EDE2C4]">
                    Medical &amp; Nutritional Disclaimer:{' '}
                  </strong>
                  Products listed are nutritional supplements and are not intended to diagnose, treat, cure, or prevent any disease. Consult a qualified healthcare professional for medical advice or treatment decisions.
                </div>
              </div>
            </RevealSection>

            {/* Corporate Office & Institutional Enquiry */}
            <RevealSection id="contact" className="scroll-mt-28">
              <div className="bubble-surface rounded-[32px] p-7 sm:p-10 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-6">
                    <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-2">
                      Corporate Headquarters
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0C3559] dark:text-[#F2F5F4] mb-4">
                      Connect with Genovaris Lifesciences.
                    </h2>
                    <p className="text-sm sm:text-base text-[#334155] dark:text-[#B8C1C0] leading-relaxed mb-8">
                      Reach our Ranchi team for institutional supply, clinical samples, or authorized distribution partnerships.
                    </p>

                    <div className="divide-y divide-[#E2ECE7] dark:divide-[#2B3235] text-sm">
                      <div className="flex items-start gap-3 py-3.5 first:pt-0">
                        <MapPin className="w-4 h-4 text-[#247A37] dark:text-[#45B665] shrink-0 mt-1" />
                        <div>
                          <div className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] mb-0.5">
                            Corporate Office Address
                          </div>
                          <address className="not-italic text-[#0C3559] dark:text-[#F2F5F4] font-medium leading-relaxed">
                            {COMPANY_INFO.addressLine1}
                            <br />
                            {COMPANY_INFO.addressLine2}
                            <br />
                            {COMPANY_INFO.addressCityState}
                          </address>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 py-3.5">
                        <Phone className="w-4 h-4 text-[#0C3559] dark:text-[#F2F5F4] shrink-0" />
                        <div>
                          <span className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] block">
                            Direct Phone
                          </span>
                          <a
                            href={`tel:${COMPANY_INFO.phoneRaw}`}
                            className="font-mono font-semibold text-[#247A37] dark:text-[#45B665] hover:underline tabular-nums"
                          >
                            {COMPANY_INFO.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 py-3.5">
                        <Mail className="w-4 h-4 text-[#0C3559] dark:text-[#F2F5F4] shrink-0" />
                        <div>
                          <span className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] block">
                            Official Email
                          </span>
                          <a
                            href={`mailto:${COMPANY_INFO.email}`}
                            className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] hover:underline break-all"
                          >
                            {COMPANY_INFO.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 py-3.5 last:pb-0">
                        <ExternalLink className="w-4 h-4 text-[#247A37] dark:text-[#45B665] shrink-0" />
                        <div>
                          <span className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] block">
                            Official Website
                          </span>
                          <a
                            href={COMPANY_INFO.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#247A37] dark:text-[#45B665] hover:underline"
                          >
                            genovarislifesciences.in
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Inline Enquiry Form */}
                  <div className="lg:col-span-6 bubble-well rounded-[26px] p-6 sm:p-7">
                    <h3 className="font-display text-xl font-bold text-[#0C3559] dark:text-[#F2F5F4] mb-1">
                      Institutional &amp; Product Enquiry
                    </h3>
                    <p className="text-xs text-[#526A62] dark:text-[#9AA5A4] mb-5">
                      Send a message directly to our clinical product desk.
                    </p>

                    {inlineSubmitted ? (
                      <div className="space-y-4">
                        <div className="p-4 rounded-[20px] bg-white dark:bg-[#192A20] border border-[#C2E0CC] dark:border-[#2C4B38] text-sm text-[#1B5E2A] dark:text-[#B9E8C6] flex items-start gap-2.5">
                          <CheckCircle2 className="w-5 h-5 text-[#247A37] dark:text-[#45B665] shrink-0 mt-0.5" />
                          <div>
                            <strong className="font-bold block mb-0.5 text-[#144720] dark:text-[#E5F7EA]">
                              Enquiry submitted
                            </strong>
                            <span>
                              Our Ranchi team will follow up at{' '}
                              <span className="font-semibold">{inlineContact}</span>.
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setInlineSubmitted(false);
                            setInlineName('');
                            setInlineContact('');
                            setInlineMessage('');
                          }}
                          className="px-5 py-2.5 rounded-full bg-white dark:bg-[#1B2022] border border-[#D4E4DC] dark:border-[#343D41] text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] hover:bg-[#EAF2EE] dark:hover:bg-[#2B3235] transition-colors cursor-pointer"
                        >
                          Send another message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleInlineEnquirySubmit} noValidate className="space-y-4">
                        <div>
                          <label
                            htmlFor="inline-enquiry-name"
                            className="block text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1.5"
                          >
                            Name or Organization
                          </label>
                          <input
                            id="inline-enquiry-name"
                            type="text"
                            placeholder="Dr. Rajesh Kumar / City Hospital"
                            value={inlineName}
                            onChange={(e) => setInlineName(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white dark:bg-[#1B2022] border border-[#CFE0D7] dark:border-[#343D41] rounded-[16px] text-sm text-[#0C3559] dark:text-[#F2F5F4] placeholder:text-[#7D948C] dark:placeholder:text-[#7A8685] focus:outline-none focus:border-[#0C3559] dark:focus:border-[#45B665] transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="inline-enquiry-contact"
                            className="block text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1.5"
                          >
                            Phone Number or Email *
                          </label>
                          <input
                            id="inline-enquiry-contact"
                            type="text"
                            required
                            placeholder="Phone number or email"
                            value={inlineContact}
                            onChange={(e) => {
                              setInlineContact(e.target.value);
                              if (inlineError) setInlineError(null);
                            }}
                            aria-invalid={Boolean(inlineError)}
                            className="w-full px-4 py-2.5 bg-white dark:bg-[#1B2022] border border-[#CFE0D7] dark:border-[#343D41] rounded-[16px] text-sm text-[#0C3559] dark:text-[#F2F5F4] placeholder:text-[#7D948C] dark:placeholder:text-[#7A8685] focus:outline-none focus:border-[#0C3559] dark:focus:border-[#45B665] transition-colors"
                          />
                          {inlineError && (
                            <p
                              role="alert"
                              className="text-xs font-medium text-[#B42318] dark:text-[#F97066] mt-1.5"
                            >
                              {inlineError}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="inline-enquiry-purpose"
                            className="block text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1.5"
                          >
                            Enquiry Purpose
                          </label>
                          <select
                            id="inline-enquiry-purpose"
                            value={inlineType}
                            onChange={(e) => setInlineType(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white dark:bg-[#1B2022] border border-[#CFE0D7] dark:border-[#343D41] rounded-[16px] text-sm font-medium text-[#0C3559] dark:text-[#F2F5F4] focus:outline-none focus:border-[#0C3559] dark:focus:border-[#45B665] cursor-pointer transition-colors"
                          >
                            <option>Hospital / Clinical Bulk Supply</option>
                            <option>Pharma PCD / Distribution Franchise</option>
                            <option>Physician &amp; Medical Representative Query</option>
                            <option>Patient &amp; Product Nutrition Guidance</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="inline-enquiry-message"
                            className="block text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1.5"
                          >
                            Message or Products Required
                          </label>
                          <textarea
                            id="inline-enquiry-message"
                            rows={2}
                            placeholder="Specify BONEBRO, RED-XT, CEREBRA-CB, PROTIZEN-HP..."
                            value={inlineMessage}
                            onChange={(e) => setInlineMessage(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white dark:bg-[#1B2022] border border-[#CFE0D7] dark:border-[#343D41] rounded-[16px] text-sm text-[#0C3559] dark:text-[#F2F5F4] placeholder:text-[#7D948C] dark:placeholder:text-[#7A8685] focus:outline-none focus:border-[#0C3559] dark:focus:border-[#45B665] resize-none transition-colors"
                          />
                        </div>

                        <button
                          type="submit"
                          className="group w-full py-3.5 px-6 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
                        >
                          <span>Submit Corporate Enquiry</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </RevealSection>
          </main>

          {/* Quiet Footer */}
          <footer className="mt-16 pt-8 border-t border-[#CBE0D6] dark:border-[#262C2F] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#46635A] dark:text-[#8C9796]">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-white dark:bg-[#F2F5F4] border border-[#D4E4DC] dark:border-[#343D41] flex items-center justify-center shrink-0">
                <GenovarisIconMark size={18} />
              </span>
              <span>
                &copy; {new Date().getFullYear()}{' '}
                <strong className="text-[#0C3559] dark:text-[#F2F5F4]">
                  {COMPANY_INFO.legalName}
                </strong>
                . All rights reserved.
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
              <a
                href="#about"
                className="hover:text-[#0C3559] dark:hover:text-[#F2F5F4] hover:underline underline-offset-4 transition-colors"
              >
                About
              </a>
              <a
                href="#products"
                className="hover:text-[#0C3559] dark:hover:text-[#F2F5F4] hover:underline underline-offset-4 transition-colors"
              >
                Products
              </a>
              <a
                href="#focus"
                className="hover:text-[#0C3559] dark:hover:text-[#F2F5F4] hover:underline underline-offset-4 transition-colors"
              >
                Our Focus
              </a>
              <a
                href="#quality"
                className="hover:text-[#0C3559] dark:hover:text-[#F2F5F4] hover:underline underline-offset-4 transition-colors"
              >
                Quality
              </a>
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="hover:text-[#0C3559] dark:hover:text-[#F2F5F4] hover:underline underline-offset-4 transition-colors cursor-pointer"
              >
                Corporate Office
              </button>
            </div>
          </footer>
        </div>

        {/* Floating Bottom-Right Adaptive Theme Pill (Desktop/Tablet) */}
        <ThemeToggle
          preference={themePreference}
          onChange={setThemePreference}
          variant="floating"
        />

        {/* Modals */}
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onEnquireProduct={handleOpenProductEnquiry}
        />

        <AboutDossierModal
          isOpen={isAboutExpanded}
          onClose={() => setIsAboutExpanded(false)}
          onOpenContact={() => setIsContactOpen(true)}
        />

        <FocusAreaModal
          focusArea={selectedFocusArea}
          onClose={() => setSelectedFocusArea(null)}
        />

        <ComplianceCertModal
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
        />

        <CorporateContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          onOpenEnquiry={() => {
            setModalSubmitted(false);
            setModalError(null);
            setIsEnquiryOpen(true);
          }}
        />

        <CorporateEnquiryModal
          isOpen={isEnquiryOpen}
          onClose={() => {
            setIsEnquiryOpen(false);
            setModalSubmitted(false);
            setModalError(null);
          }}
          name={modalName}
          contact={modalContact}
          message={modalMessage}
          submitted={modalSubmitted}
          error={modalError}
          onNameChange={setModalName}
          onContactChange={(val) => {
            setModalContact(val);
            if (modalError) setModalError(null);
          }}
          onMessageChange={setModalMessage}
          onSubmit={handleModalEnquirySubmit}
          onReset={() => {
            setModalSubmitted(false);
            setModalName('');
            setModalContact('');
            setModalMessage('');
            setModalError(null);
          }}
        />

        <MobileMenuDrawer
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          onOpenEnquiry={() => {
            setModalSubmitted(false);
            setModalError(null);
            setModalMessage('');
            setIsEnquiryOpen(true);
          }}
          onOpenContact={() => setIsContactOpen(true)}
          themePreference={themePreference}
          onThemeChange={setThemePreference}
        />
      </div>
    </MotionConfig>
  );
}
