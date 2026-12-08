import React from 'react';
import { BearHead, Paw } from './BearArt.jsx';

const HEART =
  'M280 590 C280 590 70 440 70 285 C70 190 135 135 205 135 C242 135 268 155 280 190 C292 155 318 135 355 135 C425 135 490 190 490 285 C490 440 280 590 280 590 Z';

function LetterCard({ x, y, rotate, tint = '#fdf6ec', seal = '#d8355a', width = 140, height = 176 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x="0" y="0" width={width} height={height} rx="10" fill={tint} opacity="0.92" />
      <rect x="0" y="0" width={width} height={height} rx="10" fill="none" stroke="#e3c9a8" strokeWidth="1.4" />
      <g opacity="0.4">
        {[30, 48, 66, 84, 102, 120].map((ly, i) => (
          <line
            key={ly}
            x1="18"
            y1={ly}
            x2={width - (i % 2 === 0 ? 18 : 38)}
            y2={ly}
            stroke="#b79b7c"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}
      </g>
      <path
        d={`M${width / 2} ${height - 30} C${width / 2 - 11} ${height - 40} ${width / 2 - 21} ${height - 33} ${width / 2 - 15} ${height - 23} C${width / 2 - 11} ${height - 16} ${width / 2} ${height - 9} ${width / 2} ${height - 9} C${width / 2} ${height - 9} ${width / 2 + 11} ${height - 16} ${width / 2 + 15} ${height - 23} C${width / 2 + 21} ${height - 33} ${width / 2 + 11} ${height - 40} ${width / 2} ${height - 30} Z`}
        fill={seal}
        opacity="0.85"
      />
    </g>
  );
}

export default function HeartPortrait({ className = '' }) {
  return (
    <div className={`relative mx-auto w-full max-w-[470px] ${className}`}>
      <svg viewBox="0 0 560 640" className="h-auto w-full drop-shadow-[0_35px_60px_rgba(20,2,7,0.5)]" role="img" aria-label="Two chibi bears peeking out of a lace heart frame">
        <defs>
          <linearGradient id="heartInner" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7d1622" />
            <stop offset="48%" stopColor="#580c15" />
            <stop offset="100%" stopColor="#34060d" />
          </linearGradient>
          <linearGradient id="heartCream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf2" />
            <stop offset="100%" stopColor="#f8e8d2" />
          </linearGradient>
          <radialGradient id="innerGlow" cx="50%" cy="38%" r="70%">
            <stop offset="0%" stopColor="#ffb8c9" stopOpacity="0.22" />
            <stop offset="75%" stopColor="#ffb8c9" stopOpacity="0" />
          </radialGradient>
          <clipPath id="innerHeartClip">
            <path d={HEART} transform="translate(280 350) scale(0.855) translate(-280 -350)" />
          </clipPath>
          <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        {/* love letter collage behind the heart */}
        <g className="animate-float-slow" style={{ animationDelay: '-2s' }}>
          <LetterCard x={12} y={58} rotate={-14} width={138} height={172} />
        </g>
        <g className="animate-float-slow" style={{ animationDelay: '-4.5s' }}>
          <LetterCard x={402} y={44} rotate={13} width={146} height={182} seal="#b71f3d" />
        </g>
        <g className="animate-float-slow" style={{ animationDelay: '-6s' }}>
          <LetterCard x={16} y={420} rotate={9} width={128} height={158} seal="#e26b83" />
        </g>
        <g className="animate-float-slow" style={{ animationDelay: '-1s' }}>
          <LetterCard x={420} y={418} rotate={-10} width={122} height={150} seal="#c9304d" />
        </g>

        {/* little floating sparkles behind */}
        <g opacity="0.75">
          <path d="M70 320 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4 z" fill="#ffd6e0" />
          <path d="M492 300 l3.4 9 9 3.4 -9 3.4 -3.4 9 -3.4 -9 -9 -3.4 9 -3.4 z" fill="#ffb8c9" />
          <circle cx="62" cy="238" r="3" fill="#ffd6e0" opacity="0.8" />
          <circle cx="506" cy="386" r="2.4" fill="#ffd6e0" opacity="0.7" />
        </g>

        <path d={HEART} fill="url(#heartCream)" />
        <path d={HEART} fill="none" stroke="#ffffff" strokeWidth="17" strokeLinejoin="round" />
        <path
          d={HEART}
          fill="none"
          stroke="#ffe3ea"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="0.1 15"
        />
        <path d={HEART} fill="none" stroke="#e3c9a8" strokeWidth="1.8" opacity="0.9" />

        <g clipPath="url(#innerHeartClip)">
          <path d={HEART} transform="translate(280 350) scale(0.855) translate(-280 -350)" fill="url(#heartInner)" />
          <rect x="40" y="120" width="480" height="500" fill="url(#innerGlow)" />

          {/* inside sparkle field */}
          <g opacity="0.8">
            <path d="M150 250 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" fill="#ffd6e0" className="animate-twinkle" />
            <path d="M408 238 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5 z" fill="#ffb8c9" className="animate-twinkle" style={{ animationDelay: '-1.4s' }} />
            <path d="M330 300 l2.6 7 7 2.6 -7 2.6 -2.6 7 -2.6 -7 -7 -2.6 7 -2.6 z" fill="#fff0f3" opacity="0.75" className="animate-twinkle" style={{ animationDelay: '-2.2s' }} />
            <path d="M192 330 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4 z" fill="#fff0f3" opacity="0.7" className="animate-twinkle" style={{ animationDelay: '-0.8s' }} />
            <circle cx="240" cy="286" r="2.4" fill="#ffd6e0" opacity="0.8" />
            <circle cx="366" cy="330" r="2" fill="#ffd6e0" opacity="0.8" />
          </g>

          {/* bears peeking together */}
          <g>
            <BearHead tone="cocoa" mood="happy" x={206} y={384} scale={0.98} rotate={-6} />
            <BearHead tone="cream" mood="shy" x={354} y={380} scale={0.95} rotate={6} bow />
            <Paw x={164} y={462} tone="cocoa" rotate={-18} scale={0.9} />
            <Paw x={246} y={470} tone="cocoa" rotate={-4} scale={0.9} flip />
            <Paw x={318} y={470} tone="cream" rotate={4} scale={0.88} />
            <Paw x={398} y={458} tone="cream" rotate={18} scale={0.88} flip />
          </g>

          {/* envelope ledge */}
          <g>
            <rect x="128" y="462" width="304" height="106" rx="12" fill="#fdf6ec" />
            <path d="M128 472 L280 552 L432 472" fill="none" stroke="#e3c9a8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M128 560 L232 500 M432 560 L328 500" stroke="#e8d5ba" strokeWidth="2.4" strokeLinecap="round" />
            <path
              d="M280 520 C268 509 256 517 262 529 C266 537 280 546 280 546 C280 546 294 537 298 529 C304 517 292 509 280 520 Z"
              fill="#d8355a"
            />
            <text x="280" y="500" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="20" fill="#7c4e3a" opacity="0.8">
              to my favourite human
            </text>
          </g>

          {/* tiny corner hearts in frame */}
          <path d="M150 455 C142 448 133 453 137 461 C140 466 150 473 150 473 C150 473 160 466 163 461 C167 453 158 448 150 455 Z" fill="#ffb8c9" opacity="0.7" />
          <path d="M412 448 C405 442 397 446 400 453 C403 458 412 464 412 464 C412 464 421 458 424 453 C427 446 419 442 412 448 Z" fill="#ffd6e0" opacity="0.65" />
        </g>

        {/* heart highlight and lace pearls */}
        <path
          d="M280 170 C290 143 313 126 346 126 C410 126 470 180 470 272"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* bow at the top */}
        <g transform="translate(280 186)">
          <path d="M-4 8 C-34 0 -40 34 -8 26 Z" fill="#ff93ab" />
          <path d="M4 8 C34 0 40 34 8 26 Z" fill="#ff93ab" />
          <path d="M-8 26 C-24 48 -38 64 -52 78 C-34 76 -16 62 -4 40 Z" fill="#ffb8c9" />
          <path d="M8 26 C24 48 38 64 52 78 C34 76 16 62 4 40 Z" fill="#ffb8c9" />
          <rect x="-10" y="8" width="20" height="20" rx="7" fill="#e2425f" />
          <path d="M-4 12 C-1 9 1 9 4 12" stroke="#ffd6e0" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
