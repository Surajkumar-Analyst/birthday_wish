import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronsRight, Heart, Sparkles, Star } from 'lucide-react';
import Photo from '../components/Photo.jsx';
import Decorations from '../components/Decorations.jsx';
import { Modal, PillButton } from '../components/ui.jsx';
import { useConfetti } from '../components/Confetti.jsx';
import sound from '../lib/audio.js';

function Clip({ small = false }) {
  return (
    <div className={`absolute left-1/2 z-20 -translate-x-1/2 ${small ? '-top-4' : '-top-5'}`}>
      <div className={`relative rounded-[3px] bg-gradient-to-b from-[#d9ad7d] to-[#a97450] shadow-md ${small ? 'h-6 w-3.5' : 'h-8 w-4'}`}>
        <span className="absolute inset-x-[3px] top-[3px] h-1 rounded-full bg-[#f7e3c8]/70" />
        <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c4e34]/70" />
      </div>
    </div>
  );
}

function Polaroid({ photo, caption, index, onClick, className = '', rotate = 0, offset = 0, small = false }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 20, rotate: rotate * 1.8 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 0.6, delay: 0.12 + index * 0.09 }}
      whileHover={{ rotate: 0, y: -6, scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
      style={{ marginTop: offset }}
      className={`group relative block w-full rounded-[10px] bg-[#fdf6ec] p-2 pb-8 shadow-[0_20px_36px_-18px_rgba(20,2,7,0.65)] transition-shadow hover:shadow-[0_26px_44px_-16px_rgba(20,2,7,0.75)] ${className}`}
    >
      <span
        className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-[#ffd6e0]/40 ${small ? '-top-9 h-9 w-px' : '-top-12 h-12 w-px'}`}
      />
      <Clip small={small} />
      <div className="relative overflow-hidden rounded-[6px] bg-[#e8d5c2]">
        <Photo
          src={photo}
          label="our little moment"
          tone={index % 2 === 0 ? 'cream' : 'cocoa'}
          className={`w-full ${small ? 'aspect-[4/4.7]' : 'aspect-[4/4.6]'}`}
          showLabel={!small}
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-white/10" />
      </div>
      <div className="absolute inset-x-3 bottom-1.5 flex items-center justify-between gap-2">
        <span className={`truncate font-hand text-[#7c4e3a] ${small ? 'text-sm' : 'text-base sm:text-lg'}`}>
          {caption || 'a little memory'}
        </span>
        <Heart size={small ? 9 : 11} className="shrink-0 text-[#dc4f72]" fill="currentColor" />
      </div>
      <span className="absolute right-2 top-2 rounded-full bg-[#2b0409]/45 px-1.5 py-0.5 text-[7px] font-black tracking-widest text-[#fff0f3] opacity-0 backdrop-blur transition group-hover:opacity-100">
        VIEW
      </span>
    </motion.button>
  );
}

export default function GarlandScreen({ config, onNext }) {
  const [active, setActive] = useState(null);
  const { fire } = useConfetti();
  const photos = config.photos.polaroids;
  const captions = config.texts.captions;
  const rotations = [-6, 4, -3, 7];
  const offsets = [0, 26, 8, 34];

  const openPhoto = (index) => {
    setActive(index);
    sound.pop();
  };

  const step = (dir) => {
    setActive((current) => (current === null ? current : (current + dir + 4) % 4));
    sound.click();
  };

  return (
    <section className="bg-velvet grain relative flex min-h-[100svh] flex-col overflow-hidden px-4 pb-40 pt-14 sm:px-6 sm:pb-44 sm:pt-16">
      <Decorations variant="dark" />
      <div className="pointer-events-none absolute right-[8%] top-[30%] h-64 w-64 rounded-full bg-[#ff93ab]/10 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd6e0]/25 bg-[#2b0409]/30 px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.3em] text-[#ffd6e0]/75 backdrop-blur">
            <Star size={11} fill="currentColor" /> gift two · keep these forever
          </span>
          <h1 className="mx-auto mt-4 max-w-2xl font-script text-[2.6rem] leading-[1.05] text-[#fff0f3] drop-shadow-[0_6px_18px_rgba(0,0,0,0.3)] sm:text-6xl">
            {config.texts.garlandTitle}
          </h1>
          <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#ffb8c9]/70 sm:text-xs">
            {config.texts.garlandSub}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-[#ffb8c9]/60">
            <span className="h-px w-10 bg-current" />
            <Heart size={11} fill="currentColor" />
            <span className="h-px w-10 bg-current" />
          </div>
        </motion.div>

        {/* desktop garland */}
        <div className="relative mt-4 hidden flex-1 sm:block">
          <svg viewBox="0 0 1200 140" className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full" aria-hidden="true">
            <path
              d="M0 34 C 140 92 260 96 380 58 C 500 20 620 24 720 62 C 820 100 940 100 1060 60 C 1120 40 1160 34 1200 30"
              fill="none"
              stroke="#ffd6e0"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M0 34 C 140 92 260 96 380 58 C 500 20 620 24 720 62 C 820 100 940 100 1060 60 C 1120 40 1160 34 1200 30"
              fill="none"
              stroke="#2b0409"
              strokeWidth="1"
              strokeDasharray="2 8"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>

          <div className="grid grid-cols-4 items-start gap-5 px-4 pt-16 lg:gap-7">
            {[0, 1, 2, 3].map((index) => (
              <Polaroid
                key={index}
                index={index}
                photo={photos[index]}
                caption={captions[index]}
                rotate={rotations[index]}
                offset={offsets[index]}
                onClick={() => openPhoto(index)}
              />
            ))}
          </div>
        </div>

        {/* mobile garland */}
        <div className="mt-6 grid grid-cols-2 items-start gap-5 px-1 sm:hidden">
          {[0, 1, 2, 3].map((index) => (
            <Polaroid
              key={index}
              index={index}
              photo={photos[index]}
              caption={captions[index]}
              rotate={rotations[index] * 0.7}
              offset={index % 2 === 0 ? 0 : 20}
              small
              onClick={() => openPhoto(index)}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:mt-auto sm:pt-8">
          <p className="flex items-center gap-1.5 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-[#ffd6e0]/55">
            <Sparkles size={11} /> tap a polaroid to make it bigger
          </p>
          <PillButton
            tone="cream"
            size="md"
            iconRight={ChevronsRight}
            onClick={() => {
              sound.whoosh();
              onNext?.();
            }}
          >
            next surprise
          </PillButton>
        </div>
      </div>

      {/* scalloped cream wave */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
        <svg viewBox="0 0 1440 190" preserveAspectRatio="none" className="h-36 w-full sm:h-48" aria-hidden="true">
          <path
            d="M0 90 C 110 28 220 22 330 70 C 440 118 550 122 660 76 C 770 30 880 26 990 74 C 1100 122 1210 120 1320 72 C 1370 50 1410 40 1440 38 L1440 190 L0 190 Z"
            fill="#fdf6ec"
          />
          <path
            d="M0 90 C 110 28 220 22 330 70 C 440 118 550 122 660 76 C 770 30 880 26 990 74 C 1100 122 1210 120 1320 72 C 1370 50 1410 40 1440 38"
            fill="none"
            stroke="#ffd6e0"
            strokeWidth="3"
            opacity="0.5"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.26em] text-[#b98a94]">
          <span className="h-px w-8 bg-[#dc4f72]/30" />
          every moment, framed forever
          <span className="h-px w-8 bg-[#dc4f72]/30" />
        </div>
      </div>

      <Modal open={active !== null} onClose={() => setActive(null)} label="Photo viewer">
        <AnimatePresence mode="wait">
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="relative rounded-[14px] bg-[#fdf6ec] p-3 pb-14 shadow-2xl"
            >
              <div className="pointer-events-none absolute left-1/2 -top-4 z-10 -translate-x-1/2">
                <span className="tape block rounded-sm px-5 py-1.5 text-[8px] font-black uppercase tracking-[0.3em] text-[#8a4d5b]">
                  moment no. {active + 1}
                </span>
              </div>
              <Photo
                src={photos[active]}
                label="our little moment"
                tone={active % 2 === 0 ? 'cream' : 'cocoa'}
                className="aspect-[4/4.3] w-full rounded-[9px]"
              />
              <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-hand text-xl text-[#7c4e3a] sm:text-2xl">{captions[active]}</p>
                  <p className="text-[8px] font-black uppercase tracking-[0.24em] text-[#b98a94]">
                    {config.texts.garlandTitle}
                  </p>
                </div>
                <Heart size={18} className="shrink-0 text-[#dc4f72]" fill="currentColor" />
              </div>

              <div className="absolute -bottom-16 left-0 right-0 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#ffd6e0]/30 bg-[#2b0409]/80 text-[#ffd6e0] backdrop-blur transition hover:bg-[#4a0911]"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#ffd6e0]/70">
                  {active + 1} / 4
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#ffd6e0]/30 bg-[#2b0409]/80 text-[#ffd6e0] backdrop-blur transition hover:bg-[#4a0911]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Modal>
    </section>
  );
}
