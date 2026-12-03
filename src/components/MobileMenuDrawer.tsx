import React from 'react';
import { ArrowUpRight, ChevronRight, Mail, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import GenovarisLogo from './GenovarisLogo.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';
import { COMPANY_INFO } from '../data/catalog.ts';
import type { ThemePreference } from '../utils/theme.ts';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnquiry: () => void;
  onOpenContact: () => void;
  themePreference: ThemePreference;
  onThemeChange: (next: ThemePreference) => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About Genovaris', hint: 'Mission, standards & Ranchi HQ' },
  { href: '#products', label: 'Product Portfolio', hint: '4 commercial · 1 upcoming' },
  { href: '#focus', label: 'Our Focus', hint: 'Health, nutrition & better living' },
  { href: '#monographs', label: 'Clinical Monographs', hint: 'Active compounds & CSV export' },
  { href: '#quality', label: 'Quality & Compliance', hint: 'FSSAI & GST registry' },
] as const;

export function MobileMenuDrawer({
  isOpen,
  onClose,
  onOpenEnquiry,
  onOpenContact,
  themePreference,
  onThemeChange,
}: MobileMenuDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0C3559]/40 dark:bg-black/65 cursor-pointer"
            aria-hidden="true"
          />

          <motion.aside
            aria-label="Mobile navigation"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34, mass: 0.9 }}
            className="relative w-[86vw] max-w-sm h-full bg-[#EAF2EE] dark:bg-[#121516] text-[#0C3559] dark:text-[#F2F5F4] border-r border-[#D4E4DC] dark:border-[#2B3235] shadow-2xl z-10 flex flex-col justify-between overflow-y-auto"
          >
            <div className="p-4 border-b border-[#D4E4DC] dark:border-[#2B3235] bg-white dark:bg-[#1B2022] flex items-center justify-between sticky top-0 z-10">
              <a href="#top" onClick={onClose} className="focus:outline-none">
                <GenovarisLogo variant="nav" />
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] hover:bg-[#E4EFEA] dark:hover:bg-[#2E363A] text-[#0C3559] dark:text-[#F2F5F4] flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-2.5 flex-1">
              <motion.button
                type="button"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, delay: 0.04 }}
                onClick={() => {
                  onClose();
                  onOpenEnquiry();
                }}
                className="group w-full p-4 rounded-[24px] bg-[#0C3559] hover:bg-[#082640] dark:bg-[#F2F5F4] dark:hover:bg-white text-white dark:text-[#121516] text-left flex items-center justify-between transition-all duration-150 active:scale-[0.98] cursor-pointer mb-3"
              >
                <div>
                  <div className="font-display text-sm font-bold">Make an Enquiry</div>
                  <div className="text-xs text-white/80 dark:text-[#475251] mt-0.5">
                    Hospital supply, samples &amp; distribution
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>

              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: 0.08 + idx * 0.035 }}
                  onClick={onClose}
                  className="group flex items-center justify-between p-3.5 rounded-[20px] bg-white dark:bg-[#1B2022] border border-[#D4E4DC] dark:border-[#2B3235] hover:border-[#B6D0C4] dark:hover:border-[#3D474B] transition-all duration-150 active:scale-[0.99]"
                >
                  <div className="min-w-0 pr-2">
                    <div className="font-display text-sm font-semibold text-[#0C3559] dark:text-[#F2F5F4]">
                      {item.label}
                    </div>
                    <div className="text-xs text-[#526A62] dark:text-[#9AA5A4] truncate">
                      {item.hint}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#526A62] dark:text-[#9AA5A4] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                </motion.a>
              ))}

              <motion.button
                type="button"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, delay: 0.08 + NAV_LINKS.length * 0.035 }}
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="group w-full text-left flex items-center justify-between p-3.5 rounded-[20px] bg-white dark:bg-[#1B2022] border border-[#D4E4DC] dark:border-[#2B3235] hover:border-[#B6D0C4] dark:hover:border-[#3D474B] transition-all duration-150 active:scale-[0.99] cursor-pointer"
              >
                <div className="min-w-0 pr-2">
                  <div className="font-display text-sm font-semibold text-[#0C3559] dark:text-[#F2F5F4]">
                    Corporate Office
                  </div>
                  <div className="text-xs text-[#526A62] dark:text-[#9AA5A4] truncate">
                    Lalpur, Ranchi – 834001
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#526A62] dark:text-[#9AA5A4] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </motion.button>
            </div>

            <div className="p-4 border-t border-[#D4E4DC] dark:border-[#2B3235] bg-white dark:bg-[#1B2022] space-y-3">
              <div>
                <div className="text-[11px] font-semibold text-[#526A62] dark:text-[#9AA5A4] mb-1.5 px-1">
                  Appearance
                </div>
                <ThemeToggle
                  preference={themePreference}
                  onChange={onThemeChange}
                  variant="drawer"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="py-2.5 px-3 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] border border-[#D4E4DC] dark:border-[#2B3235] text-[#0C3559] dark:text-[#F2F5F4] font-semibold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#247A37] dark:text-[#45B665] shrink-0" />
                  <span className="truncate font-mono tabular-nums">{COMPANY_INFO.phoneRaw}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="py-2.5 px-3 rounded-full bg-[#F3F8F5] dark:bg-[#23292C] border border-[#D4E4DC] dark:border-[#2B3235] text-[#0C3559] dark:text-[#F2F5F4] font-semibold flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#247A37] dark:text-[#45B665] shrink-0" />
                  <span className="truncate">Email Team</span>
                </a>
              </div>

              <div className="text-[11px] text-[#526A62] dark:text-[#9AA5A4] flex items-center justify-between px-1">
                <span className="font-mono tabular-nums">FSSAI {COMPANY_INFO.fssaiLicense}</span>
                <span>Ranchi, Jharkhand</span>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
