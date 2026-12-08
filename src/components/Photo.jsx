import React from 'react';
import { BearHead } from './art/BearArt.jsx';

const FALLBACKS = {
  cream: { bg: 'from-[#ffd6e0] via-[#fdf6ec] to-[#ffb8c9]', label: '#8a4d5b' },
  cocoa: { bg: 'from-[#f7c9d3] via-[#fbe3d3] to-[#e8b7c5]', label: '#7c4e3a' },
  mint: { bg: 'from-[#d9ece4] via-[#fdf6ec] to-[#ffd6e0]', label: '#4f7365' },
};

export default function Photo({
  src,
  alt = 'A cherished photo',
  className = '',
  imgClassName = '',
  label = 'our little moment',
  tone = 'cream',
  showLabel = true,
}) {
  const fallback = FALLBACKS[tone] || FALLBACKS.cream;

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${fallback.bg} ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${imgClassName}`}
          loading="lazy"
          draggable={false}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex w-full flex-col items-center justify-center px-2">
            <svg viewBox="-62 -66 124 124" className="h-[55%] w-[55%] max-h-32 max-w-32 drop-shadow-sm" aria-hidden="true">
              <BearHead tone={tone === 'mint' ? 'cream' : tone === 'cocoa' ? 'cocoa' : 'cream'} mood="happy" scale={0.92} bow />
            </svg>
            {showLabel && (
              <span
                className="font-hand text-[clamp(9px,2.5vw,18px)] leading-tight"
                style={{ color: fallback.label }}
              >
                {label}
              </span>
            )}
            <span className="mt-1 text-[clamp(6px,1.4vw,10px)] tracking-[0.25em] uppercase" style={{ color: fallback.label, opacity: 0.65 }}>
              add a photo in customize
            </span>
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/35" />
      {src && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10" />}
    </div>
  );
}
