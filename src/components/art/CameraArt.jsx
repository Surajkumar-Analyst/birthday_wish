import React from 'react';
import { Heart } from 'lucide-react';
import Photo from '../Photo.jsx';

export default function CameraArt({ photo, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div className="camera-body relative rounded-[26px] border border-white/80 p-3 sm:p-4">
        {/* top controls */}
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative h-6 w-14 overflow-hidden rounded-md border border-[#d9d6cf] bg-[#f7f5f0] sm:h-7 sm:w-16">
              <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(160,156,148,0.18)_0_2px,transparent_2px_5px)]" />
              <span className="absolute inset-0 grid place-items-center text-[6px] font-black tracking-[0.18em] text-[#9a968d]">
                FLASH
              </span>
            </div>
            <span className="h-2 w-2 rounded-full bg-[#e2425f] shadow-[0_0_6px_rgba(226,66,95,0.7)]" />
            <span className="text-[7px] font-extrabold tracking-[0.18em] text-[#8a877f] sm:text-[8px]">HD</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full border border-white bg-gradient-to-br from-[#f7f5f1] to-[#c9c6c0] shadow-inner sm:h-8 sm:w-8">
              <div className="mx-auto mt-1 h-1 w-3 rounded-full bg-[#a7a39b]" />
            </div>
            <div className="h-4 w-8 rounded-full border border-[#b73a3a] bg-gradient-to-b from-[#e25a52] to-[#c4403a] shadow-sm sm:h-5 sm:w-9" />
          </div>
        </div>

        {/* lens + screen */}
        <div className="flex gap-2.5 sm:gap-3">
          <div className="relative flex w-[39%] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#d8d6d1] to-[#b0aea8] p-2 shadow-inner sm:p-2.5">
            <div className="relative aspect-square w-full rounded-full border-[4px] border-[#efede8] bg-[#8e8c86] shadow-inner sm:border-[5px]">
              <div className="lens-glass absolute inset-[8%] rounded-full" />
              <div className="absolute inset-[8%] rounded-full ring-1 ring-black/25" />
              <div className="absolute left-[24%] top-[22%] h-[16%] w-[24%] rounded-full bg-white/60 blur-[1px]" />
            </div>
            <div className="mt-2 h-1.5 w-10 rounded-full bg-black/10" />
            <span className="absolute right-2 top-2 text-[6px] font-bold tracking-[0.14em] text-[#5f5d58]/70 sm:text-[7px]">
              28mm
            </span>
          </div>

          <div className="flex-1 rounded-2xl bg-[#2c2224] p-1.5 shadow-inner sm:p-2">
            <div className="relative h-full min-h-[118px] overflow-hidden rounded-xl border border-black/50 bg-[#171214] sm:min-h-[150px]">
              <Photo
                src={photo}
                label="our favourite frame"
                tone="cream"
                showLabel={false}
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/45 to-transparent px-2 py-1 text-[6px] font-bold text-white/85 sm:text-[7px]">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff5a6e]" /> REC
                </span>
                <span className="text-[#ffd6e0]">♥</span>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 to-transparent px-2 py-1 text-[6px] font-semibold text-white/80 sm:text-[7px]">
                <span className="flex items-center gap-1">
                  <span className="inline-block h-1.5 w-3 rounded-[1px] border border-white/70 p-[1px]">
                    <span className="block h-full w-full bg-[#ffd6e0]" />
                  </span>
                  100%
                </span>
                <span>BDAY · 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* bottom strip */}
        <div className="mt-2 flex items-center justify-between px-1">
          <span className="font-display text-[8px] font-bold tracking-[0.22em] text-[#7d7a72] sm:text-[9px]">
            MILK &amp; MOCHA
          </span>
          <div className="flex items-center gap-1 text-[#d8355a]">
            <Heart size={8} fill="currentColor" />
            <Heart size={6} fill="currentColor" opacity={0.6} />
            <Heart size={8} fill="currentColor" />
          </div>
          <span className="text-[6px] font-bold tracking-[0.16em] text-[#8e8b84] sm:text-[7px]">
            DIGITAL 2000
          </span>
        </div>

        <div className="pointer-events-none absolute -right-2 -top-3 rotate-12 rounded-full bg-[#d8355a] px-2 py-1 text-[7px] font-black tracking-wider text-white shadow-md">
          4 U ♥
        </div>

        <div className="pointer-events-none absolute -bottom-2 left-6 flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-[#4a4743]/40 shadow-inner" />
          ))}
        </div>
      </div>
    </div>
  );
}
