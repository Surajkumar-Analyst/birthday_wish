import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';

const ConfettiContext = createContext({ fire: () => {}, fireSides: () => {} });

export function useConfetti() {
  return useContext(ConfettiContext);
}

const COLORS = ['#ff93ab', '#ffd6e0', '#fff0f3', '#d8355a', '#ffd36b', '#ffffff', '#f4a259', '#c9304d'];

function drawHeart(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.38);
  ctx.bezierCurveTo(-size * 1.15, -size * 0.33, -size * 0.56, -size * 1.08, 0, -size * 0.42);
  ctx.bezierCurveTo(size * 0.56, -size * 1.08, size * 1.15, -size * 0.33, 0, size * 0.38);
  ctx.fill();
}

function makeParticle({ x, y, angle, spread, power }) {
  const size = 6 + Math.random() * 9;
  const speed = (240 + Math.random() * 560) * power;
  const dir = angle + (Math.random() - 0.5) * spread;
  const shapeRoll = Math.random();
  return {
    x,
    y,
    vx: Math.cos(dir) * speed,
    vy: Math.sin(dir) * speed,
    size,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    shape: shapeRoll < 0.18 ? 'heart' : shapeRoll < 0.58 ? 'rect' : 'circle',
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 13,
    life: 1,
    decay: 0.2 + Math.random() * 0.22,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 4 + Math.random() * 5,
  };
}

export function ConfettiProvider({ children }) {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const raf = useRef(0);
  const last = useRef(0);
  const dprRef = useRef(1);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  }, []);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
    };
  }, [resize]);

  const animate = useCallback((ts) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!last.current) last.current = ts;
    const dt = Math.min(0.05, (ts - last.current) / 1000);
    last.current = ts;

    const dpr = dprRef.current;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const list = particles.current;
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const p = list[i];
      p.life -= dt * p.decay;
      if (p.life <= 0 || p.y > h + 140 || p.x < -220 || p.x > w + 220) {
        list.splice(i, 1);
        continue;
      }
      p.vy += 720 * dt;
      p.vx *= 1 - 1.2 * dt;
      p.wobble += p.wobbleSpeed * dt;
      p.x += (p.vx + Math.sin(p.wobble) * 26) * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size * 0.28, p.size, p.size * 0.56);
      } else if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawHeart(ctx, p.size * 0.48);
      }
      ctx.restore();
    }

    if (list.length) {
      raf.current = requestAnimationFrame(animate);
    } else {
      raf.current = 0;
      last.current = 0;
    }
  }, []);

  const start = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(animate);
  }, [animate]);

  useEffect(() => {
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const fire = useCallback(
    (opts = {}) => {
      if (typeof window === 'undefined') return;
      const count = opts.count ?? 130;
      const originX = (opts.x ?? 0.5) * window.innerWidth;
      const originY = (opts.y ?? 0.34) * window.innerHeight;
      const angle = opts.angle ?? -Math.PI / 2;
      const spread = opts.spread ?? Math.PI * 1.65;
      const power = opts.power ?? 1;
      for (let i = 0; i < count; i += 1) {
        particles.current.push(makeParticle({ x: originX, y: originY, angle, spread, power }));
      }
      start();
    },
    [start],
  );

  const fireSides = useCallback(
    (opts = {}) => {
      fire({ count: 85, x: 0.06, y: 0.82, angle: -Math.PI / 3, spread: 1.05, power: 1.05, ...opts });
      fire({ count: 85, x: 0.94, y: 0.82, angle: (-Math.PI * 2) / 3, spread: 1.05, power: 1.05, ...opts });
    },
    [fire],
  );

  const api = useMemo(() => ({ fire, fireSides }), [fire, fireSides]);

  return (
    <ConfettiContext.Provider value={api}>
      {children}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[90]"
        aria-hidden="true"
      />
    </ConfettiContext.Provider>
  );
}
