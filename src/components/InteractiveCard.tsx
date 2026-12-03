import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface BubbleCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  variant?: 'default' | 'pipeline';
}

export function BubbleCard({
  children,
  className = '',
  onClick,
  ariaLabel,
  variant = 'default',
}: BubbleCardProps) {
  const surfaceClass =
    variant === 'pipeline'
      ? 'bubble-pipeline'
      : onClick
        ? 'bubble-surface-interactive'
        : 'bubble-surface';

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3559] dark:focus-visible:ring-[#45B665] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAF2EE] dark:focus-visible:ring-offset-[#121516] ${surfaceClass} ${className}`}
      >
        {children}
      </button>
    );
  }

  return <div className={`${surfaceClass} ${className}`}>{children}</div>;
}

interface BubbleModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  ariaLabel?: string;
}

export function BubbleModal({
  isOpen,
  onClose,
  children,
  maxWidthClass = 'max-w-xl',
  ariaLabel = 'Details dialog',
}: BubbleModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0C3559]/40 dark:bg-black/65 cursor-pointer"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }}
            className={`relative w-full ${maxWidthClass} max-h-[90vh] bubble-modal text-[#0C3559] dark:text-[#F2F5F4] rounded-[32px] overflow-hidden flex flex-col z-10`}
          >
            <div className="overflow-y-auto p-6 sm:p-8 flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface RevealSectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function RevealSection({ id, className = '', children }: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
