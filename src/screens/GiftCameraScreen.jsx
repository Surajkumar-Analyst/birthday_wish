import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ChevronsRight, Heart, Sparkles } from 'lucide-react';
import CameraArt from '../components/art/CameraArt.jsx';
import Decorations from '../components/Decorations.jsx';
import { PillButton } from '../components/ui.jsx';
import sound from '../lib/audio.js';

function LaceBow() {
  return (
    <svg
      viewBox="0 0 170 96"
      className="absolute -top-10 left-1/2 h-20 w-32 -translate-x-1/2 drop-shadow-[0_10px_18px_rgba(0,0,0,0.25)] sm:h-24 sm:w-40"
      aria-hidden="true"
    >
      <path d="M78 52 C64 68 50 80 34 90 C50 88 66 78 80 62 Z" fill="#fffaf2" />
      <path d="M92 52 C106 68 120 80 136 90 C120 88 104 78 90 62 Z" fill="#fffaf2" />
      <path
        d="M82 46 C50 28 30 38 40 58 C48 74 72 66 84 54 Z"
        fill="#fffaf2"
        stroke="#efdcc2"
        strokeWidth="1.4"
      />
      <path
        d="M88 46 C120 28 140 38 130 58 C122 74 98 66 86 54 Z"
        fill="#fffaf2"
        stroke="#efdcc2"
        strokeWidth="1.4"
      />
      <path d="M82 48 C64 40 54 46 60 56 C64 62 76 58 82 52 Z" fill="#ffe3ea" opacity="0.8" />
      <path d="M88 48 C106 40 116 46 110 56 C106 62 94 58 88 52 Z" fill="#ffe3ea" opacity="0.8" />
      <ellipse cx="85" cy="52" rx="11" ry="12" fill="#fffaf2" stroke="#efdcc2" strokeWidth="1.4" />
      <circle cx="85" cy="52" r="4" fill="#e3c9a8" />
      <path d="M72 40 C78 32 84 30 85 30 C86 30 92 32 98 40" fill="none" stroke="#efdcc2" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function LetterText({ children, align = 'left' }) {
  return (
    <div className={`relative ${align === 'right' ? 'lg:text-right' : ''}`}>
      <Heart
        size={13}
        className={`mb-2 text-[#ffb8c9] ${align === 'right' ? 'lg:ml-auto' : ''}`}
        fill="currentColor"
      />
      <p className="text-[13px] font-medium leading-[1.85] text-[#ffe3ea]/85 sm:text-sm">
        <span className="float-left mr-1.5 font-script text-[2.4rem] leading-[0.7] text-[#ffd6e0]">
          {children.charAt(0)}
        </span>
        {children.slice(1)}
      </p>
    </div>
  );
}

export default function GiftCameraScreen({ config, onNext }) {
  return (
    <section className="bg-velvet grain relative min-h-[100svh] overflow-hidden px-4 py-14 sm:px-6 sm:py-16">
      <Decorations variant="dark" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-5xl"
      >
        <div
          className="relative overflow-hidden rounded-[2.5rem] border border-[#ffd6e0]/25 shadow-card"
          style={{
            backgroundImage:
              'radial-gradient(120% 100% at 18% 0%, #71141f 0%, #540b14 42%, #34060d 100%)',
          }}
        >
          <div className="grain absolute inset-0 opacity-40" />

          {/* lace top */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-9 rounded-t-[2.5rem] bg-[#fffaf2]" />
          <div className="pointer-events-none absolute inset-x-0 top-9 z-20 h-4 bg-[radial-gradient(circle_at_16px_0,#fffaf2_0_16px,transparent_17px)] bg-[length:32px_20px] bg-repeat-x" />
          <div className="pointer-events-none absolute inset-x-8 top-3.5 z-20 h-2 bg-[radial-gradient(circle,rgba(88,12,21,0.18)_1.2px,transparent_1.6px)] bg-[length:12px_8px] opacity-70" />
          <LaceBow />

          {/* postage stamp */}
          <div className="absolute right-5 top-6 z-20 hidden rotate-6 sm:block">
            <div className="rounded-md border-2 border-dashed border-[#ffd6e0]/45 bg-[#fdf6ec] px-2.5 py-2 text-center shadow-md">
              <Heart size={14} className="mx-auto text-[#b71f3d]" fill="currentColor" />
              <span className="mt-0.5 block font-display text-[7px] font-bold tracking-[0.14em] text-[#7d1622]">WITH LOVE</span>
              <span className="block text-[6px] font-bold tracking-[0.18em] text-[#b08f7d]">2026</span>
            </div>
          </div>

          <div className="relative z-10 px-5 pb-8 pt-16 sm:px-9 sm:pb-10 sm:pt-20 lg:px-12">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd6e0]/25 bg-[#2b0409]/30 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.28em] text-[#ffd6e0]/80 backdrop-blur">
                <Camera size={12} /> {config.texts.gift1Kicker}
              </span>
              <span className="font-display text-[10px] font-bold tracking-[0.3em] text-[#ffd6e0]/50">01 / 03</span>
            </div>

            <div className="mt-7 grid items-center gap-7 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-8">
              <div className="order-2 lg:order-1">
                <LetterText>{config.texts.gift1Left}</LetterText>
              </div>

              <div className="order-1 lg:order-2">
                <div className="relative mx-auto max-w-[360px] lg:max-w-none">
                  <div className="absolute -inset-6 rounded-full bg-[#ff93ab]/10 blur-2xl" />
                  <motion.div
                    animate={{ y: [0, -6, 0], rotate: [-0.6, 0.6, -0.6] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative"
                  >
                    <CameraArt photo={config.photos.camera} />
                  </motion.div>
                  <span className="absolute -left-1 top-2 text-[#ffd6e0]/60">
                    <Sparkles size={16} />
                  </span>
                  <span className="absolute -right-1 bottom-6 text-[#ffd6e0]/50">
                    <Sparkles size={13} />
                  </span>
                </div>
              </div>

              <div className="order-3">
                <LetterText align="right">{config.texts.gift1Right}</LetterText>
                <p className="mt-4 font-script text-xl text-[#ffb8c9] lg:text-right">always yours ♥</p>
              </div>
            </div>

            <div className="mt-9 flex flex-col items-center gap-3 border-t border-[#ffd6e0]/15 pt-7">
              <div className="flex items-center gap-2 text-[#ffb8c9]/70">
                <span className="h-px w-10 bg-current" />
                <Sparkles size={13} />
                <span className="h-px w-10 bg-current" />
              </div>
              <h2 className="text-center font-display text-[2.4rem] font-black leading-none tracking-tight text-[#fff0f3] sm:text-5xl">
                {config.texts.gift1Title}
              </h2>
              <p className="font-script text-lg text-[#ffb8c9] sm:text-xl">for {config.recipient}</p>
              <PillButton
                tone="cream"
                size="md"
                iconRight={ChevronsRight}
                className="mt-1"
                onClick={() => {
                  sound.whoosh();
                  onNext?.();
                }}
              >
                next
              </PillButton>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
