'use client';

import { useEffect, useRef } from 'react';

/* One side of a floral photo dissolving into data: pixel columns pulled out of the art itself,
   a few hairline links with readouts, and sparse code. The photo underneath stays still.
   Plain 2D canvas (no WebGL), ~14 fps, and it only runs while on screen. */

const FRAME_MS = 70;

/** Stable pseudo-random in [0,1) from two numbers. */
const rnd = (a: number, b = 0) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const CODE = [
  'float t = iTime;',
  'vec2 uv = frag / res;',
  'col += hash(uv) * 0.02;',
  'petal.bloom(0.72);',
  'for (i = 0; i < N; ++i)',
  '{ "seed": 4729 }',
  'agent.run(task);',
];

export default function FloraDataLayer({
  src,
  from = 0.78,
  seed = 1,
  detail = true,
  className = '',
}: {
  src: string;
  /** Left edge of the active side, as a share of the width. */
  from?: number;
  seed?: number;
  /** Links, readouts and code on top of the streaks. Off where the art already carries ASCII. */
  detail?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = new Image();
    let w = 0;
    let h = 0;
    let timer: number | undefined;
    let visible = false;
    let tick = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!w || !h || !img.naturalWidth) return;
      ctx.clearRect(0, 0, w, h);

      // Same crop as `object-fit: cover`, so every column keeps the colour it sits on.
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const ox = (img.naturalWidth - w / scale) / 2;
      const oy = (img.naturalHeight - h / scale) / 2;

      // A narrow banner is mostly copy: keep only thin streaks at the very edge there.
      const narrow = w < 600;
      const left = w * (narrow && detail ? Math.max(from, 0.93) : from);
      const zone = w - left;
      const unit = Math.max(3, Math.min(9, w / 110));
      const time = tick * (FRAME_MS / 1000);

      // Columns: a slow breathing height, with the odd one jumping.
      const cols = Math.ceil(zone / unit);
      for (let i = 0; i < cols; i++) {
        const k = i / cols;
        if (rnd(i, seed) > (detail ? 0.35 : 0.15) + k * 0.6) continue;
        // Without detail the art has a title along the foot, so the streaks stay higher.
        const base = h * (detail ? 0.34 + rnd(i, seed + 1) * 0.42 : 0.28 + rnd(i, seed + 1) * 0.2);
        const breathe = Math.sin(time * (0.7 + rnd(i, seed + 2) * 1.4) + i) * h * 0.07;
        const jump = rnd(Math.floor(tick / 5) + i, seed + 3) > 0.93 ? h * 0.14 : 0;
        const up = h * (0.08 + rnd(i, seed + 4) * 0.3) * (0.4 + k) + breathe + jump;
        const x = left + i * unit;
        const cw = unit * (rnd(i, seed + 5) > 0.8 ? 1.8 : 0.8);
        const sx = Math.max(0, Math.min(img.naturalWidth - 2, ox + x / scale));
        const sy = Math.max(0, Math.min(img.naturalHeight - 2, oy + base / scale));

        ctx.globalAlpha = 0.45 + k * 0.5;
        // One row of the photo, stretched into a streak (upwards and a shorter tail below).
        ctx.drawImage(img, sx, sy, cw / scale, 1, x, base - up, cw, up);
        ctx.drawImage(img, sx, sy, cw / scale, 1, x, base, cw, up * 0.45);
        // A lit cap, so the streak reads against its own colour.
        ctx.globalAlpha = 0.35 + k * 0.45;
        ctx.fillStyle = '#fff';
        ctx.fillRect(x, base - up, cw, 1.5);
        if (detail || rnd(i, seed + 6) > 0.55) {
          ctx.globalAlpha = (detail ? 0.16 : 0.12) + rnd(i, seed + 7) * 0.34 * (0.4 + k);
          ctx.fillRect(x, base - up, cw, up * (0.4 + rnd(i, seed + 8) * 0.6));
        }
      }

      if (!detail) {
        ctx.globalAlpha = 1;
        return;
      }

      if (narrow && detail) {
        ctx.globalAlpha = 1;
        return;
      }

      // The skyline: a few bright bars that rise from one baseline and fade out downwards to
      // clear air, the one strong accent against the soft photo.
      const baseline = h * 0.66;
      for (let i = 0; i < cols; i += 2) {
        const k = i / cols;
        const swing = 0.65 + 0.35 * Math.sin(time * (1.1 + rnd(i, seed + 9)) + i * 1.7);
        const bar = h * (0.08 + rnd(i, seed + 10) * 0.42) * swing * (0.45 + k * 0.75);
        const glow = ctx.createLinearGradient(0, baseline - bar, 0, baseline);
        glow.addColorStop(0, 'rgba(255,255,255,0.95)');
        glow.addColorStop(0.45, 'rgba(255,236,214,0.6)');
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = glow;
        ctx.fillRect(left + i * unit, baseline - bar, unit * 0.7, bar);
      }

      // Links from one hub to a few nodes that move every couple of seconds.
      const epoch = Math.floor(tick / 26);
      const hub = { x: left, y: h * 0.56 };
      const font = Math.max(8, Math.min(11, w / 120));
      ctx.font = `500 ${font}px "JetBrains Mono", Menlo, ui-monospace, monospace`;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 0.75;
      for (let i = 0; i < 4; i++) {
        const nx = left + rnd(i, epoch + seed) * zone * 0.7;
        const ny = h * (0.1 + rnd(i + 9, epoch + seed) * 0.78);
        ctx.globalAlpha = 0.38;
        ctx.beginPath();
        ctx.moveTo(hub.x, hub.y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        ctx.globalAlpha = 0.9;
        ctx.fillRect(nx - 2, ny - 2, 4, 4);
        ctx.fillText((400 + rnd(i, epoch * 7 + seed) * 200).toFixed(3), nx + 6, ny);
      }

      // Sparse code, one block near the top and one near the foot.
      for (let b = 0; b < 2; b++) {
        const x = left + zone * (b ? 0.04 : 0.14);
        const y = h * (b ? 0.76 : 0.08);
        for (let line = 0; line < 4; line++) {
          if (rnd(line + b * 7, Math.floor(tick / 8) + seed) > 0.82) continue;
          ctx.globalAlpha = 0.62;
          ctx.fillText(CODE[(line + b * 3 + epoch + seed) % CODE.length], x, y + line * font * 1.35);
        }
      }
      ctx.globalAlpha = 1;
    };

    const stop = () => window.clearInterval(timer);
    const start = () => {
      stop();
      if (!visible || reduced) return;
      timer = window.setInterval(() => {
        tick += 1;
        draw();
      }, FRAME_MS);
    };

    const resize = new ResizeObserver(() => {
      size();
      draw();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    img.onload = () => {
      size();
      draw();
      resize.observe(canvas);
      seen.observe(canvas);
    };
    img.src = src;

    return () => {
      img.onload = null;
      stop();
      resize.disconnect();
      seen.disconnect();
    };
  }, [src, from, seed, detail]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
