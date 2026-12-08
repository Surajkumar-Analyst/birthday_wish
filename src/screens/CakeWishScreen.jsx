import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronsRight, Heart, Mic, MicOff, Sparkles, Wind } from 'lucide-react';
import CakeScene from '../components/art/CakeScene.jsx';
import Decorations from '../components/Decorations.jsx';
import { useConfetti } from '../components/Confetti.jsx';
import { PillButton } from '../components/ui.jsx';
import sound from '../lib/audio.js';

function WishNote({ children, align = 'left', rotate = '-2deg' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      style={{ rotate }}
      className={`relative rounded-2xl border border-[#ffd6e0]/20 bg-[#2b0409]/25 px-4 py-5 backdrop-blur-sm sm:px-5 sm:py-6 ${
        align === 'right' ? 'text-right' : 'text-left'
      }`}
    >
      <span className={`block font-display text-3xl leading-none text-[#ff93ab]/70 ${align === 'right' ? 'ml-auto' : ''}`}>“</span>
      <p className="font-script text-[1.35rem] leading-snug text-[#ffe3ea] sm:text-[1.55rem]">{children}</p>
      <div className={`mt-3 flex items-center gap-1.5 text-[#ffb8c9]/60 ${align === 'right' ? 'justify-end' : ''}`}>
        <span className="h-px w-8 bg-current" />
        <Heart size={9} fill="currentColor" />
      </div>
    </motion.div>
  );
}

export default function CakeWishScreen({ config, onNext }) {
  const { fire, fireSides } = useConfetti();
  const [blown, setBlown] = useState(false);
  const [sliced, setSliced] = useState(false);
  const [micState, setMicState] = useState('idle');
  const [level, setLevel] = useState(0);
  const [micError, setMicError] = useState('');
  const blownRef = useRef(false);
  const mic = useRef({ stream: null, ctx: null, analyser: null, raf: 0 });
  const blowFrames = useRef(0);
  const sliceTimer = useRef(null);
  const birthdayTimer = useRef(null);
  const micSupported =
    typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);

  const stopMic = useCallback(() => {
    const current = mic.current;
    if (current.raf) cancelAnimationFrame(current.raf);
    current.raf = 0;
    if (current.stream) {
      current.stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          /* ignore */
        }
      });
    }
    if (current.ctx) {
      try {
        current.ctx.close();
      } catch {
        /* ignore */
      }
    }
    mic.current = { stream: null, ctx: null, analyser: null, raf: 0 };
    setLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      stopMic();
      if (sliceTimer.current) clearTimeout(sliceTimer.current);
      if (birthdayTimer.current) clearTimeout(birthdayTimer.current);
    };
  }, [stopMic]);

  const blowOut = useCallback(
    (source = 'tap') => {
      if (blownRef.current) return;
      blownRef.current = true;
      setBlown(true);
      setMicState('idle');
      stopMic();
      sound.blow();
      sound.party();
      sound.haptic([18, 60, 24]);
      setTimeout(() => {
        fire({ count: 170, y: 0.42, power: 1.1 });
        fireSides({ count: 70 });
      }, 120);
      if (birthdayTimer.current) clearTimeout(birthdayTimer.current);
      birthdayTimer.current = setTimeout(() => sound.birthdaySong(), 900);
      if (source === 'mic') setMicError('');
    },
    [fire, fireSides, stopMic],
  );

  const startMic = useCallback(async () => {
    if (blownRef.current) return;
    if (!micSupported) {
      setMicState('unsupported');
      setMicError('This browser cannot listen in. Tap the cake instead!');
      return;
    }
    setMicError('');
    setMicState('requesting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) throw new Error('Audio is not supported here.');
      const ctx = new AudioCtor();
      await ctx.resume();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.6;
      source.connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      mic.current = { stream, ctx, analyser, raf: 0 };
      blowFrames.current = 0;
      setMicState('listening');
      sound.pop();

      const tick = () => {
        if (blownRef.current || !mic.current.analyser) return;
        mic.current.analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          const value = (data[i] - 128) / 128;
          sum += value * value;
        }
        const rms = Math.sqrt(sum / data.length);
        setLevel(rms);
        if (rms > 0.085) blowFrames.current += 1;
        else blowFrames.current = Math.max(0, blowFrames.current - 1);
        if (blowFrames.current > 4) {
          blowOut('mic');
          return;
        }
        mic.current.raf = requestAnimationFrame(tick);
      };
      tick();
    } catch (error) {
      stopMic();
      setMicState('denied');
      setMicError('No mic permission — no worries, just tap the cake!');
      sound.back();
    }
  }, [blowOut, micSupported, stopMic]);

  const handleCake = () => {
    if (!blownRef.current) {
      blowOut('tap');
      return;
    }
    sound.sparkle();
    sound.pop();
    fire({ count: 90, y: 0.5, power: 0.9 });
    setSliced(true);
    if (sliceTimer.current) clearTimeout(sliceTimer.current);
    sliceTimer.current = setTimeout(() => setSliced(false), 2600);
  };

  const listening = micState === 'listening';
  const requesting = micState === 'requesting';

  return (
    <section className="bg-velvet grain relative min-h-[100svh] overflow-hidden px-4 py-14 sm:px-6 sm:py-16">
      <Decorations variant="dark" />
      <div className="pointer-events-none absolute left-1/2 top-[38%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#ff8a5c]/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd6e0]/25 bg-[#2b0409]/30 px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.3em] text-[#ffd6e0]/75 backdrop-blur">
            <Sparkles size={12} /> gift one · part two
          </span>

          <h1 className="mt-4 font-display text-[2.5rem] font-black uppercase leading-none tracking-tight text-[#fff0f3] sm:text-6xl">
            {config.texts.cakeTitle}
          </h1>

          <div className="mt-3 flex min-h-[30px] flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {!blown ? (
                <motion.p
                  key="unlit"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="font-script text-2xl text-[#ffb8c9] sm:text-3xl"
                >
                  {config.texts.cakeSub}
                </motion.p>
              ) : (
                <motion.div
                  key="lit"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <span className="flex items-center gap-2 font-script text-2xl text-[#ffd6e0] sm:text-3xl">
                    <Sparkles size={18} /> {config.texts.wishMade}
                    <Sparkles size={18} />
                  </span>
                  <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#ffb8c9]/75">
                    {config.texts.cakeBlownSub}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="mt-7 grid grid-cols-2 items-center gap-4 sm:mt-9 sm:gap-6 lg:grid-cols-[1fr_1.35fr_1fr]">
          <div className="order-2 lg:order-1">
            <WishNote align="left" rotate="-2deg">
              {config.texts.wishLeft}
            </WishNote>
          </div>

          <div className="order-1 col-span-2 lg:order-2 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[340px] sm:max-w-[440px]"
            >
              <button
                type="button"
                onClick={handleCake}
                aria-label={blown ? 'Click the cake for a slice' : 'Blow out the candle'}
                className="relative block w-full cursor-pointer rounded-[2rem] outline-none transition-transform hover:scale-[1.01] focus-visible:ring-4 focus-visible:ring-[#ffd6e0]/40"
              >
                <CakeScene blown={blown} />
                {blown && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.15, 0.45, 0.15] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="pointer-events-none absolute inset-x-10 bottom-8 top-20 rounded-full border-2 border-dashed border-[#ffd6e0]/50"
                  />
                )}
              </button>

              <AnimatePresence>
                {sliced && (
                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    className="pointer-events-none absolute left-1/2 top-[46%] z-10 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex items-center gap-2 rounded-full border border-[#ffd6e0]/30 bg-[#2b0409]/85 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#ffe3ea] shadow-xl backdrop-blur">
                      <span className="text-lg">🍰</span>
                      {config.texts.sliceText}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <div className="order-3 col-span-2 lg:col-span-1">
            <div className="mx-auto max-w-md lg:max-w-none">
              <WishNote align="right" rotate="2deg">
                {config.texts.wishRight}
              </WishNote>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <AnimatePresence mode="wait">
            {!blown ? (
              <motion.div
                key="controls"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex w-full max-w-md flex-col items-center gap-3"
              >
                <div className="flex flex-col items-center gap-2.5 sm:flex-row">
                  <PillButton tone="red" size="lg" icon={Wind} onClick={() => blowOut('tap')}>
                    Tap to blow candle
                  </PillButton>
                  <PillButton
                    tone="outline"
                    size="lg"
                    icon={listening ? MicOff : Mic}
                    onClick={listening ? stopMic : startMic}
                    disabled={requesting}
                    className="relative overflow-hidden"
                  >
                    {requesting
                      ? 'asking for mic…'
                      : listening
                        ? 'listening… blow!'
                        : micState === 'denied' || micState === 'unsupported'
                          ? 'mic unavailable'
                          : 'use my mic'}
                  </PillButton>
                </div>

                {listening && (
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex h-8 items-end gap-1">
                      {Array.from({ length: 14 }).map((_, i) => {
                        const base = 4 + (i % 4) * 3;
                        const boost = Math.min(26, level * 260 * ((i % 5) + 1) * 0.32);
                        return (
                          <motion.span
                            key={i}
                            animate={{ height: base + boost }}
                            transition={{ duration: 0.12 }}
                            className="w-1.5 rounded-full bg-gradient-to-t from-[#ff93ab] to-[#ffe3ea]"
                            style={{ height: base }}
                          />
                        );
                      })}
                    </div>
                    <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#ffb8c9]/70">
                      blow gently into your mic
                    </span>
                  </div>
                )}

                {micError && (
                  <p className="text-center text-[11px] font-semibold text-[#ffb8c9]/80">{micError}</p>
                )}

                <p className="flex items-center gap-1.5 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffd6e0]/50">
                  <Heart size={10} fill="currentColor" /> {config.texts.micPrompt} · or tap the cake
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="after"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-3"
              >
                <PillButton
                  tone="cream"
                  size="lg"
                  iconRight={ChevronsRight}
                  onClick={() => {
                    sound.whoosh();
                    onNext?.();
                  }}
                >
                  next surprise
                </PillButton>
                <button
                  type="button"
                  onClick={handleCake}
                  className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#ffb8c9]/70 transition hover:text-[#ffd6e0]"
                >
                  one more slice for you 🍰
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
