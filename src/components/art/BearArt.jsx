import React from 'react';

const TONES = {
  cream: {
    fur: '#f7eddf',
    furDark: '#e6d4be',
    ear: '#f4b6c2',
    muzzle: '#fffaf0',
    belly: '#fff7ea',
    line: '#56362a',
    blush: '#ff9fb6',
  },
  cocoa: {
    fur: '#96634a',
    furDark: '#7d4f3a',
    ear: '#d99aa6',
    muzzle: '#b98064',
    belly: '#a87054',
    line: '#341e17',
    blush: '#ed8ea3',
  },
  caramel: {
    fur: '#d9a877',
    furDark: '#c69360',
    ear: '#f2b6c2',
    muzzle: '#f6d6b3',
    belly: '#f7ddbf',
    line: '#5a3a24',
    blush: '#ff9fb6',
  },
};

function Eyes({ tone, mood }) {
  const t = TONES[tone] || TONES.cream;
  const eyeY = -4;

  if (mood === 'shy' || mood === 'sleepy') {
    const closed = mood === 'sleepy' ? 'M-26 -2 Q-19 5 -12 -2' : 'M-26 -3 Q-19 -11 -12 -3';
    const closedRight = mood === 'sleepy' ? 'M12 -2 Q19 5 26 -2' : 'M12 -3 Q19 -11 26 -3';
    return (
      <g stroke={t.line} strokeWidth="3.6" strokeLinecap="round" fill="none">
        <path d={closed} />
        <path d={closedRight} />
      </g>
    );
  }

  if (mood === 'wink') {
    return (
      <g>
        <ellipse cx="-19" cy={eyeY} rx="5.6" ry="7.4" fill={t.line} />
        <circle cx="-20.8" cy={eyeY - 2.4} r="1.7" fill="#ffffff" />
        <path
          d="M12 -3 Q19 -11 26 -3"
          stroke={t.line}
          strokeWidth="3.6"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    );
  }

  const big = mood === 'wow';
  const rx = big ? 6.6 : 5.6;
  const ry = big ? 8.6 : 7.4;

  return (
    <g>
      <ellipse cx="-19" cy={eyeY} rx={rx} ry={ry} fill={t.line} />
      <ellipse cx="19" cy={eyeY} rx={rx} ry={ry} fill={t.line} />
      <circle cx="-21" cy={eyeY - 2.6} r="1.8" fill="#ffffff" />
      <circle cx="17" cy={eyeY - 2.6} r="1.8" fill="#ffffff" />
      <circle cx="-16.4" cy={eyeY + 3.1} r="0.9" fill="#ffffff" opacity="0.75" />
      <circle cx="21.6" cy={eyeY + 3.1} r="0.9" fill="#ffffff" opacity="0.75" />
    </g>
  );
}

export function BearHead({
  tone = 'cream',
  mood = 'happy',
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  bow = false,
  sweat = false,
  rotate = 0,
}) {
  const t = TONES[tone] || TONES.cream;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})`}>
      <circle cx="-41" cy="-35" r="19" fill={t.fur} />
      <circle cx="41" cy="-35" r="19" fill={t.fur} />
      <circle cx="-41" cy="-35" r="9.5" fill={t.ear} />
      <circle cx="41" cy="-35" r="9.5" fill={t.ear} />

      <ellipse cx="0" cy="0" rx="53" ry="47" fill={t.fur} />
      <path
        d="M-46 -14 C-36 -38 -12 -46 0 -46 C12 -46 36 -38 46 -14"
        fill={t.furDark}
        opacity="0.35"
      />

      <ellipse cx="-33" cy="16" rx="12" ry="6.6" fill={t.blush} opacity="0.55" />
      <ellipse cx="33" cy="16" rx="12" ry="6.6" fill={t.blush} opacity="0.55" />

      <Eyes tone={tone} mood={mood} />

      <ellipse cx="0" cy="22" rx="25" ry="17" fill={t.muzzle} />
      <path
        d="M-6.4 10.2 C-2.8 7.2 2.8 7.2 6.4 10.2 C8.2 13.6 4 17 0 17 C-4 17 -8.2 13.6 -6.4 10.2 Z"
        fill={t.line}
      />
      <path
        d="M0 17 C-1.6 21.4 -8 24 -12.4 20.4 M0 17 C1.6 21.4 8 24 12.4 20.4"
        stroke={t.line}
        strokeWidth="2.7"
        strokeLinecap="round"
        fill="none"
      />

      {bow && (
        <g transform="translate(47 -52) rotate(14)">
          <path d="M0 0 C-15 -10 -21 7 -2 5 Z" fill="#e2425f" />
          <path d="M0 0 C15 -10 21 7 2 5 Z" fill="#e2425f" />
          <circle cx="0" cy="1" r="4" fill="#b71f3d" />
        </g>
      )}

      {sweat && (
        <g transform="translate(49 -24)">
          <path
            d="M0 -9 C5 -2 7 2 7 5.5 A7 7 0 1 1 -7 5.5 C-7 2 -5 -2 0 -9 Z"
            fill="#a9d8ee"
            opacity="0.9"
          />
          <ellipse cx="-2" cy="5" rx="1.5" ry="2.4" fill="#ffffff" opacity="0.85" />
        </g>
      )}
    </g>
  );
}

export function Paw({ x = 0, y = 0, rotate = 0, scale = 1, tone = 'cream', flip = false }) {
  const t = TONES[tone] || TONES.cream;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0" rx="15" ry="11" fill={t.fur} />
      <ellipse cx="-6" cy="-2" rx="4.2" ry="5" fill={t.furDark} opacity="0.35" />
      <ellipse cx="0" cy="-3" rx="4.2" ry="5" fill={t.furDark} opacity="0.35" />
      <ellipse cx="6" cy="-2" rx="4.2" ry="5" fill={t.furDark} opacity="0.35" />
    </g>
  );
}

export function ChibiBear({
  tone = 'cream',
  mood = 'happy',
  pose = 'stand',
  gift = false,
  giftColor = '#ffb3c6',
  ribbon = '#d8355a',
  bow = false,
  className = '',
  style,
  shadow = true,
}) {
  const t = TONES[tone] || TONES.cream;
  const sitting = pose === 'sit';

  return (
    <svg
      viewBox="-100 -115 200 270"
      className={className}
      style={style}
      role="img"
      aria-label={`A cute ${tone} chibi bear`}
    >
      {shadow && <ellipse cx="0" cy="146" rx="66" ry="12" fill="#3a060c" opacity="0.13" />}

      {/* body */}
      <ellipse cx="0" cy={sitting ? 88 : 78} rx={sitting ? 55 : 47} ry={sitting ? 58 : 58} fill={t.fur} />
      <ellipse cx="0" cy={sitting ? 98 : 88} rx="29" ry="35" fill={t.belly} opacity="0.85" />

      {/* feet */}
      <ellipse cx="-27" cy={sitting ? 138 : 132} rx="22" ry="13" fill={t.fur} />
      <ellipse cx="27" cy={sitting ? 138 : 132} rx="22" ry="13" fill={t.fur} />
      <ellipse cx="-27" cy={sitting ? 138 : 132} rx="10" ry="6" fill={t.furDark} opacity="0.3" />
      <ellipse cx="27" cy={sitting ? 138 : 132} rx="10" ry="6" fill={t.furDark} opacity="0.3" />

      {/* arms */}
      <ellipse
        cx={gift || sitting ? -42 : -46}
        cy={gift || sitting ? 72 : 70}
        rx="12.5"
        ry="24"
        fill={t.fur}
        transform={`rotate(${gift ? 34 : 16} ${gift || sitting ? -42 : -46} 72)`}
      />
      <ellipse
        cx={gift || sitting ? 42 : 46}
        cy={gift || sitting ? 72 : 70}
        rx="12.5"
        ry="24"
        fill={t.fur}
        transform={`rotate(${gift ? -34 : -16} ${gift || sitting ? 42 : 46} 72)`}
      />

      {gift && (
        <g>
          <rect x="-34" y="64" width="68" height="58" rx="9" fill={giftColor} />
          <rect x="-34" y="64" width="68" height="12" rx="6" fill="#ffffff" opacity="0.18" />
          <rect x="-8" y="64" width="16" height="58" fill={ribbon} />
          <rect x="-34" y="86" width="68" height="13" fill={ribbon} />
          <path
            d="M0 64 C-22 48 -30 58 -12 64 Z"
            fill={ribbon}
            opacity="0.95"
          />
          <path d="M0 64 C22 48 30 58 12 64 Z" fill={ribbon} opacity="0.95" />
          <circle cx="0" cy="64" r="5" fill="#b71f3d" />
          <path d="M-24 74 L-16 74 M18 74 L26 74" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.25" />
        </g>
      )}

      <BearHead tone={tone} mood={mood} y={-34} bow={bow} />

      {gift && (
        <g>
          <Paw x={-31} y={98} tone={tone} rotate={-12} scale={0.92} />
          <Paw x={31} y={98} tone={tone} rotate={12} scale={0.92} />
        </g>
      )}

      {!gift && sitting && (
        <g>
          <Paw x={-18} y={104} tone={tone} rotate={-8} scale={0.85} flip />
          <Paw x={18} y={104} tone={tone} rotate={8} scale={0.85} />
        </g>
      )}
    </svg>
  );
}

export function HuggingBears({ className = '', style }) {
  return (
    <svg
      viewBox="-190 -160 380 360"
      className={className}
      style={style}
      role="img"
      aria-label="Two chibi bears cuddling"
    >
      <ellipse cx="0" cy="178" rx="150" ry="16" fill="#3a060c" opacity="0.12" />

      {/* cocoa bear (left) */}
      <g transform="translate(-40 0)">
        <ellipse cx="-18" cy="96" rx="56" ry="66" fill={TONES.cocoa.fur} />
        <ellipse cx="-10" cy="108" rx="30" ry="40" fill={TONES.cocoa.belly} opacity="0.7" />
        <ellipse cx="-54" cy="152" rx="22" ry="12" fill={TONES.cocoa.fur} />
        <ellipse cx="16" cy="152" rx="22" ry="12" fill={TONES.cocoa.fur} />
        <ellipse cx="18" cy="104" rx="13" ry="28" fill={TONES.cocoa.fur} transform="rotate(-46 18 104)" />
        <BearHead tone="cocoa" mood="shy" x={-32} y={2} rotate={-9} scale={0.94} />
      </g>

      {/* cream bear (right) */}
      <g transform="translate(46 4)">
        <ellipse cx="14" cy="94" rx="54" ry="64" fill={TONES.cream.fur} />
        <ellipse cx="8" cy="106" rx="29" ry="38" fill={TONES.cream.belly} opacity="0.9" />
        <ellipse cx="-18" cy="150" rx="21" ry="12" fill={TONES.cream.fur} />
        <ellipse cx="50" cy="150" rx="21" ry="12" fill={TONES.cream.fur} />
        <ellipse cx="-20" cy="102" rx="13" ry="27" fill={TONES.cream.fur} transform="rotate(44 -20 102)" />
        <BearHead tone="cream" mood="happy" x={36} y={0} rotate={9} scale={0.92} bow />
      </g>

      {/* shared heart */}
      <g transform="translate(0 -128)" className="animate-float">
        <path
          d="M0 10 C-16 -6 -30 4 -22 18 C-16 28 0 38 0 38 C0 38 16 28 22 18 C30 4 16 -6 0 10 Z"
          fill="#ff93ab"
          opacity="0.9"
        />
        <path
          d="M0 9 C-10 -1 -18 4 -14 12 C-10 18 0 25 0 25 C0 25 10 18 14 12 C18 4 10 -1 0 9 Z"
          fill="#ffe3ea"
          opacity="0.5"
        />
      </g>

      <g opacity="0.75">
        <path d="M-120 -50 C-128 -58 -138 -52 -133 -44 C-129 -38 -120 -32 -120 -32 C-120 -32 -111 -38 -107 -44 C-102 -52 -112 -58 -120 -50 Z" fill="#ffb8c9" />
        <path d="M126 -78 C119 -85 110 -79 114 -72 C117 -67 126 -61 126 -61 C126 -61 135 -67 138 -72 C142 -79 133 -85 126 -78 Z" fill="#ffd6e0" />
      </g>
    </svg>
  );
}
