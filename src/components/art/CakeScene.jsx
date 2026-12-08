import React from 'react';

const STAR_POINTS = '0,-58 14,-18 57,-18 22,8 35,47 0,22 -35,47 -22,8 -57,-18 -14,-18';

function StarBalloon({ x, y, scale = 1, delay = '0s', stringPath }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d={stringPath}
        fill="none"
        stroke="#fff7ea"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
        className="balloon-string"
      />
      <g className="animate-float-slow" style={{ animationDelay: delay }}>
        <polygon points={STAR_POINTS} fill="#dfe3e9" transform="translate(2 3)" opacity="0.35" />
        <polygon points={STAR_POINTS} fill="url(#silverFill)" stroke="#c6ccd6" strokeWidth="1.6" />
        <polygon points={STAR_POINTS} fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.5" transform="scale(0.86)" />
        <path d="M0 -44 L0 30 M-34 -14 L30 -14 M-20 32 L18 32" stroke="#ffffff" strokeWidth="1.1" opacity="0.45" />
        <path d="M-24 -22 C-32 -8 -28 4 -20 8" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55" />
        <path d="M-5 58 L0 50 L5 58 Z" fill="#c6ccd6" />
        <circle cx="0" cy="58" r="2.4" fill="#ffffff" opacity="0.8" />
      </g>
    </g>
  );
}

function Strawberry({ x, y, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 0 C-11 -13 -23 -4 -17 7 C-12 17 0 25 0 25 C0 25 12 17 17 7 C23 -4 11 -13 0 0 Z"
        fill="#e23a52"
      />
      <path
        d="M0 0 C-8 -8 -15 -2 -10 5 C-7 11 0 16 0 16 C0 16 7 11 10 5 C15 -2 8 -8 0 0 Z"
        fill="#f4697b"
        opacity="0.5"
      />
      <g fill="#ffe0b0">
        <circle cx="-6" cy="4" r="1.2" />
        <circle cx="5" cy="6" r="1.2" />
        <circle cx="-1" cy="11" r="1.2" />
        <circle cx="-9" cy="10" r="1" />
        <circle cx="8" cy="12" r="1" />
      </g>
      <path d="M0 -2 C-8 -8 -12 1 -3 2 Z" fill="#5f9a52" />
      <path d="M0 -2 C8 -8 12 1 3 2 Z" fill="#5f9a52" />
      <path d="M0 -3 C-3 -10 -1 -13 2 -12 C4 -8 3 -4 1 -2 Z" fill="#6cae5c" />
    </g>
  );
}

export default function CakeScene({ blown = false, className = '', style }) {
  return (
    <div className={`relative w-full ${className}`} style={style}>
      <svg
        viewBox="0 0 520 440"
        className="h-auto w-full drop-shadow-[0_30px_50px_rgba(20,2,7,0.35)]"
        role="img"
        aria-label="A strawberry cream birthday cake with a candle and star balloons"
      >
        <defs>
          <linearGradient id="silverFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="38%" stopColor="#eef0f3" />
            <stop offset="64%" stopColor="#c3c8d1" />
            <stop offset="100%" stopColor="#e8eaee" />
          </linearGradient>
          <linearGradient id="flameFill" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ff8a2b" />
            <stop offset="55%" stopColor="#ffc247" />
            <stop offset="100%" stopColor="#fff3a6" />
          </linearGradient>
          <linearGradient id="cakeBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbe6cf" />
            <stop offset="100%" stopColor="#f0cfae" />
          </linearGradient>
          <linearGradient id="cakeMiddle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdeedd" />
            <stop offset="100%" stopColor="#f3d6b8" />
          </linearGradient>
          <linearGradient id="cakeTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4e6" />
            <stop offset="100%" stopColor="#f7dfc6" />
          </linearGradient>
          <linearGradient id="plateFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf8" />
            <stop offset="100%" stopColor="#ecd9c3" />
          </linearGradient>
          <filter id="flameBlur" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        <StarBalloon x={96} y={148} scale={1.02} delay="-1.2s" stringPath="M0 60 C22 138 -26 224 74 252" />
        <StarBalloon x={430} y={122} scale={0.88} delay="-3.4s" stringPath="M0 60 C-20 138 24 226 -98 256" />

        {/* plate */}
        <ellipse cx="260" cy="404" rx="152" ry="20" fill="#3a060c" opacity="0.12" />
        <ellipse cx="260" cy="396" rx="146" ry="18" fill="url(#plateFill)" />
        <ellipse cx="260" cy="392" rx="128" ry="12" fill="#fdf6ec" />
        <ellipse cx="260" cy="388" rx="118" ry="8" fill="#f7e6d2" opacity="0.7" />

        {/* bottom tier */}
        <rect x="155" y="306" width="210" height="78" rx="18" fill="url(#cakeBottom)" />
        <g opacity="0.16" stroke="#c98f62" strokeWidth="2">
          <line x1="190" y1="314" x2="190" y2="376" />
          <line x1="226" y1="314" x2="226" y2="376" />
          <line x1="262" y1="314" x2="262" y2="376" />
          <line x1="298" y1="314" x2="298" y2="376" />
          <line x1="334" y1="314" x2="334" y2="376" />
        </g>
        <rect x="148" y="296" width="224" height="30" rx="14" fill="#fff8ee" />
        <g fill="#fff8ee">
          <circle cx="160" cy="324" r="10" />
          <circle cx="188" cy="326" r="9" />
          <circle cx="216" cy="324" r="10" />
          <circle cx="244" cy="327" r="9" />
          <circle cx="272" cy="324" r="10" />
          <circle cx="300" cy="327" r="9" />
          <circle cx="328" cy="324" r="10" />
          <circle cx="356" cy="324" r="10" />
        </g>

        {/* middle tier */}
        <rect x="182" y="238" width="156" height="74" rx="16" fill="url(#cakeMiddle)" />
        <g opacity="0.14" stroke="#c98f62" strokeWidth="2">
          <line x1="214" y1="246" x2="214" y2="304" />
          <line x1="248" y1="246" x2="248" y2="304" />
          <line x1="282" y1="246" x2="282" y2="304" />
          <line x1="314" y1="246" x2="314" y2="304" />
        </g>
        <rect x="175" y="228" width="170" height="28" rx="13" fill="#fff8ee" />
        <g fill="#fff8ee">
          <circle cx="188" cy="254" r="9" />
          <circle cx="214" cy="256" r="8" />
          <circle cx="240" cy="254" r="9" />
          <circle cx="266" cy="257" r="8" />
          <circle cx="292" cy="254" r="9" />
          <circle cx="318" cy="256" r="8" />
          <circle cx="340" cy="254" r="8" />
        </g>

        {/* top tier */}
        <rect x="206" y="178" width="108" height="64" rx="14" fill="url(#cakeTop)" />
        <g opacity="0.15" stroke="#c98f62" strokeWidth="2">
          <line x1="234" y1="186" x2="234" y2="234" />
          <line x1="262" y1="186" x2="262" y2="234" />
          <line x1="290" y1="186" x2="290" y2="234" />
        </g>
        <rect x="200" y="168" width="120" height="26" rx="12" fill="#fffaf3" />
        <g fill="#fffaf3">
          <circle cx="212" cy="192" r="9" />
          <circle cx="236" cy="194" r="8" />
          <circle cx="260" cy="192" r="9" />
          <circle cx="284" cy="194" r="8" />
          <circle cx="308" cy="192" r="9" />
        </g>

        {/* strawberries */}
        <Strawberry x={224} y={162} scale={0.78} rotate={-14} />
        <Strawberry x={298} y={160} scale={0.72} rotate={16} />
        <Strawberry x={196} y={222} scale={0.68} rotate={-20} />
        <Strawberry x={328} y={220} scale={0.62} rotate={22} />
        <Strawberry x={174} y={292} scale={0.6} rotate={-18} />
        <Strawberry x={348} y={290} scale={0.58} rotate={20} />

        {/* sprinkles */}
        <g strokeLinecap="round" strokeWidth="4">
          <line x1="200" y1="268" x2="208" y2="264" stroke="#ff8fa8" />
          <line x1="318" y1="264" x2="326" y2="268" stroke="#ffd36b" />
          <line x1="180" y1="340" x2="188" y2="336" stroke="#9fd0c4" />
          <line x1="322" y1="338" x2="330" y2="342" stroke="#ffd36b" />
          <line x1="242" y1="286" x2="250" y2="284" stroke="#c7a4e8" />
          <line x1="292" y1="350" x2="300" y2="348" stroke="#ff8fa8" />
          <line x1="214" y1="360" x2="222" y2="360" stroke="#9fd0c4" />
        </g>

        {/* candle */}
        <g>
          <rect x="252" y="118" width="16" height="66" rx="7" fill="#fff7ee" stroke="#f2bfcb" strokeWidth="1.5" />
          <path d="M253 128 L267 122 M253 142 L267 136 M253 156 L267 150 M253 170 L267 164" stroke="#ff9db4" strokeWidth="4" strokeLinecap="round" />
          <line x1="260" y1="120" x2="260" y2="108" stroke="#4a2b20" strokeWidth="3" strokeLinecap="round" />
        </g>

        {!blown ? (
          <g>
            <circle cx="260" cy="86" r="44" fill="#ffbd57" opacity="0.28" filter="url(#flameBlur)" />
            <g className="flame" transform="translate(260 108)">
              <path
                d="M0 0 C-9 -8 -12 -18 -6 -26 C-3 -31 0 -38 0 -44 C3 -35 7 -29 9 -21 C12 -12 8 -3 0 0 Z"
                fill="url(#flameFill)"
              />
              <path d="M0 -2 C-5 -8 -6 -14 -2 -20 C0 -24 1 -28 0 -31 C4 -24 6 -16 4 -10 C3 -5 2 -2 0 -2 Z" fill="#fff7c2" />
              <circle cx="0" cy="-9" r="2.4" fill="#ffffff" opacity="0.8" />
            </g>
          </g>
        ) : (
          <g>
            <line x1="260" y1="118" x2="260" y2="108" stroke="#3a2a24" strokeWidth="3" strokeLinecap="round" />
            <path d="M260 108 C258 104 261 101 259 97" stroke="#cdbfb8" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
          </g>
        )}

        {/* sparkles */}
        <g fill="#fff" opacity="0.85">
          <path d="M170 180 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" />
          <path d="M352 168 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4 z" opacity="0.7" />
        </g>
      </svg>

      {blown && (
        <div className="pointer-events-none absolute left-1/2 top-[10%] -translate-x-1/2" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="smoke-puff absolute block rounded-full bg-[#d8d2ce]"
              style={{
                width: 14 + i * 4,
                height: 14 + i * 4,
                left: (i - 1.5) * 9,
                opacity: 0.7,
                animationDelay: `${i * 0.12}s`,
                '--drift': `${(i - 1.5) * 16}px`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
