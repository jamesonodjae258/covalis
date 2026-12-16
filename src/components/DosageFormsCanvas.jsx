import React, { useEffect, useRef } from 'react';

export function DosageFormsCanvas({ activeIndex, scrollProgressRef }) {
  const canvasRef = useRef(null);
  const indexRef = useRef(activeIndex);
  const transitionRef = useRef(1);
  const tiltRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    if (indexRef.current !== activeIndex) {
      indexRef.current = activeIndex;
      transitionRef.current = 0;
    }
  }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(1, canvas.clientWidth);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      tiltRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      tiltRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      tiltRef.current.tx = 0;
      tiltRef.current.ty = 0;
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    const draw = (now) => {
      const t = now * 0.0012;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const bob = Math.sin(t * 1.4) * 7;
      const idx = indexRef.current;

      // Smooth spring pop when switching dosage form + continuous scroll rotation
      transitionRef.current = Math.min(1, transitionRef.current + 0.075);
      const easeOut = 1 - Math.pow(1 - transitionRef.current, 3);
      const popScale = 0.84 + easeOut * 0.16;
      const popSpin = (1 - easeOut) * 0.45;

      const tilt = tiltRef.current;
      tilt.x += (tilt.tx - tilt.x) * 0.08;
      tilt.y += (tilt.ty - tilt.y) * 0.08;
      const scrollSpin = scrollProgressRef ? scrollProgressRef.current * 1.25 : 0;

      ctx.clearRect(0, 0, w, h);

      // Soft studio floor shadow
      const shadowScale = (1 - bob * 0.008) * popScale;
      const shadow = ctx.createRadialGradient(
        cx + tilt.x * 8,
        cy + h * 0.27,
        w * 0.02,
        cx + tilt.x * 8,
        cy + h * 0.27,
        w * 0.24 * shadowScale
      );
      shadow.addColorStop(0, 'rgba(11, 42, 143, 0.18)');
      shadow.addColorStop(1, 'rgba(11, 42, 143, 0)');
      ctx.save();
      ctx.translate(cx + tilt.x * 8, cy + h * 0.27);
      ctx.scale(1.4, 0.34);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.19, 0, Math.PI * 2);
      ctx.fillStyle = shadow;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = Math.min(1, 0.25 + easeOut * 0.75);
      ctx.translate(cx + tilt.x * 10, cy + bob + tilt.y * 8);
      ctx.scale(popScale, popScale);
      ctx.rotate(popSpin + scrollSpin * 0.35 + tilt.x * 0.12);

      if (idx === 0) {
        // 001: Scored White Film-Coated Tablet
        ctx.rotate(Math.sin(t * 0.65) * 0.22 - 0.18);
        const r = w * 0.22;

        // Edge thickness rim
        ctx.beginPath();
        ctx.ellipse(0, 14, r, r * 0.86, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#c8d8f0';
        ctx.fill();

        // Tablet face
        const face = ctx.createLinearGradient(-r, -r, r, r);
        face.addColorStop(0, '#ffffff');
        face.addColorStop(0.55, '#f4f8ff');
        face.addColorStop(1, '#dce7f8');
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.86, 0, 0, Math.PI * 2);
        ctx.fillStyle = face;
        ctx.fill();
        ctx.strokeStyle = 'rgba(11, 42, 143, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Precision center score groove
        ctx.beginPath();
        ctx.moveTo(-r * 0.72, 0);
        ctx.lineTo(r * 0.72, 0);
        ctx.strokeStyle = '#b4c7e8';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (idx === 1) {
        // 002: Two-piece Hard Capsule (Navy & White)
        ctx.rotate(-0.48 + Math.sin(t * 0.7) * 0.12);
        const len = w * 0.34;
        const rad = w * 0.105;

        // Left half (Cobalt Navy)
        const leftGrad = ctx.createLinearGradient(0, -rad, 0, rad);
        leftGrad.addColorStop(0, '#3a84ff');
        leftGrad.addColorStop(0.45, '#0b5cff');
        leftGrad.addColorStop(1, '#08278c');
        ctx.beginPath();
        ctx.roundRect(-len / 2, -rad, len * 0.56, rad * 2, [rad, 4, 4, rad]);
        ctx.fillStyle = leftGrad;
        ctx.fill();

        // Right half (Clinical White)
        const rightGrad = ctx.createLinearGradient(0, -rad, 0, rad);
        rightGrad.addColorStop(0, '#ffffff');
        rightGrad.addColorStop(0.6, '#eef4fc');
        rightGrad.addColorStop(1, '#c8d7f0');
        ctx.beginPath();
        ctx.roundRect(0, -rad * 0.94, len / 2, rad * 1.88, [0, rad, rad, 0]);
        ctx.fillStyle = rightGrad;
        ctx.fill();

        // Specular highlight strip
        ctx.beginPath();
        ctx.roundRect(-len * 0.4, -rad * 0.55, len * 0.8, rad * 0.25, 99);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.fill();
      } else if (idx === 2) {
        // 003: Translucent Electric Blue Soft Gel Capsule
        ctx.rotate(0.32 + Math.cos(t * 0.7) * 0.14);
        const rx = w * 0.24;
        const ry = w * 0.135;

        const gel = ctx.createRadialGradient(-rx * 0.25, -ry * 0.3, ry * 0.12, 0, 0, rx);
        gel.addColorStop(0, '#96d0ff');
        gel.addColorStop(0.4, '#0b6cff');
        gel.addColorStop(0.85, '#072a9e');
        gel.addColorStop(1, '#041457');
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = gel;
        ctx.fill();

        // Liquid interior caustic glow
        ctx.beginPath();
        ctx.ellipse(-rx * 0.28, -ry * 0.32, rx * 0.38, ry * 0.22, -0.15, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.fill();
      } else if (idx === 3) {
        // 004: Topical Cream Tube
        ctx.rotate(-0.22 + Math.sin(t * 0.6) * 0.08);
        const tw = w * 0.16;
        const th = h * 0.46;

        // Tube body
        const tubeGrad = ctx.createLinearGradient(-tw / 2, 0, tw / 2, 0);
        tubeGrad.addColorStop(0, '#dce7f7');
        tubeGrad.addColorStop(0.35, '#ffffff');
        tubeGrad.addColorStop(1, '#c3d5f0');
        ctx.beginPath();
        ctx.moveTo(-tw * 0.62, -th * 0.48);
        ctx.lineTo(tw * 0.62, -th * 0.48);
        ctx.lineTo(tw * 0.44, th * 0.32);
        ctx.lineTo(-tw * 0.44, th * 0.32);
        ctx.closePath();
        ctx.fillStyle = tubeGrad;
        ctx.fill();

        // Cobalt band
        ctx.fillStyle = '#0b5cff';
        ctx.fillRect(-tw * 0.48, -th * 0.14, tw * 0.96, th * 0.18);

        // Ribbed cap
        ctx.fillStyle = '#0b2a8f';
        ctx.beginPath();
        ctx.roundRect(-tw * 0.24, th * 0.32, tw * 0.48, th * 0.16, 3);
        ctx.fill();
      } else {
        // 005: Amber / Cobalt Calibrated Liquid Bottle
        ctx.rotate(Math.sin(t * 0.6) * 0.06);
        const bw = w * 0.23;
        const bh = h * 0.42;

        const bottle = ctx.createLinearGradient(-bw / 2, 0, bw / 2, 0);
        bottle.addColorStop(0, '#09247a');
        bottle.addColorStop(0.35, '#0b5cff');
        bottle.addColorStop(1, '#061652');
        ctx.beginPath();
        ctx.roundRect(-bw / 2, -bh * 0.22, bw, bh * 0.72, 14);
        ctx.fillStyle = bottle;
        ctx.fill();

        // White clinical label
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-bw * 0.44, -bh * 0.04, bw * 0.88, bh * 0.38);
        ctx.fillStyle = '#0b2a8f';
        ctx.fillRect(-bw * 0.32, bh * 0.06, bw * 0.5, 4);
        ctx.fillStyle = '#0b5cff';
        ctx.fillRect(-bw * 0.32, bh * 0.15, bw * 0.34, 3);

        // Neck + tamper cap
        ctx.fillStyle = '#e5eef9';
        ctx.beginPath();
        ctx.roundRect(-bw * 0.22, -bh * 0.44, bw * 0.44, bh * 0.22, 4);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="dosage-canvas" aria-hidden="true" />;
}
