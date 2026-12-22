import React, { useEffect, useRef } from 'react';

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Shared 2D Simplex Noise + FBM GLSL chunk for organic pharmaceutical liquid shaders
const NOISE_GLSL = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform float u_progress;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * snoise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}
`;

const OCEAN_FRAG_SRC = `${NOISE_GLSL}
void main() {
  float aspect = u_res.x / max(1.0, u_res.y);
  vec2 uv = v_uv;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

  // Smoothly rise from below viewport (progress 0.01 -> 0.34)
  float rise = smoothstep(0.01, 0.34, u_progress);
  if (rise <= 0.001) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Multi-layered fluid distortion for the ocean body and surface wave
  float t = u_time * 0.28;
  float waveN = snoise(vec2(uv.x * 2.2 + t * 0.45 + u_progress * 1.4, t * 0.25)) * 0.045
              + snoise(vec2(uv.x * 4.8 - t * 0.6, t * 0.4)) * 0.016;

  // Crest Y in WebGL UV space (0 = bottom, 1 = top)
  float crestY = mix(-0.14, 1.18, rise) + waveN;

  // Distance below crest (positive = inside ocean, negative = above in hero air)
  float depth = crestY - uv.y;

  // Soft translucent optical skirt right at the wave crest
  float alpha = smoothstep(-0.025, 0.035, depth);
  if (alpha <= 0.002) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Deep volumetric caustics inside the blue ocean
  vec2 q = vec2(
    fbm(p * 1.35 + vec2(t * 0.35, -t * 0.22 + u_progress * 1.8)),
    fbm(p * 1.45 + vec2(-t * 0.28, t * 0.31 + 2.4))
  );
  float caustic = fbm(p * 1.9 + q * 1.35 + vec2(0.0, u_progress * 1.2));
  float bloom = smoothstep(-0.35, 0.65, caustic);

  vec3 deepNavy = vec3(0.000, 0.086, 0.392);   // #001664
  vec3 royalBlue = vec3(0.027, 0.188, 0.659);  // #0730a8
  vec3 cobalt = vec3(0.043, 0.361, 1.000);     // #0b5cff
  vec3 cyanGlow = vec3(0.320, 0.680, 1.000);

  vec3 col = mix(deepNavy, royalBlue, smoothstep(1.0, 0.2, uv.y));
  col = mix(col, cobalt, bloom * 0.72 + (1.0 - uv.y) * 0.22);

  // Subtle subsurface cyan glow concentrated toward bottom-center like studio ocean light
  float centerBloom = exp(-dot(p - vec2(0.0, 0.22), p - vec2(0.0, 0.22)) * 2.2);
  col += cyanGlow * (centerBloom * 0.16 * (0.6 + 0.4 * bloom));

  // Optical Fresnel / meniscus rim along the rising wave crest (only while crossing screen)
  float crestMask = 1.0 - smoothstep(0.95, 1.0, rise);
  float rim = exp(-abs(depth) * 65.0) * crestMask;
  float innerGlow = exp(-max(0.0, depth) * 14.0) * 0.38 * crestMask;
  col += vec3(0.62, 0.84, 1.0) * (rim * 0.85 + innerGlow);

  // Keep top ~40px of the rising crest slightly translucent so capsule/fingers blend smoothly
  float crestAlpha = mix(0.68, 1.0, smoothstep(0.0, 0.08, depth));
  float finalAlpha = alpha * mix(1.0, crestAlpha, crestMask);

  gl_FragColor = vec4(col * finalAlpha, finalAlpha);
}
`;

const WAVE_CAP_FRAG_SRC = `${NOISE_GLSL}
void main() {
  float t = u_time * 0.3;
  float wave = 0.44
    + sin(v_uv.x * 4.6 + t * 0.7 + 0.5) * 0.19
    + snoise(vec2(v_uv.x * 2.4 - t * 0.35, t * 0.2)) * 0.09;

  // Distance below the wave line into the white section (1 = bottom white, 0 = top blue)
  float d = wave - v_uv.y;

  // Soft feathered transition matching Image 1's blurred cobalt-to-white curve
  float whiteAlpha = smoothstep(-0.09, 0.07, d);
  float blueHalo = exp(-pow((d + 0.025) * 10.5, 2.0)) * 0.45;

  vec3 haloCol = vec3(0.76, 0.85, 1.0);
  vec3 col = mix(haloCol, vec3(1.0), whiteAlpha);
  float outAlpha = clamp(whiteAlpha + blueHalo, 0.0, 1.0);

  gl_FragColor = vec4(col * outAlpha, outAlpha);
}
`;

const REVEAL_FRAG_SRC = `${NOISE_GLSL}
void main() {
  float aspect = u_res.x / max(1.0, u_res.y);
  vec2 p = vec2((v_uv.x - 0.5) * aspect, v_uv.y - 0.5);
  float t = u_time * 0.22;

  vec2 q = vec2(
    fbm(p * 1.8 + vec2(t * 0.4, -t * 0.3)),
    fbm(p * 1.9 + vec2(-t * 0.32, t * 0.45 + 3.1))
  );
  float f = fbm(p * 2.4 + q * 1.5);
  float ridge = pow(smoothstep(0.05, 0.72, abs(f)), 1.35);

  vec3 abyss = vec3(0.016, 0.051, 0.188);
  vec3 mid = vec3(0.035, 0.169, 0.620);
  vec3 glow = vec3(0.080, 0.420, 1.000);

  vec3 col = mix(abyss, mid, smoothstep(-0.4, 0.45, f));
  col = mix(col, glow, ridge * 0.55);

  // Subtle caustic highlights
  float spec = pow(max(0.0, f + 0.25), 3.0) * 0.35;
  col += vec3(0.45, 0.75, 1.0) * spec;

  gl_FragColor = vec4(col, 1.0);
}
`;

function initQuadShader(canvas, fragSrc, getProgress) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
  });
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uProgress = gl.getUniformLocation(prog, 'u_progress');

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  resize();
  window.addEventListener('resize', resize);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(canvas);

  let rafId = 0;
  const start = performance.now();

  const render = (now) => {
    const t = (now - start) * 0.001;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uProgress, getProgress ? getProgress() : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    rafId = requestAnimationFrame(render);
  };

  rafId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    if (ro) ro.disconnect();
    gl.deleteBuffer(buf);
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
}

export function OceanShaderCanvas({ progressRef, progress = 0 }) {
  const canvasRef = useRef(null);
  const localRef = useRef(progress);

  useEffect(() => {
    localRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const readProgress = () => (progressRef ? progressRef.current : localRef.current);
    const cleanup = initQuadShader(canvas, OCEAN_FRAG_SRC, readProgress);
    if (cleanup) return cleanup;

    // Minimal 2D fallback if WebGL is disabled
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w;
      canvas.height = h;
      const p = readProgress();
      const rise = Math.min(1, Math.max(0, (p - 0.01) / 0.33));
      ctx.clearRect(0, 0, w, h);
      if (rise > 0) {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#001664');
        g.addColorStop(1, '#0b5cff');
        ctx.fillStyle = g;
        ctx.fillRect(0, h * (1 - rise), w, h * rise);
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [progressRef]);

  return <canvas ref={canvasRef} className="ocean-canvas" aria-hidden="true" />;
}

export function PortfolioWaveCap() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const cleanup = initQuadShader(canvas, WAVE_CAP_FRAG_SRC);
    if (cleanup) return cleanup;
    return undefined;
  }, []);

  return <canvas ref={canvasRef} className="range-wave-cap" aria-hidden="true" />;
}

export function RevealLiquidCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const cleanup = initQuadShader(canvas, REVEAL_FRAG_SRC);
    if (cleanup) return cleanup;
    return undefined;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  );
}
