import React from 'react';
import { motion } from 'framer-motion';
import { Check, Gift, Heart, Sparkles, Star } from 'lucide-react';
import { ChibiBear } from '../components/art/BearArt.jsx';
import Decorations from '../components/Decorations.jsx';
import { useConfetti } from '../components/Confetti.jsx';
import sound from '../lib/audio.js';

const CARDS = [
  {
    tone: 'cream',
    bearTone: 'cocoa',
    giftColor: '#ffb3c6',
    ribbon: '#d8355a',
    pastel: 'from-[#fff4f6] via-[#ffe9ef] to-[#ffd6e0]',
    ring: 'border-[#ffb8c9]',
    chip: 'bg-[#ffe3ea] text-[#b4405a]',
    name: 'gift one',
    note: 'camera + cake',
    mood: 'happy',
  },
  {
    tone: 'blush',
    bearTone: 'cream',
    giftColor: '#ffd1a6',
    ribbon: '#dc4f72',
    pastel: 'from-[#fff8f0] via-[#fff1e3] to-[#ffe3d1]',
    ring: 'border-[#f4c9ae]',
    chip: 'bg-[#ffe9d8] text-[#a85a3a]',
    name: 'gift two',
    note: 'polaroid garland',
    mood: 'wink',
  },
  {
    tone: 'rose',
    bearTone: 'caramel',
    giftColor: '#f7a8bd',
    ribbon: '#a41f3a',
    pastel: 'from-[#fff5f7] via-[#ffe6ec] to-[#ffd3df]',
    ring: 'border-[#ffb0c4]',
    chip: 'bg-[#ffe0e8] text-[#a41f3a]',
    name: 'gift three',
    note: 'a love letter',
    mood: 'shy',
  },
];

export default function GiftHub({ config, opened, onOpen }) {
  const { fire } = useConfetti();
  const openedCount = [1, 2, 3].filter((i) => opened[i]).length;

  return (
    <section className="bg-hub grain relative min-h-[100svh] overflow-hidden px-4 pb-10 pt-16 sm:px-6 sm:pt-20">
      <Decorations variant="light" />

      {/* soft blurred blobs */}
      <div className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-[#fffaf2]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-64 h-72 w-72 rounded-full bg-[#ffc9d6]/50 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dc4f72]/20 bg-white/70 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.32em] text-[#b4405a] backdrop-blur">
            <Sparkles size={12} /> three tiny surprises
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-[2rem] font-black uppercase leading-[1.02] tracking-tight text-[#580c15] sm:text-5xl">
            {config.texts.hubTitle}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm font-semibold text-[#9a6470] sm:text-base">
            {config.texts.hubSub}
          </p>
          <div className="mt-5 flex items-center justify-center gap-2 text-[#dc4f72]/60">
            <span className="h-px w-12 bg-current" />
            <Heart size={12} fill="currentColor" />
            <span className="h-px w-12 bg-current" />
          </div>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-5">
          {CARDS.map((card, index) => {
            const isOpen = Boolean(opened[index + 1]);
            return (
              <motion.button
                key={index}
                type="button"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 + index * 0.1 }}
                whileHover={{ y: -7 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  sound.pop();
                  sound.haptic(12);
                  fire({ count: 34, y: 0.5, power: 0.6, spread: 1.9 });
                  onOpen(index + 1);
                }}
                className={`group relative flex overflow-hidden rounded-[1.75rem] border bg-gradient-to-br ${card.pastel} ${card.ring} p-4 text-left shadow-[0_24px_50px_-30px_rgba(88,12,21,0.45)] transition-shadow hover:shadow-[0_34px_60px_-28px_rgba(88,12,21,0.55)] sm:flex-col sm:items-center sm:p-5 sm:text-center`}
              >
                {/* corner sparkle */}
                <span className="pointer-events-none absolute right-3 top-3 text-[#dc4f72]/30">
                  <Star size={18} fill="currentColor" />
                </span>

                {isOpen && (
                  <motion.span
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                    className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#3f7a52] px-2 py-1 text-[8px] font-black uppercase tracking-[0.14em] text-white shadow-sm"
                  >
                    <Check size={10} strokeWidth={3.5} /> opened
                  </motion.span>
                )}

                <div className="relative shrink-0">
                  <div className="absolute inset-x-2 bottom-3 h-3 rounded-full bg-[#580c15]/10 blur-md" />
                  <ChibiBear
                    tone={card.bearTone}
                    mood={card.mood}
                    gift
                    giftColor={card.giftColor}
                    ribbon={card.ribbon}
                    bow={card.bearTone === 'cream'}
                    className="h-[118px] w-[104px] animate-bob drop-shadow-[0_12px_18px_rgba(88,12,21,0.18)] sm:h-[190px] sm:w-[168px]"
                    style={{ animationDelay: `${index * -0.7}s` }}
                  />
                </div>

                <div className="ml-3 flex min-w-0 flex-1 flex-col justify-center sm:ml-0 sm:mt-2 sm:items-center">
                  <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.2em] ${card.chip}`}>
                    <Gift size={10} /> {card.name}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold leading-tight text-[#580c15] sm:text-xl">
                    {config.texts.giftLabels[index]}
                  </h2>
                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#b98a94]">
                    {card.note}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#b71f3d]">
                    tap to open
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-2 rounded-full border border-[#dc4f72]/15 bg-white/55 px-4 py-2 backdrop-blur">
            <span className="flex items-center gap-1">
              {[1, 2, 3].map((i) => (
                <Heart
                  key={i}
                  size={13}
                  fill={opened[i] ? '#dc4f72' : 'transparent'}
                  className={opened[i] ? 'text-[#dc4f72]' : 'text-[#dc4f72]/35'}
                  strokeWidth={2.2}
                />
              ))}
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#9a6470]">
              {openedCount} of 3 opened
            </span>
          </div>
          <p className="max-w-sm text-center text-[11px] font-semibold text-[#b98a94]">
            {openedCount === 3
              ? 'All wrapped up. You found every little piece of my heart.'
              : 'Open them in any order — every one has a tiny piece of my heart inside.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
