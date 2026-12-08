import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const TONES = {
  red: 'bg-gradient-to-b from-[#d84766] to-[#b71f3d] text-[#fff7f9] shadow-[0_14px_30px_-12px_rgba(183,31,61,0.75)] border border-[#e26b83]/60',
  velvet: 'bg-gradient-to-b from-[#6d111c] to-[#4a0911] text-[#fff0f3] shadow-[0_14px_30px_-14px_rgba(34,3,10,0.8)] border border-[#86202b]',
  cream: 'bg-gradient-to-b from-[#fffaf2] to-[#f8e8d2] text-[#580c15] shadow-[0_12px_26px_-14px_rgba(58,6,12,0.5)] border border-[#e3c9a8]',
  blush: 'bg-gradient-to-b from-[#ffe3ea] to-[#ffd6e0] text-[#7d1622] shadow-[0_12px_26px_-14px_rgba(58,6,12,0.35)] border border-[#ffb8c9]',
  ghost: 'bg-white/70 text-[#580c15] border border-[#580c15]/15 backdrop-blur',
  outline: 'bg-transparent text-[#fff0f3] border border-[#ffd6e0]/45',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export function PillButton({
  children,
  tone = 'red',
  size = 'md',
  className = '',
  icon: Icon,
  iconRight: IconRight,
  disabled = false,
  type = 'button',
  ...rest
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2, scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-extrabold uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${TONES[tone]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {Icon && <Icon size={16} strokeWidth={2.4} />}
      <span>{children}</span>
      {IconRight && <IconRight size={16} strokeWidth={2.6} />}
    </motion.button>
  );
}

export function IconButton({ children, label, tone = 'cream', className = '', ...rest }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      title={label}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className={`grid h-10 w-10 place-items-center rounded-full border shadow-sm transition-colors ${
        tone === 'velvet'
          ? 'border-[#ffd6e0]/25 bg-[#2b0409]/55 text-[#ffd6e0] backdrop-blur hover:bg-[#2b0409]/80'
          : 'border-[#e3c9a8] bg-[#fffaf2]/90 text-[#7d1622] backdrop-blur hover:bg-white'
      } ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

export function Eyebrow({ children, className = '', dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.32em] ${
        dark ? 'text-[#ffd6e0]/75' : 'text-[#b4405a]'
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function Modal({ open, onClose, children, label = 'Dialog' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <div
            className="absolute inset-0 bg-[#22030a]/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="relative z-10 w-full max-w-lg"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute -right-2 -top-2 z-20 grid h-9 w-9 place-items-center rounded-full border border-[#ffd6e0]/30 bg-[#2b0409] text-[#ffd6e0] shadow-lg transition hover:bg-[#4a0911]"
            >
              <X size={16} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast({ message, tone = 'dark' }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          className={`fixed bottom-5 left-1/2 z-[120] -translate-x-1/2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold shadow-xl ${
            tone === 'dark'
              ? 'border border-[#ffd6e0]/25 bg-[#2b0409] text-[#fff0f3]'
              : 'border border-[#e3c9a8] bg-[#fffaf2] text-[#580c15]'
          }`}
          role="status"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
