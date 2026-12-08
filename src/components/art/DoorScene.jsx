import React from 'react';
import { BearHead, Paw } from './BearArt.jsx';

export default function DoorScene({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 400"
      className={`h-auto w-full ${className}`}
      role="img"
      aria-label="A nervous chibi bear peeking from behind a wooden door"
    >
      <defs>
        <linearGradient id="doorWood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a97450" />
          <stop offset="45%" stopColor="#8f5c3d" />
          <stop offset="100%" stopColor="#7a4b31" />
        </linearGradient>
        <linearGradient id="doorFrame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c4e34" />
          <stop offset="100%" stopColor="#5c3823" />
        </linearGradient>
      </defs>

      <ellipse cx="180" cy="368" rx="150" ry="18" fill="#8a4a5a" opacity="0.16" />
      <rect x="0" y="348" width="360" height="12" rx="6" fill="#b98292" opacity="0.2" />

      {/* door frame */}
      <rect x="46" y="26" width="196" height="320" rx="14" fill="url(#doorFrame)" />
      <rect x="60" y="40" width="168" height="292" rx="8" fill="url(#doorWood)" />

      {/* planks + grain */}
      <g stroke="#6d442b" strokeWidth="1.6" opacity="0.5">
        <line x1="102" y1="44" x2="102" y2="328" />
        <line x1="144" y1="44" x2="144" y2="328" />
        <line x1="186" y1="44" x2="186" y2="328" />
      </g>
      <g stroke="#c19064" strokeWidth="1.4" opacity="0.35" fill="none">
        <path d="M76 90 C96 82 110 96 130 90" />
        <path d="M74 240 C92 232 104 246 126 240" />
        <path d="M154 150 C174 142 188 156 208 150" />
      </g>

      {/* panels */}
      <rect x="78" y="64" width="58" height="96" rx="6" fill="#6f452c" opacity="0.45" />
      <rect x="78" y="64" width="58" height="96" rx="6" fill="none" stroke="#d3a374" strokeWidth="2" opacity="0.5" />
      <rect x="78" y="188" width="58" height="116" rx="6" fill="#6f452c" opacity="0.45" />
      <rect x="78" y="188" width="58" height="116" rx="6" fill="none" stroke="#d3a374" strokeWidth="2" opacity="0.5" />
      <rect x="154" y="64" width="58" height="96" rx="6" fill="#6f452c" opacity="0.45" />
      <rect x="154" y="64" width="58" height="96" rx="6" fill="none" stroke="#d3a374" strokeWidth="2" opacity="0.5" />
      <rect x="154" y="188" width="58" height="116" rx="6" fill="#6f452c" opacity="0.45" />
      <rect x="154" y="188" width="58" height="116" rx="6" fill="none" stroke="#d3a374" strokeWidth="2" opacity="0.5" />

      {/* handle + hinges */}
      <circle cx="204" cy="188" r="9" fill="#f0d08a" />
      <circle cx="204" cy="188" r="4" fill="#c9a25c" />
      <rect x="204" y="196" width="5" height="16" rx="2.5" fill="#d9b56f" />
      <rect x="48" y="86" width="17" height="9" rx="4" fill="#4a2b1b" />
      <rect x="48" y="268" width="17" height="9" rx="4" fill="#4a2b1b" />

      {/* little hanging heart on door */}
      <g transform="translate(196 120)">
        <path d="M0 -8 L4 1 L14 2 L6 8 L9 18 L0 12 L-9 18 L-6 8 L-14 2 L-4 1 Z" fill="#ffd6e0" opacity="0.9" />
      </g>

      {/* bear peeking out */}
      <g>
        <ellipse cx="282" cy="318" rx="46" ry="52" fill="#f7eddf" />
        <ellipse cx="282" cy="330" rx="24" ry="30" fill="#fff7ea" />
        <ellipse cx="262" cy="362" rx="18" ry="10" fill="#f7eddf" />
        <ellipse cx="302" cy="362" rx="18" ry="10" fill="#f7eddf" />
        <ellipse cx="322" cy="292" rx="11" ry="24" fill="#f7eddf" transform="rotate(-24 322 292)" />
        <BearHead tone="cream" mood="shy" x={276} y={210} scale={0.86} rotate={4} sweat />
        <Paw x={226} y={262} tone="cream" rotate={-72} scale={0.9} flip />
        <Paw x={306} y={300} tone="cream" rotate={-18} scale={0.8} />
      </g>

      {/* door edge highlight overlapping bear */}
      <path d="M228 42 L228 330" stroke="#5f3a24" strokeWidth="5" opacity="0.35" />

      <g opacity="0.8">
        <path d="M300 140 C294 134 286 138 289 145 C291 149 300 154 300 154 C300 154 309 149 311 145 C314 138 306 134 300 140 Z" fill="#ffb8c9" />
        <path d="M64 352 C60 348 55 351 57 355 C58 358 64 361 64 361 C64 361 70 358 71 355 C73 351 68 348 64 352 Z" fill="#ffb8c9" opacity="0.8" />
      </g>
    </svg>
  );
}
