import React, { useEffect, useRef } from 'react';

const smoothstep = (edge0, edge1, x) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

export function OceanShaderCanvas({ progress = 0 }) {
  const canvasRef = useRef(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const getWaveY = (x, w, baseY, t, p) => {
      const nx = x / Math.max(1, w);
      return (
        baseY +
        Math.sin(nx * 5.2 + t * 0.85 + p * 4.2) * 34 +
        Math.cos(nx * 9.4 - t * 0.6 + p * 2.1) * 14
      );
    };

    const drawOceanBody = (w, h, t, p) => {
      // Deep ocean navy -> cobalt gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#001664');
      bg.addColorStop(0.55, '#0730a8');
      bg.addColorStop(1, '#0b5cff');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft refractive caustic light bloom
      const bloom = ctx.createRadialGradient(
        w * (0.5 + Math.sin(t * 0.35) * 0.12),
        h * (0.48 + Math.cos(t * 0.25) * 0.08),
        w * 0.04,
        w * 0.5,
        h * 0.52,
        w * 0.68
      );
      bloom.addColorStop(0, 'rgba(34, 128, 255, 0.44)');
      bloom.addColorStop(0.5, 'rgba(11, 92, 255, 0.18)');
      bloom.addColorStop(1, 'rgba(0, 29, 124, 0)');
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, w, h);

      // Layered fluid ribbon waves driven by time and scroll progress
      const layers = 5;
      for (let i = 0; i < layers; i++) {
        ctx.beginPath();
        const baseY = h * (0.34 + i * 0.13) - p * h * 0.08;
        const amp = 22 + i * 9;
        const freq = 0.0032 - i * 0.0003;
        const phase = t * (0.55 + i * 0.14) + p * 3.2 + i * 1.4;

        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 18) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 1.9 - phase * 0.7) * (amp * 0.4);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();

        const alpha = 0.12 + i * 0.045;
        ctx.fillStyle =
          i % 2 === 0
            ? `rgba(11, 92, 255, ${alpha})`
            : `rgba(0, 29, 124, ${alpha + 0.06})`;
        ctx.fill();
      }
    };

    const draw = (now) => {
      const t = (now - start) * 0.001;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const p = progressRef.current;

      ctx.clearRect(0, 0, w, h);

      // Wave rises from below the viewport (p = 0) to full coverage (p ~ 0.34)
      const rise = smoothstep(0.01, 0.34, p);
      if (rise <= 0.001) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const margin = 110;
      const baseTopY = h + margin - rise * (h + margin * 2);
      const step = Math.max(12, Math.round(w / 72));

      if (rise >= 0.995) {
        // Full-screen deep blue ocean once wave crest clears top edge
        drawOceanBody(w, h, t, p);
      } else {
        // Outer translucent meniscus skirt (shows hero fingers/capsule softly behind rim)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, h + 4);
        for (let x = 0; x <= w + step; x += step) {
          const cx = Math.min(w, x);
          ctx.lineTo(cx, getWaveY(cx, w, baseTopY - 18, t, p));
        }
        ctx.lineTo(w, h + 4);
        ctx.closePath();
        ctx.clip();
        ctx.globalAlpha = 0.42;
        drawOceanBody(w, h, t, p);
        ctx.restore();

        // Main opaque-core liquid wave body
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, h + 4);
        for (let x = 0; x <= w + step; x += step) {
          const cx = Math.min(w, x);
          ctx.lineTo(cx, getWaveY(cx, w, baseTopY + 12, t, p));
        }
        ctx.lineTo(w, h + 4);
        ctx.closePath();
        ctx.clip();
        drawOceanBody(w, h, t, p);
        ctx.restore();

        // Glowing Fresnel / liquid meniscus rim along the rising crest
        ctx.save();
        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const cx = Math.min(w, x);
          const wy = getWaveY(cx, w, baseTopY, t, p);
          if (x === 0) ctx.moveTo(cx, wy);
          else ctx.lineTo(cx, wy);
        }
        ctx.shadowColor = 'rgba(130, 195, 255, 0.9)';
        ctx.shadowBlur = 20;
        ctx.strokeStyle = 'rgba(218, 236, 255, 0.78)';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ocean-canvas" aria-hidden="true" />;
}

export function PortfolioWaveCap() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const getCapY = (x, w, h, t) => {
      const nx = x / Math.max(1, w);
      return (
        h * 0.56 +
        Math.sin(nx * 4.5 + t * 0.45 + 0.6) * (h * 0.2) +
        Math.cos(nx * 7.8 - t * 0.3) * (h * 0.06)
      );
    };

    const draw = (now) => {
      const t = (now - start) * 0.001;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const step = Math.max(12, Math.round(w / 72));

      ctx.clearRect(0, 0, w, h);

      // Soft cobalt-white glow halo above the white wave crest
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= w + step; x += step) {
        const cx = Math.min(w, x);
        const y = getCapY(cx, w, h, t);
        if (x === 0) ctx.moveTo(cx, y);
        else ctx.lineTo(cx, y);
      }
      ctx.lineTo(w, h + 4);
      ctx.lineTo(0, h + 4);
      ctx.closePath();
      ctx.shadowColor = 'rgba(220, 232, 255, 0.95)';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();

      // Subtle translucent blue-white shimmer band right along the white crest
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= w + step; x += step) {
        const cx = Math.min(w, x);
        const y = getCapY(cx, w, h, t) - 2;
        if (x === 0) ctx.moveTo(cx, y);
        else ctx.lineTo(cx, y);
      }
      ctx.strokeStyle = 'rgba(180, 210, 255, 0.45)';
      ctx.lineWidth = 6;
      ctx.filter = 'blur(4px)';
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="range-wave-cap" aria-hidden="true" />;
}

export function RevealLiquidCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const bubbles = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: 36 + (i % 5) * 28,
      speed: 0.12 + (i % 4) * 0.05,
      phase: i * 0.9,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (now) => {
      const t = now * 0.001;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      const bg = ctx.createLinearGradient(0, 0, w * 0.3, h);
      bg.addColorStop(0, '#092b9e');
      bg.addColorStop(0.5, '#071b68');
      bg.addColorStop(1, '#040d30');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      bubbles.forEach((b) => {
        const cx = b.x * w + Math.sin(t * b.speed + b.phase) * 28;
        const cy = b.y * h + Math.cos(t * b.speed * 0.8 + b.phase) * 22;
        const grad = ctx.createRadialGradient(
          cx - b.r * 0.3,
          cy - b.r * 0.3,
          b.r * 0.08,
          cx,
          cy,
          b.r
        );
        grad.addColorStop(0, 'rgba(130, 195, 255, 0.55)');
        grad.addColorStop(0.45, 'rgba(11, 92, 255, 0.32)');
        grad.addColorStop(0.85, 'rgba(7, 30, 118, 0.45)');
        grad.addColorStop(1, 'rgba(4, 13, 48, 0)');

        ctx.beginPath();
        ctx.arc(cx, cy, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp rim highlight
        ctx.beginPath();
        ctx.arc(cx - b.r * 0.28, cy - b.r * 0.28, b.r * 0.16, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  );
}
