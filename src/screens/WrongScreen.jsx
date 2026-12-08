import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import DoorScene from '../components/art/DoorScene.jsx';
import Decorations from '../components/Decorations.jsx';
import { PillButton } from '../components/ui.jsx';
import sound from '../lib/audio.js';

export default function WrongScreen({ config, onRetry }) {
  const titleWords = (config.texts.wrongTitle || 'Wrong passcode').trim().split(/\s+/);
  const lastWord = titleWords.length > 1 ? titleWords.pop() : '';
  const lead = titleWords.join(' ');

  return (
    <section className="bg-blush-radial grain relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-10">
      <Decorations variant="light" />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dc4f72]/25 bg-white/60 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.32em] text-[#b4405a] backdrop-blur">
            <Heart size={11} fill="currentColor" /> oops, butterfingers
          </span>

          <h1 className="mt-4 font-display text-[2.6rem] font-black uppercase leading-[0.95] tracking-tight text-[#8a1020] sm:text-6xl">
            {lead} {lastWord && <span className="text-[#dc4f72]">{lastWord}</span>}
          </h1>

          <p className="mt-3 max-w-sm text-sm font-semibold leading-relaxed text-[#8a5a64] sm:text-base">
            {config.texts.wrongSub}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.1 }}
          className="relative mt-2 w-full max-w-[290px] sm:max-w-[330px]"
        >
          <motion.div
            animate={{ rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <DoorScene />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 300, damping: 18 }}
            className="absolute right-0 top-8 rounded-2xl rounded-bl-sm border border-[#e3c9a8] bg-[#fffaf2] px-3 py-1.5 font-hand text-lg text-[#8a4d5b] shadow-md sm:right-2"
          >
            eep!
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2 flex flex-col items-center gap-3"
        >
          <PillButton
            tone="red"
            size="lg"
            icon={RotateCcw}
            onClick={() => {
              sound.click();
              onRetry?.();
            }}
          >
            Try again
          </PillButton>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b98a94]">
            the bears are peeking… they believe in you
          </p>
        </motion.div>
      </div>
    </section>
  );
}
