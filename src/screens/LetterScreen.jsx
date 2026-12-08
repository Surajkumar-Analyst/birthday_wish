import React from 'react';
import { motion } from 'framer-motion';
import { ChevronsRight, Heart, Mail, Music, Sparkles } from 'lucide-react';
import TvArt from '../components/art/TvArt.jsx';
import Decorations from '../components/Decorations.jsx';
import { PillButton } from '../components/ui.jsx';
import sound from '../lib/audio.js';

function WaxSeal() {
  return (
    <div className="relative grid h-16 w-16 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#c9304d,#8a1020_70%)] shadow-[0_10px_18px_-8px_rgba(88,12,21,0.7)]">
      <div className="absolute inset-1 rounded-full border border-[#ffd6e0]/25" />
      <Heart size={22} className="text-[#ffd6e0]" fill="currentColor" />
      <span className="absolute -bottom-0.5 text-[5px] font-black uppercase tracking-[0.2em] text-[#ffd6e0]/60">
        sealed
      </span>
    </div>
  );
}

export default function LetterScreen({ config, onNext }) {
  return (
    <section className="bg-blush-radial grain relative min-h-[100svh] overflow-hidden px-3 py-14 sm:px-6 sm:py-16">
      <Decorations variant="light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-6 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dc4f72]/20 bg-white/65 px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.3em] text-[#b4405a] backdrop-blur">
            <Mail size={12} /> gift three · handle with care
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#8a1020] sm:text-5xl">
            A little love letter
          </h1>
          <p className="mt-1 font-script text-xl text-[#b4405a] sm:text-2xl">the mushy part. you have been warned.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="airmail-border rounded-[2rem] p-2 shadow-card sm:p-2.5"
        >
          <div className="overflow-hidden rounded-[1.55rem] bg-[#fdf6ec]">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              {/* letter */}
              <div className="ruled relative border-b border-[#e3c9a8]/60 px-5 pb-10 pt-8 sm:px-8 sm:pt-10 lg:border-b-0 lg:border-r lg:px-10">
                <div className="absolute left-6 top-0 h-5 w-24 -translate-y-1/2 -rotate-3 bg-[#ffe3ea]/70 shadow-sm" />
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.26em] text-[#b98a94]">on your birthday</p>
                    <p className="mt-0.5 font-hand text-lg text-[#8a6a5c]">my dearest {config.recipient.toLowerCase()},</p>
                  </div>
                  <div className="hidden rotate-6 rounded-sm border-2 border-dashed border-[#dc4f72]/30 bg-[#fffaf2] px-2 py-1.5 text-center sm:block">
                    <Heart size={12} className="mx-auto text-[#dc4f72]" fill="currentColor" />
                    <span className="mt-0.5 block text-[5px] font-black tracking-[0.18em] text-[#b98a94]">A LITTLE NOTE</span>
                  </div>
                </div>

                <h2 className="mt-4 font-script text-[2rem] leading-tight text-[#7d1622] sm:text-[2.5rem]">
                  {config.texts.letterTitle}
                </h2>

                <div className="mt-3 space-y-3">
                  {config.texts.letterBody.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + index * 0.1, duration: 0.5 }}
                      className="text-[13.5px] font-medium leading-8 text-[#5d4638]/85 sm:text-[15px] sm:leading-8"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-script text-2xl text-[#8a4d5b]">{config.texts.letterSignoff}</p>
                    <p className="mt-1 font-hand text-base text-[#b4405a]">p.s. you are my favourite person, always.</p>
                  </div>
                  <WaxSeal />
                </div>

                <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center opacity-20">
                  <Sparkles size={80} className="text-[#dc4f72]" />
                </div>
              </div>

              {/* vintage tv */}
              <div className="relative overflow-hidden bg-gradient-to-b from-[#fff7ec] to-[#ffe9ef] px-5 pb-20 pt-9 sm:px-8 lg:px-9">
                <span className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-[#ffd6e0]/40 blur-2xl" />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dc4f72]/20 bg-white/70 px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.22em] text-[#b4405a]">
                    <Music size={10} /> now playing · us
                  </span>
                  <span className="font-hand text-lg text-[#b98a94]">est. forever</span>
                </div>

                <div className="mx-auto mb-12 mt-11 max-w-[380px]">
                  <TvArt photo={config.photos.tv} screenAspect="aspect-[4/4.1]" />
                </div>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="h-px w-8 bg-[#dc4f72]/25" />
                  <p className="font-hand text-xl text-[#8a4d5b]">{config.texts.tvCaption}</p>
                  <span className="h-px w-8 bg-[#dc4f72]/25" />
                </div>

                <div className="pointer-events-none absolute bottom-5 left-5 text-[#dc4f72]/25">
                  <Music size={18} className="animate-float" />
                </div>
                <div className="pointer-events-none absolute right-6 top-24 text-[#dc4f72]/25">
                  <Heart size={16} className="animate-float-slow" fill="currentColor" />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-[#e3c9a8] bg-[#fff7ec] px-5 py-4 sm:flex-row sm:px-8">
              <p className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#b98a94]">
                <Heart size={10} className="text-[#dc4f72]" fill="currentColor" />
                one last tiny thing…
              </p>
              <div className="flex items-center gap-3">
                <span className="font-display text-[10px] font-bold tracking-[0.28em] text-[#c4a68c]">03 / 03</span>
                <PillButton
                  tone="red"
                  size="md"
                  iconRight={ChevronsRight}
                  onClick={() => {
                    sound.chime();
                    onNext?.();
                  }}
                >
                  read the final note
                </PillButton>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
