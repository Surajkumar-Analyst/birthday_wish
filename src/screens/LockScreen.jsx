import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Delete, Heart, Lock, Sparkles } from 'lucide-react';
import HeartPortrait from '../components/art/HeartPortrait.jsx';
import Decorations from '../components/Decorations.jsx';
import sound from '../lib/audio.js';

const KEYS = [
  { main: '1', sub: '' },
  { main: '2', sub: 'ABC' },
  { main: '3', sub: 'DEF' },
  { main: '4', sub: 'GHI' },
  { main: '5', sub: 'JKL' },
  { main: '6', sub: 'MNO' },
  { main: '7', sub: 'PQRS' },
  { main: '8', sub: 'TUV' },
  { main: '9', sub: 'WXYZ' },
  { main: '*', sub: 'clear', icon: Delete },
  { main: '0', sub: '' },
  { main: '#', sub: 'go', icon: ArrowRight },
];

export default function LockScreen({ config, onUnlock, onWrong }) {
  const [digits, setDigits] = useState('');
  const [shake, setShake] = useState(false);
  const [busy, setBusy] = useState(false);

  const press = useCallback(
    (main) => {
      if (busy) return;
      if (main === '*') {
        setDigits((current) => current.slice(0, -1));
        sound.back();
        sound.haptic(6);
        return;
      }
      if (main === '#') {
        sound.click();
        return;
      }
      setDigits((current) => {
        if (current.length >= 4) return current;
        sound.click();
        sound.haptic(7);
        return current + main;
      });
    },
    [busy],
  );

  const submit = useCallback(() => {
    if (busy) return;
    if (digits.length < 4) {
      sound.back();
      return;
    }
    if (digits === config.passcode) {
      sound.chime();
      sound.haptic([10, 40, 20]);
      setBusy(true);
      setTimeout(() => onUnlock?.(), 260);
    } else {
      sound.wrong();
      sound.haptic([14, 50, 14]);
      setShake(true);
      setBusy(true);
      setTimeout(() => {
        setShake(false);
        setBusy(false);
        setDigits('');
        onWrong?.();
      }, 480);
    }
  }, [busy, digits, config.passcode, onUnlock, onWrong]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key >= '0' && event.key <= '9') {
        event.preventDefault();
        press(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        press('*');
      } else if (event.key === 'Enter') {
        event.preventDefault();
        submit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [press, submit]);

  const complete = digits.length === 4;

  return (
    <section className="bg-velvet grain relative min-h-[100svh] overflow-hidden">
      <Decorations variant="dark" />

      <div className="lock-stage relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col items-center justify-center gap-3 px-4 pb-6 pt-14 sm:gap-5 sm:px-6 sm:py-10 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lock-heart w-full max-w-[230px] sm:max-w-[400px] lg:max-w-[520px]"
        >
          <HeartPortrait />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[400px]"
        >
          <div className="lock-card paper relative rounded-[2rem] border border-white/70 p-3.5 shadow-card sm:p-7">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-[-2deg]">
              <span className="tape inline-block rounded-sm px-4 py-1 text-[9px] font-extrabold uppercase tracking-[0.3em] text-[#8a4d5b]">
                top secret
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-[#e3c9a8] bg-[#fff7ea] text-[#b71f3d] shadow-inner">
                  <Lock size={18} strokeWidth={2.3} />
                </span>
                <div>
                  <HeroTitle title={config.texts.lockTitle} />
                  <p className="mt-0.5 text-xs leading-snug text-[#8a6a5c]">{config.texts.lockSub}</p>
                </div>
              </div>
              <Sparkles size={18} className="hidden text-[#e0a6b3] sm:block" />
            </div>

            <div className="mt-5 flex items-center justify-between">
              <motion.div
                animate={shake ? { x: [0, -9, 8, -7, 6, -3, 0] } : { x: 0 }}
                transition={{ duration: 0.45 }}
                className="flex gap-2.5 sm:gap-3"
              >
                {[0, 1, 2, 3].map((i) => {
                  const filled = i < digits.length;
                  return (
                    <div
                      key={i}
                      className={`relative grid h-11 w-11 place-items-center rounded-xl border-2 transition-colors sm:h-14 sm:w-14 ${
                        filled
                          ? 'border-[#dc4f72] bg-[#fff0f3] shadow-[0_6px_14px_-8px_rgba(220,79,114,0.8)]'
                          : 'border-[#e3c9a8] bg-[#fffaf2]'
                      }`}
                    >
                      <AnimatePresence mode="popLayout">
                        {filled ? (
                          <motion.span
                            key="heart"
                            initial={{ scale: 0, rotate: -20 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0 }}
                            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                            className="text-[#dc4f72]"
                          >
                            <Heart size={20} fill="currentColor" strokeWidth={0} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="dot"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="h-1.5 w-1.5 rounded-full bg-[#d8c1ab]"
                          />
                        )}
                      </AnimatePresence>
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[#fdf6ec] px-1 text-[8px] font-black tracking-widest text-[#c4a68c]">
                        {i + 1}
                      </span>
                    </div>
                  );
                })}
              </motion.div>

              <button
                type="button"
                onClick={() => {
                  setDigits('');
                  sound.back();
                }}
                className="flex flex-col items-center gap-1 rounded-lg px-2 py-1 text-[9px] font-extrabold uppercase tracking-widest text-[#b08f7d] transition hover:text-[#b71f3d]"
              >
                <Delete size={15} />
                clear
              </button>
            </div>

            <div className="lock-keypad mt-4 grid grid-cols-3 gap-2 sm:gap-2.5">
              {KEYS.map((key) => {
                const Icon = key.icon;
                return (
                  <motion.button
                    key={key.main}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.93 }}
                    onClick={() => press(key.main)}
                    aria-label={key.main === '*' ? 'Delete digit' : key.main === '#' ? 'Unlock' : `Digit ${key.main}`}
                    className="group flex aspect-[1.6] flex-col sm:aspect-square items-center justify-center rounded-full border border-[#e8d5bd] bg-gradient-to-b from-white to-[#fff7ec] text-[#580c15] shadow-[0_7px_16px_-10px_rgba(88,12,21,0.55)] transition-colors hover:border-[#ffb8c9] hover:from-[#fff0f3] hover:to-[#ffe3ea] active:from-[#ffe3ea]"
                  >
                    {Icon ? (
                      <Icon size={18} strokeWidth={2.4} className="text-[#b71f3d]" />
                    ) : (
                      <span className="font-display text-xl font-semibold leading-none sm:text-2xl">{key.main}</span>
                    )}
                    <span className="mt-0.5 h-2 text-[7px] font-extrabold uppercase tracking-[0.18em] text-[#b89c84] group-hover:text-[#c9687f]">
                      {key.sub}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-3 min-h-[52px]">
              <AnimatePresence mode="wait">
                {complete ? (
                  <motion.div
                    key="unlock"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    <motion.button
                      type="button"
                      onClick={submit}
                      animate={{ scale: [1, 1.025, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-[#e26b83]/60 bg-gradient-to-b from-[#d84766] to-[#a41f3a] py-3.5 text-sm font-extrabold uppercase tracking-[0.24em] text-[#fff7f9] shadow-[0_16px_30px_-14px_rgba(183,31,61,0.9)] transition-colors hover:from-[#e25877] hover:to-[#b32642]"
                    >
                      Unlock <ArrowRight size={17} strokeWidth={2.8} />
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.p
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-1.5 pt-2 text-center text-[11px] font-semibold text-[#a48674]"
                  >
                    <Heart size={11} className="text-[#e08ba0]" fill="currentColor" />
                    {config.texts.lockHint}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-1 hidden items-center justify-center gap-1.5 text-[9px] sm:flex font-bold uppercase tracking-[0.24em] text-[#c4a68c]">
              <span className="h-px w-8 bg-[#e3c9a8]" />
              just for you
              <span className="h-px w-8 bg-[#e3c9a8]" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 pb-5 text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ffd6e0]/45">
        made with love &amp; a little bit of mischief
      </div>
    </section>
  );
}

function HeroTitle({ title }) {
  return (
    <h1 className="font-display text-[1.35rem] font-bold leading-tight text-[#580c15] sm:text-2xl">
      {title}
    </h1>
  );
}
