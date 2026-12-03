import React from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { BubbleModal } from './InteractiveCard.tsx';
import GenovarisLogo from './GenovarisLogo.tsx';
import {
  COMPANY_INFO,
  type FocusArea,
  type MedicalProduct,
} from '../data/catalog.ts';

interface ProductModalProps {
  product: MedicalProduct | null;
  onClose: () => void;
  onEnquireProduct: (product: MedicalProduct) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onEnquireProduct,
}: ProductModalProps) {
  const isComingSoon = Boolean(product?.isComingSoon || product?.status === 'Coming Soon');

  return (
    <BubbleModal
      isOpen={Boolean(product)}
      onClose={onClose}
      maxWidthClass="max-w-xl"
      ariaLabel={product ? `${product.name} product details` : 'Product details'}
    >
      {product && (
        <div>
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <div className="text-xs font-medium text-[#526A62] dark:text-[#9AA5A4] mb-1">
                <span className="font-mono tabular-nums">{product.numberPrefix}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span
                  className={
                    isComingSoon
                      ? 'text-[#6B5B35] dark:text-[#D6C28F]'
                      : 'text-[#247A37] dark:text-[#45B665]'
                  }
                >
                  {isComingSoon ? 'Upcoming Pipeline (Coming Soon)' : product.therapeuticSegment}
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C3559] dark:text-[#F2F5F4] tracking-tight">
                  {product.name}
                </h2>
                <span className="text-xs font-mono font-medium text-[#526A62] dark:text-[#9AA5A4] tabular-nums">
                  {product.code}
                </span>
              </div>
              <p className="text-sm font-medium text-[#526A62] dark:text-[#9AA5A4] mt-0.5">
                {product.category}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center shrink-0 transition-all duration-150 active:scale-95 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {isComingSoon && (
            <div className="p-4 rounded-[20px] bg-[#F7F5EE] dark:bg-[#24211A] border border-[#DDD6C3] dark:border-[#3E3829] mb-5 text-xs text-[#544728] dark:text-[#D6C8A5] leading-relaxed">
              <strong className="font-semibold block mb-0.5 text-[#3F351E] dark:text-[#EDE2C4]">
                Formulation Phase · Launching Soon
              </strong>
              This cardio-cellular formulation is currently undergoing final validation and dissolution testing. Register your interest below for priority notification at launch.
            </div>
          )}

          <div className="bubble-well rounded-[20px] p-4 mb-5">
            <div className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] mb-1">
              Active Key Ingredients
            </div>
            <div className="text-sm font-semibold text-[#0C3559] dark:text-[#F2F5F4] leading-relaxed">
              {product.keyIngredients}
            </div>
          </div>

          <div className="space-y-4 text-sm text-[#334155] dark:text-[#C0C9C8] leading-relaxed mb-6">
            <div>
              <h3 className="font-display text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1">
                Clinical Overview
              </h3>
              <p>{product.description}</p>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1">
                Mechanism &amp; Rationale
              </h3>
              <p>{product.clinicalRationale}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="bubble-well rounded-[18px] p-3.5">
                <span className="text-xs text-[#526A62] dark:text-[#9AA5A4] block mb-0.5">
                  Dosage Format
                </span>
                <span className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-sm">
                  {product.dosageForm}
                </span>
              </div>
              <div className="bubble-well rounded-[18px] p-3.5">
                <span className="text-xs text-[#526A62] dark:text-[#9AA5A4] block mb-0.5">
                  Standard Packaging
                </span>
                <span className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-sm">
                  {product.packSize}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-5 border-t border-[#E2ECE7] dark:border-[#2B3235]">
            <button
              type="button"
              onClick={() => onEnquireProduct(product)}
              className={`group flex-1 min-w-[200px] py-3 px-5 rounded-full text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                isComingSoon
                  ? 'bg-[#6B5B35] hover:bg-[#574A2B] dark:bg-[#D6C28F] dark:hover:bg-[#E3D3A8] text-white dark:text-[#17150F]'
                  : 'bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516]'
              }`}
            >
              <span>{isComingSoon ? 'Notify Me Upon Launch' : 'Request Sample or Quotation'}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </BubbleModal>
  );
}

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export function AboutDossierModal({ isOpen, onClose, onOpenContact }: AboutModalProps) {
  return (
    <BubbleModal
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-2xl"
      ariaLabel="About Genovaris Lifesciences corporate dossier"
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-6">
          <GenovarisLogo variant="nav" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close corporate dossier"
            className="w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-1">
          Corporate Mission &amp; Standards
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C3559] dark:text-[#F2F5F4] tracking-tight mb-4">
          Innovating Life. Enhancing Tomorrow.
        </h2>

        <div className="space-y-4 text-sm text-[#334155] dark:text-[#C0C9C8] leading-relaxed mb-6">
          <p>
            <strong className="text-[#0C3559] dark:text-[#F2F5F4]">{COMPANY_INFO.legalName}</strong> is an Indian life sciences and healthcare organization dedicated to research-grounded, nutrition-oriented formulations engineered to support normal physiological function, recovery, and everyday resilience.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="bubble-well rounded-[20px] p-4">
              <div className="font-display text-sm font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1">
                Formulation Rigor
              </div>
              <p className="text-xs text-[#334155] dark:text-[#B8C1C0] leading-relaxed">
                Active compounds are selected for dissolution consistency, mineral chelation stability, and patient tolerability.
              </p>
            </div>
            <div className="bubble-well rounded-[20px] p-4">
              <div className="font-display text-sm font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1">
                Regulatory Compliance
              </div>
              <p className="text-xs text-[#334155] dark:text-[#B8C1C0] leading-relaxed">
                FSSAI License <span className="font-mono tabular-nums">{COMPANY_INFO.fssaiLicense}</span> and GSTIN{' '}
                <span className="font-mono tabular-nums">{COMPANY_INFO.gstin}</span> registered in Jharkhand, India.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <h3 className="font-display text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-2.5">
              Active &amp; Pipeline Therapeutic Areas
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#334155] dark:text-[#C0C9C8]">
              {[
                'Orthopedic & Bone Mineral Support',
                'Hematology & Iron Repletion',
                'Neuro-Cognitive Nutrition',
                'Clinical Protein & Convalescence',
                'Cardiovascular Bioenergetics (Pipeline)',
              ].map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#247A37] dark:text-[#45B665] shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-5 border-t border-[#E2ECE7] dark:border-[#2B3235]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="group flex-1 min-w-[180px] py-3 px-5 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Contact Headquarters</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </BubbleModal>
  );
}

interface FocusModalProps {
  focusArea: FocusArea | null;
  onClose: () => void;
}

export function FocusAreaModal({ focusArea, onClose }: FocusModalProps) {
  return (
    <BubbleModal
      isOpen={Boolean(focusArea)}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      ariaLabel={focusArea ? `${focusArea.title} details` : 'Focus area details'}
    >
      {focusArea && (
        <div>
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <span className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] block mb-1">
                <span className="font-mono tabular-nums">{focusArea.number}</span> · Therapeutic Pillar
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0C3559] dark:text-[#F2F5F4] tracking-tight">
                {focusArea.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close focus area details"
              className="w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm text-[#334155] dark:text-[#C0C9C8] leading-relaxed mb-5">
            {focusArea.detailIntro}
          </p>

          <div className="bubble-well rounded-[20px] p-4 mb-6">
            <h3 className="font-display text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-2.5">
              {focusArea.highlightsTitle}
            </h3>
            <ul className="space-y-2 text-xs text-[#334155] dark:text-[#C0C9C8]">
              {focusArea.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#247A37] dark:text-[#45B665] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-[#E2ECE7] dark:border-[#2B3235]">
            <a
              href="#products"
              onClick={onClose}
              className="group flex-1 min-w-[180px] py-3 px-5 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 active:scale-[0.98] inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>View Formulations</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </BubbleModal>
  );
}

interface CertModalProps {
  cert: 'fssai' | 'gst' | null;
  onClose: () => void;
}

export function ComplianceCertModal({ cert, onClose }: CertModalProps) {
  return (
    <BubbleModal
      isOpen={Boolean(cert)}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      ariaLabel={cert === 'fssai' ? 'FSSAI license verification' : 'GST registration verification'}
    >
      {cert && (
        <div>
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <span className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] block mb-1">
                Official Compliance Record
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0C3559] dark:text-[#F2F5F4] tracking-tight">
                {cert === 'fssai' ? 'FSSAI Registration' : 'GST Entity Registry'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close compliance verification"
              className="w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bubble-well rounded-[22px] p-5 mb-5">
            <div className="text-xs font-medium text-[#526A62] dark:text-[#9AA5A4] mb-1">
              {cert === 'fssai' ? 'FSSAI License Identifier' : 'GSTIN Identification'}
            </div>
            <div className="font-mono text-2xl font-bold text-[#0C3559] dark:text-[#F2F5F4] tracking-wide tabular-nums mb-1.5">
              {cert === 'fssai' ? COMPANY_INFO.fssaiLicense : COMPANY_INFO.gstin}
            </div>
            <div className="text-xs font-semibold text-[#247A37] dark:text-[#45B665]">
              {cert === 'fssai'
                ? 'Registered under the Food Safety and Standards Act, 2006'
                : 'Registered Corporate Commercial Taxpayer · Jharkhand'}
            </div>
          </div>

          <dl className="divide-y divide-[#E2ECE7] dark:divide-[#2B3235] text-xs mb-6">
            {cert === 'fssai' ? (
              <>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">License Category</dt>
                  <dd className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-right">
                    Dietary &amp; Nutritional Supplements
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">Legal Entity</dt>
                  <dd className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-right">
                    {COMPANY_INFO.legalName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">Registered State</dt>
                  <dd className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-right">
                    Jharkhand, India
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">Batch Documentation</dt>
                  <dd className="font-semibold text-[#247A37] dark:text-[#45B665] text-right">
                    CoA Monograph Release
                  </dd>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">Legal Entity</dt>
                  <dd className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-right">
                    {COMPANY_INFO.legalName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">State Jurisdiction</dt>
                  <dd className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-right">
                    {COMPANY_INFO.stateJurisdiction}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">Principal Office</dt>
                  <dd className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] text-right">
                    {COMPANY_INFO.addressLine2}, Ranchi 834001
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#526A62] dark:text-[#9AA5A4]">Operations Scope</dt>
                  <dd className="font-semibold text-[#247A37] dark:text-[#45B665] text-right">
                    Wholesale &amp; PCD Pharma Distribution
                  </dd>
                </div>
              </>
            )}
          </dl>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer"
          >
            Close Verification
          </button>
        </div>
      )}
    </BubbleModal>
  );
}

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnquiry: () => void;
}

export function CorporateContactModal({
  isOpen,
  onClose,
  onOpenEnquiry,
}: ContactModalProps) {
  return (
    <BubbleModal
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      ariaLabel="Corporate office and contact details"
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <GenovarisLogo variant="nav" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close corporate office details"
            className="w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="font-display text-2xl font-bold text-[#0C3559] dark:text-[#F2F5F4] tracking-tight mb-4">
          Corporate Office &amp; Registry
        </h2>

        <div className="divide-y divide-[#E2ECE7] dark:divide-[#2B3235] text-sm mb-6">
          <div className="flex items-start gap-3 py-3.5">
            <MapPin className="w-4 h-4 text-[#247A37] dark:text-[#45B665] shrink-0 mt-1" />
            <div>
              <div className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4] mb-0.5">
                Registered Office (Jharkhand)
              </div>
              <address className="not-italic text-[#0C3559] dark:text-[#F2F5F4] font-medium leading-relaxed">
                {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
                <br />
                {COMPANY_INFO.addressCityState}
              </address>
            </div>
          </div>

          <div className="flex items-center gap-3 py-3.5">
            <Phone className="w-4 h-4 text-[#0C3559] dark:text-[#F2F5F4] shrink-0" />
            <div>
              <div className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4]">Direct Phone</div>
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
              <div className="text-xs font-semibold text-[#526A62] dark:text-[#9AA5A4]">Official Email</div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-[#0C3559] dark:text-[#F2F5F4] hover:underline break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-3.5 text-xs">
            <div>
              <div className="text-[#526A62] dark:text-[#9AA5A4] mb-0.5">FSSAI License</div>
              <div className="font-mono font-semibold text-[#0C3559] dark:text-[#F2F5F4] tabular-nums">
                {COMPANY_INFO.fssaiLicense}
              </div>
            </div>
            <div>
              <div className="text-[#526A62] dark:text-[#9AA5A4] mb-0.5">GSTIN</div>
              <div className="font-mono font-semibold text-[#0C3559] dark:text-[#F2F5F4] tabular-nums">
                {COMPANY_INFO.gstin}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenEnquiry();
            }}
            className="group flex-1 min-w-[160px] py-3 px-5 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Send Enquiry</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </BubbleModal>
  );
}

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  contact: string;
  message: string;
  submitted: boolean;
  error: string | null;
  onNameChange: (val: string) => void;
  onContactChange: (val: string) => void;
  onMessageChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
}

export function CorporateEnquiryModal({
  isOpen,
  onClose,
  name,
  contact,
  message,
  submitted,
  error,
  onNameChange,
  onContactChange,
  onMessageChange,
  onSubmit,
  onReset,
}: EnquiryModalProps) {
  return (
    <BubbleModal
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-md"
      ariaLabel="Corporate enquiry form"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-semibold text-[#247A37] dark:text-[#45B665] mb-1">
              Direct Desk · Ranchi HQ
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0C3559] dark:text-[#F2F5F4] tracking-tight">
              Corporate Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[#526A62] dark:text-[#9AA5A4] leading-relaxed mb-5">
          Connect with our team for hospital supply, physician samples, or PCD distribution inquiries.
        </p>

        {submitted ? (
          <div className="space-y-4">
            <div className="p-4 rounded-[20px] bg-[#EAF5EE] dark:bg-[#192A20] border border-[#C2E0CC] dark:border-[#2C4B38] text-sm text-[#1B5E2A] dark:text-[#B9E8C6] flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#247A37] dark:text-[#45B665] shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold block mb-0.5 text-[#144720] dark:text-[#E5F7EA]">
                  Enquiry received
                </strong>
                <span>
                  Our Ranchi corporate desk has logged your request for{' '}
                  <span className="font-semibold">{contact}</span> and will respond via{' '}
                  {COMPANY_INFO.email}.
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onReset}
                className="flex-1 py-3 px-4 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer"
              >
                New Enquiry
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="modal-enquiry-name"
                className="block text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1.5"
              >
                Full Name or Hospital
              </label>
              <input
                id="modal-enquiry-name"
                type="text"
                placeholder="e.g. Dr. A. Sharma"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                className="w-full px-4 py-2.5 bubble-input rounded-[16px] text-sm text-[#0C3559] dark:text-[#F2F5F4] placeholder:text-[#7D948C] dark:placeholder:text-[#7A8685] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-enquiry-contact"
                className="block text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1.5"
              >
                Phone Number or Email *
              </label>
              <input
                id="modal-enquiry-contact"
                type="text"
                required
                placeholder="+91 8102946105 or email"
                value={contact}
                onChange={(e) => onContactChange(e.target.value)}
                aria-invalid={Boolean(error)}
                className="w-full px-4 py-2.5 bubble-input rounded-[16px] text-sm text-[#0C3559] dark:text-[#F2F5F4] placeholder:text-[#7D948C] dark:placeholder:text-[#7A8685] focus:outline-none"
              />
              {error && (
                <p role="alert" className="text-xs font-medium text-[#B42318] dark:text-[#F97066] mt-1.5">
                  {error}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-enquiry-message"
                className="block text-xs font-semibold text-[#0C3559] dark:text-[#F2F5F4] mb-1.5"
              >
                Requirement Note
              </label>
              <textarea
                id="modal-enquiry-message"
                rows={3}
                placeholder="Specify products (BONEBRO, RED-XT, CEREBRA-CB, PROTIZEN-HP) or quantities..."
                value={message}
                onChange={(e) => onMessageChange(e.target.value)}
                className="w-full px-4 py-2.5 bubble-input rounded-[16px] text-sm text-[#0C3559] dark:text-[#F2F5F4] placeholder:text-[#7D948C] dark:placeholder:text-[#7A8685] focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="group w-full py-3.5 px-6 rounded-full bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>Send Enquiry</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        )}
      </div>
    </BubbleModal>
  );
}
