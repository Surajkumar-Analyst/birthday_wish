import React from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

const DARK_ITEMS = [
  { Icon: Heart, top: '8%', left: '5%', size: 22, delay: '0s', opacity: 0.5, rotate: -14, anim: 'animate-float' },
  { Icon: Sparkles, top: '18%', left: '92%', size: 18, delay: '-1.2s', opacity: 0.55, rotate: 8, anim: 'animate-twinkle' },
  { Icon: Star, top: '38%', left: '3%', size: 15, delay: '-2.4s', opacity: 0.4, rotate: 12, anim: 'animate-twinkle' },
  { Icon: Heart, top: '62%', left: '95%', size: 26, delay: '-0.8s', opacity: 0.42, rotate: 16, anim: 'animate-float' },
  { Icon: Sparkles, top: '80%', left: '8%', size: 20, delay: '-3s', opacity: 0.45, rotate: -6, anim: 'animate-twinkle' },
  { Icon: Heart, top: '88%', left: '88%', size: 16, delay: '-1.8s', opacity: 0.5, rotate: -10, anim: 'animate-float' },
  { Icon: Star, top: '52%', left: '48%', size: 12, delay: '-4s', opacity: 0.3, rotate: 20, anim: 'animate-twinkle' },
  { Icon: Heart, top: '28%', left: '72%', size: 13, delay: '-2.2s', opacity: 0.32, rotate: 8, anim: 'animate-float' },
];

const LIGHT_ITEMS = [
  { Icon: Heart, top: '10%', left: '7%', size: 20, delay: '0s', opacity: 0.4, rotate: -12, anim: 'animate-float' },
  { Icon: Sparkles, top: '16%', left: '90%', size: 18, delay: '-1.6s', opacity: 0.5, rotate: 10, anim: 'animate-twinkle' },
  { Icon: Star, top: '44%', left: '4%', size: 14, delay: '-2.8s', opacity: 0.38, rotate: 8, anim: 'animate-twinkle' },
  { Icon: Heart, top: '70%', left: '94%', size: 22, delay: '-1s', opacity: 0.38, rotate: 14, anim: 'animate-float' },
  { Icon: Sparkles, top: '86%', left: '10%', size: 17, delay: '-3.4s', opacity: 0.38, rotate: -8, anim: 'animate-twinkle' },
  { Icon: Heart, top: '90%', left: '84%', size: 14, delay: '-2s', opacity: 0.42, rotate: -12, anim: 'animate-float' },
];

export default function Decorations({ variant = 'dark' }) {
  const items = variant === 'dark' ? DARK_ITEMS : LIGHT_ITEMS;
  const color = variant === 'dark' ? '#ffd6e0' : '#dc4f72';
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {items.map(({ Icon, top, left, size, delay, opacity, rotate, anim }, i) => (
        <Icon
          key={i}
          size={size}
          strokeWidth={1.6}
          fill={variant === 'dark' ? 'rgba(255,214,224,0.14)' : 'rgba(255,214,224,0.3)'}
          style={{
            position: 'absolute',
            top,
            left,
            color,
            opacity,
            transform: `rotate(${rotate}deg)`,
            animationDelay: delay,
          }}
          className={anim}
        />
      ))}
    </div>
  );
}
