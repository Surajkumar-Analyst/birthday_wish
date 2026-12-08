import React from 'react';
import Photo from '../Photo.jsx';

function Cassette({ className = '' }) {
  return (
    <svg viewBox="0 0 180 84" className={className} aria-hidden="true">
      <rect x="4" y="4" width="172" height="76" rx="12" fill="#fdf6ec" stroke="#d8bf9f" strokeWidth="2" />
      <rect x="14" y="14" width="152" height="42" rx="7" fill="#ffd6e0" opacity="0.55" />
      <rect x="14" y="14" width="152" height="42" rx="7" fill="none" stroke="#e8b7c5" strokeWidth="1.5" />
      <circle cx="58" cy="35" r="14" fill="#fdf6ec" stroke="#b98064" strokeWidth="2" />
      <circle cx="58" cy="35" r="5" fill="#b98064" />
      <circle cx="122" cy="35" r="14" fill="#fdf6ec" stroke="#b98064" strokeWidth="2" />
      <circle cx="122" cy="35" r="5" fill="#b98064" />
      <rect x="74" y="26" width="32" height="18" rx="4" fill="#7c4e3a" opacity="0.18" />
      <text x="90" y="39" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" fill="#8a4d5b">
        for you
      </text>
      <path d="M40 64 h100" stroke="#d8bf9f" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="64" r="3" fill="#d8355a" />
      <circle cx="160" cy="64" r="3" fill="#7c4e3a" opacity="0.4" />
    </svg>
  );
}

export default function TvArt({ photo, className = '', screenAspect = 'aspect-[4/3]' }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 180 80" className="absolute -top-7 left-1/2 h-16 w-32 -translate-x-1/2" aria-hidden="true">
        <line x1="90" y1="82" x2="48" y2="12" stroke="#8a6b4a" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="90" y1="82" x2="136" y2="6" stroke="#8a6b4a" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="48" cy="12" r="4.4" fill="#d8bf9f" />
        <circle cx="136" cy="6" r="4" fill="#d8bf9f" />
      </svg>

      <div className="tv-shell relative rounded-[28px] border-2 border-[#c8a878] p-3 pt-5 sm:p-4 sm:pt-6">
        <div className="flex gap-2.5 sm:gap-3">
          <div className="relative min-w-0 flex-1 rounded-[18px] border-[5px] border-[#8a6b4a] bg-[#241a15] p-1 sm:border-[6px]">
            <div className={`relative overflow-hidden rounded-lg bg-[#171214] ${screenAspect}`}>
              <Photo src={photo} label="our favourite rerun" tone="cocoa" showLabel={false} className="h-full w-full" />
              <div className="screen-scanlines pointer-events-none absolute inset-0" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/10" />
              <div className="pointer-events-none absolute left-2 top-2 rounded bg-black/40 px-1.5 py-0.5 text-[7px] font-black tracking-widest text-[#ffd6e0]">
                CH 04
              </div>
              <div className="pointer-events-none absolute bottom-2 right-2 rounded bg-black/40 px-1.5 py-0.5 text-[7px] font-bold tracking-widest text-white/70">
                PLAY ▶
              </div>
            </div>
          </div>

          <div className="flex w-11 flex-col items-center justify-between py-1 sm:w-14">
            <div className="flex flex-col gap-2">
              <div className="h-6 w-6 rounded-full border-2 border-[#9a774f] bg-gradient-to-br from-[#f7e8cd] to-[#d9bd90] sm:h-8 sm:w-8">
                <div className="mx-auto mt-[3px] h-[2px] w-3 rounded-full bg-[#8a6b4a]" />
              </div>
              <div className="h-5 w-5 rounded-full border-2 border-[#9a774f] bg-gradient-to-br from-[#f7e8cd] to-[#d9bd90] sm:h-6 sm:w-6">
                <div className="mx-auto mt-[2px] h-[2px] w-2 rounded-full bg-[#8a6b4a]" />
              </div>
            </div>
            <div className="flex w-full flex-col gap-[3px] px-1">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="h-[2px] w-full rounded-full bg-[#a5885f]/50" />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d8355a] shadow-[0_0_4px_rgba(216,53,90,0.8)]" />
              <span className="text-[6px] font-black tracking-widest text-[#8a6b4a]">ON</span>
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between px-1">
          <span className="font-display text-[8px] font-bold tracking-[0.2em] text-[#8a6b4a] sm:text-[9px]">MILK · TV</span>
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-[#8a6b4a]/40" />
            <span className="h-1 w-1 rounded-full bg-[#8a6b4a]/40" />
            <span className="h-1 w-1 rounded-full bg-[#8a6b4a]/40" />
          </div>
          <span className="text-[6px] font-bold tracking-[0.16em] text-[#b09570]">CHERRY 1986</span>
        </div>
      </div>

      <div className="mx-auto -mt-1 flex w-[86%] justify-between">
        <span className="h-4 w-3 rounded-b-md bg-[#b08d63] shadow-sm" />
        <span className="h-4 w-3 rounded-b-md bg-[#b08d63] shadow-sm" />
      </div>

      <div className="absolute -bottom-10 left-1/2 w-[62%] -translate-x-1/2 -rotate-3 sm:-bottom-12">
        <Cassette className="h-auto w-full drop-shadow-[0_10px_16px_rgba(58,6,12,0.18)]" />
      </div>
    </div>
  );
}
