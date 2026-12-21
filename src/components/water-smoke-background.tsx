"use client";

import { useEffect, useRef } from "react";

/**
 * Water Smoke Binary background supplied by Muhammad Mushfiq:
 * animated water surface, soft ghost-blue smoke and glowing 0/1
 * digits, with hover/touch ripples. Rendered on a fixed canvas
 * behind all content; pointer events stay on the page itself.
 * Theme follows the site dark/light toggle; reduced motion gets
 * one static frame; WebGL failure falls back to the themed
 * solid background.
 */
const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_pointer_on;
uniform float u_dark;

float hash(vec2 p){
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.55;
  for(int i = 0; i < 5; i++){
    v += a * noise(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.55;
  }
  return v;
}
// Tiny 3x5 digit glyphs for 0 and 1.
float digit(vec2 uv, float one){
  vec2 g = floor(uv * vec2(3.0, 5.0));
  if(g.x < 0.0 || g.x > 2.0 || g.y < 0.0 || g.y > 4.0) return 0.0;
  float on = 0.0;
  if(one > 0.5){
    on = step(abs(g.x - 1.0), 0.1);
    if(g.y > 3.5 && g.x < 0.5) on = 1.0;
    if(g.y < 0.5) on = 1.0;
  } else {
    on = step(0.5, max(step(g.x, 0.5) + step(1.5, g.x),
                       step(g.y, 0.5) + step(3.5, g.y)));
  }
  vec2 cell = fract(uv * vec2(3.0, 5.0));
  float soft = smoothstep(0.05, 0.25, cell.x) * smoothstep(0.95, 0.75, cell.x)
             * smoothstep(0.05, 0.25, cell.y) * smoothstep(0.95, 0.75, cell.y);
  return on * soft;
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 asp = vec2(u_res.x / u_res.y, 1.0);
  vec2 p = uv * asp;
  float t = u_time * 0.05;

  // Pointer ripple / swirl.
  vec2 mp = u_pointer * asp;
  float md = distance(p, mp);
  float ripple = sin(md * 42.0 - u_time * 3.2) * exp(-md * 5.0) * u_pointer_on;
  vec2 swirl = vec2(-(p.y - mp.y), p.x - mp.x) * exp(-md * 4.0) * 0.35 * u_pointer_on;

  // Water surface.
  float w = fbm(p * 3.0 + vec2(t, -t * 0.7) + swirl + ripple * 0.08);
  float w2 = fbm(p * 6.5 - vec2(t * 1.4, t) + w);
  float caustic = pow(abs(sin((w * 6.0 + w2 * 4.0) * 3.14159)), 6.0);

  // Ghost-blue smoke drifting upward.
  float smoke = fbm(vec2(p.x * 1.6, p.y * 1.1 - u_time * 0.018) + w * 0.9);
  smoke = smoothstep(0.42, 0.95, smoke);

  vec3 lightBase = mix(vec3(0.93, 0.97, 1.0), vec3(0.78, 0.89, 0.99), w);
  vec3 darkBase = mix(vec3(0.012, 0.05, 0.11), vec3(0.02, 0.13, 0.26), w);
  vec3 col = mix(lightBase, darkBase, u_dark);
  col += mix(vec3(0.25, 0.5, 0.85), vec3(0.1, 0.45, 0.95), u_dark) * caustic * mix(0.10, 0.35, u_dark);
  col = mix(col, mix(vec3(0.75, 0.86, 0.98), vec3(0.16, 0.38, 0.68), u_dark),
            smoke * mix(0.35, 0.5, u_dark));

  // Floating binary digits in a loose grid, each cell twinkling.
  vec2 grid = vec2(26.0, 26.0 / asp.x);
  vec2 cellId = floor(uv * grid);
  vec2 cellUv = fract(uv * grid);
  float h = hash(cellId);
  float drift = fract(h + u_time * 0.008 * (0.5 + h));
  float twinkle = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (0.6 + h) + h * 40.0), 2.0);
  float d = digit((cellUv - 0.22) / 0.56, step(0.5, fract(h * 7.31)));
  float digitGlow = d * twinkle * smoothstep(0.0, 0.15, drift) * smoothstep(1.0, 0.85, drift);
  col += mix(vec3(0.1, 0.35, 0.8), vec3(0.35, 0.75, 1.0), u_dark)
       * digitGlow * mix(0.28, 0.75, u_dark);
  col += vec3(0.2, 0.55, 1.0) * abs(ripple) * 0.18;

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function WaterSmokeBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) {
      canvas.style.display = "none";
      return;
    }
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      canvas.style.display = "none";
      return;
    }
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("u_res");
    const uTime = u("u_time");
    const uPointer = u("u_pointer");
    const uPointerOn = u("u_pointer_on");
    const uDark = u("u_dark");

    let dark = document.documentElement.classList.contains("dark") ? 1 : 0;
    let darkTarget = dark;
    const observer = new MutationObserver(() => {
      darkTarget = document.documentElement.classList.contains("dark") ? 1 : 0;
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const pointer = { x: 0.5, y: 0.5, on: 0, target: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / window.innerWidth;
      pointer.y = 1 - e.clientY / window.innerHeight;
      pointer.target = 1;
    };
    const onLeave = () => {
      pointer.target = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;
    const draw = (now: number) => {
      dark += (darkTarget - dark) * 0.06;
      pointer.on += (pointer.target - pointer.on) * 0.08;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduced ? 12 : (now - start) / 1000);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uPointerOn, reduced ? 0 : pointer.on);
      gl.uniform1f(uDark, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && !document.hidden) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onVis = () => {
      if (!document.hidden && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
