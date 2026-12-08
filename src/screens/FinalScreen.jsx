import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { HuggingBears } from '../components/art/BearArt.jsx';
import Decorations from '../components/Decorations.jsx';
import { useConfetti } from '../components/Confetti.jsx';
import { PillButton } from '../components/ui.jsx';
import sound from '../lib/audio.js';

export default function FinalScreen({ config, onReplay }) {
  const { fireSides, fire } = useConfetti();
  const celebrated = useRef(false);

  useEffect(() => {
    if (celebrated.current) return;
    celebrated.current = true;
    const timer = setTimeout(() => {
      fire({ count: 60, y: 0.4, power: 0.8, spread: Math.PI * 2 });
      fireSides({ count: 45 });
      sound.chime();
    }, 500);
    return () => clearTimeout(timer);
  }, [fire, fireSides]);

  return (
    <section className="bg-blush-radial grain relative min-h-[100svh] overflow-hidden">
      <Decorations variant="light" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#ffb8c9]/40 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-4xl flex-col items-center px-4 pt-10 sm:pt-12">
        <motion.div
          initial={{ scale: 0, y: -8 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="grid h-10 w-10 place-items-center rounded-full bg-[#d8355a] text-[#fff0f3] shadow-[0_10px_22px_-10px_rgba(216,53,90,0.9)]"
        >
          <Heart size={17} fill="currentColor" />
        </motion.div>

        <div className="flex flex-1 flex-col items-center justify-center py-6 text-center sm:py-8">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#b4405a]/80"
          >
            and one more thing…
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-4 max-w-3xl"
          >
            <span className="block font-display text-[2.35rem] font-black uppercase leading-[0.95] tracking-tight text-[#8a1020] sm:text-6xl">
              {config.texts.finalTop}
            </span>
            <span className="relative mt-1 block font-script text-[2.6rem] leading-[1.05] text-[#c9304d] sm:mt-2 sm:text-6xl">
              {config.texts.finalMain}
            </span>
            <Sparkles
              size={22}
              className="absolute -right-3 -top-3 animate-twinkle text-[#dc4f72]/70 sm:-right-7 sm:-top-5"
            />
            <Heart
              size={16}
              className="absolute -left-2 bottom-2 animate-float text-[#dc4f72]/60 sm:-left-6"
              fill="currentColor"
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-[#8a5a64] sm:text-base"
          >
            {config.texts.finalSub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-7"
          >
            <PillButton
              tone="red"
              size="lg"
              icon={RotateCcw}
              onClick={() => {
                sound.pop();
                onReplay?.();
              }}
            >
              Replay surprise
            </PillButton>
          </motion.div>

          <p className="mt-4 flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.26em] text-[#b98a94]">
            <Heart size={9} fill="currentColor" /> {config.texts.finalSmall}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[420px] shrink-0 sm:max-w-[540px]"
        >
          <HuggingBears className="w-full drop-shadow-[0_24px_40px_rgba(88,12,21,0.22)]" />
          <div className="absolute left-[16%] top-[30%] -rotate-6 rounded-2xl rounded-bl-sm border border-[#e3c9a8] bg-[#fffaf2] px-2.5 py-1 font-hand text-sm text-[#8a4d5b] shadow-md sm:text-base">
            us, forever
          </div>
          <div className="absolute right-[14%] top-[22%] rotate-6 rounded-2xl rounded-br-sm border border-[#e3c9a8] bg-[#fffaf2] px-2.5 py-1 font-hand text-sm text-[#8a4d5b] shadow-md sm:text-base">
            annoy you always ♥
          </div>
        </motion.div>
      </div>
    </section>
  );
}
