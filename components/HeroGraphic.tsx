"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import styles from "./HeroGraphic.module.css";

/**
 * Biểu tượng 21 "lấy nét" như ống kính máy phim.
 * hero-21-focus.webp chứa cùng một biểu tượng ở 6 mức mờ; shader trộn các mức này theo từng điểm.
 * Trạng thái nghỉ khớp với hình tĩnh trong Figma (hero-21.webp), hình này cũng là bản dự phòng.
 */

/** Thông số chỉnh nhanh, đơn vị là giây và px ở khung 1440. */
const MOTION = {
  introDelay: 0.15,
  intro: 2.4,
  introBlur: 32,
  breath: 9,
  lensRadius: 190,
  grainFps: 10,
};

const WIDTH = 598;
const HEIGHT = 589;

const VERTEX = `attribute vec2 p; varying vec2 uv; void main(){ uv = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D atlas;
uniform float extra, sway, lens, lensRadius, seed, fade;
uniform vec2 pointer;
const vec2 SIZE = vec2(${WIDTH}.0, ${HEIGHT}.0);

float level(vec2 q, float i) {
  q = clamp(q, vec2(0.002), vec2(0.998));
  return texture2D(atlas, (q + vec2(mod(i, 3.0), floor(i / 3.0))) / vec2(3.0, 2.0)).r;
}
float sigmaOf(float i) {
  return i < 0.5 ? 0.0 : i < 1.5 ? 4.0 : i < 2.5 ? 9.0 : i < 3.5 ? 16.0 : i < 4.5 ? 23.0 : 32.0;
}
vec2 hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}
void main() {
  vec2 px = uv * SIZE;

  // Trục mờ dần lấy từ Figma: nét ở góc trên phải, mờ nhất ở góc dưới trái.
  vec2 s = (px - 90.0) / 418.0;
  vec2 a = vec2(0.7907, 0.0502);
  vec2 d = vec2(-0.5718, 0.8362);
  float c = cos(sway), n = sin(sway);
  vec2 axis = mat2(c, n, -n, c) * d;
  vec2 mid = a + d * 0.5;
  float t = clamp(dot(s - mid, axis) / dot(axis, axis) + 0.5, 0.0, 1.0);

  // Vùng quanh con trỏ được lấy nét.
  float near = 1.0 - smoothstep(0.25, 1.0, distance(px, pointer) / lensRadius);
  float sigma = max(24.0 * t * (1.0 - lens * near), 0.0) + extra;
  sigma = min(sqrt(sigma * sigma + 4.0), 31.9);

  // Hạt phim: xê dịch điểm lấy mẫu, giống hiệu ứng Texture trong Figma.
  vec2 grain = (hash(floor(px / 1.1) + seed) - 0.5) * 8.0;
  vec2 q = (px + grain) / SIZE;

  float i = sigma < 4.0 ? 0.0 : sigma < 9.0 ? 1.0 : sigma < 16.0 ? 2.0 : sigma < 23.0 ? 3.0 : 4.0;
  float lo = sigmaOf(i), hi = sigmaOf(i + 1.0);
  float m = mix(level(q, i), level(q, i + 1.0), (sigma * sigma - lo * lo) / (hi * hi - lo * lo));
  float alpha = m * fade;
  gl_FragColor = vec4(vec3(0.7529, 0.3137, 0.1647) * alpha, alpha);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function HeroGraphic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"waiting" | "live" | "still">("waiting");

  useEffect(() => {
    const canvas = canvasRef.current;
    const wide = window.matchMedia("(min-width: 1280px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || calm.matches) {
      setMode("still");
      return;
    }

    let stop: (() => void) | undefined;
    let cancelled = false;

    const start = () => {
      if (stop || !wide.matches) return;
      const image = new Image();
      stop = () => { image.onload = null; };
      image.onerror = () => setMode("still");
      image.onload = () => {
        if (cancelled) return;
        try {
          stop = run(canvas, image, () => setMode("live"), () => setMode("still"));
        } catch {
          setMode("still");
        }
      };
      image.src = asset("/images/hero-21-focus.webp");
    };

    start();
    wide.addEventListener("change", start);
    return () => {
      cancelled = true;
      wide.removeEventListener("change", start);
      stop?.();
    };
  }, []);

  return (
    <div className={styles.graphic} data-mode={mode} aria-hidden="true">
      <img className={styles.still} src={asset("/images/hero-21.webp")} alt="" width={538} height={529} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}

function run(canvas: HTMLCanvasElement, image: HTMLImageElement, onReady: () => void, onLost: () => void) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  const program = gl && createProgram(gl);
  if (!gl || !program) throw new Error("webgl");

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  // Vẽ theo cỡ hiển thị thật (CSS có thể phóng to) để hạt phim không bị nhòe.
  canvas.width = Math.round((canvas.offsetWidth || WIDTH) * ratio);
  canvas.height = Math.round((canvas.offsetHeight || HEIGHT) * ratio);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    extra: uniform("extra"), sway: uniform("sway"), lens: uniform("lens"), lensRadius: uniform("lensRadius"),
    seed: uniform("seed"), fade: uniform("fade"), pointer: uniform("pointer"),
  };

  const pointer = { x: WIDTH / 2, y: HEIGHT / 2, tx: WIDTH / 2, ty: HEIGHT / 2, lens: 0, active: false };
  let frame = 0;
  let last = 0;
  let clock = 0;
  let visible = true;

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const delta = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    clock += delta;

    const progress = Math.min(Math.max((clock - MOTION.introDelay) / MOTION.intro, 0), 1);
    const remaining = Math.pow(1 - progress, 3);
    const settled = progress * progress;
    const wave = Math.sin(((clock - MOTION.introDelay) / MOTION.breath) * Math.PI * 2);

    const follow = 1 - Math.exp(-delta * 7);
    pointer.x += (pointer.tx - pointer.x) * follow;
    pointer.y += (pointer.ty - pointer.y) * follow;
    pointer.lens += ((pointer.active ? 1 : 0) - pointer.lens) * (1 - Math.exp(-delta * 4));

    gl.uniform1f(u.extra, MOTION.introBlur * remaining + settled * (1 + wave) * 1.2);
    gl.uniform1f(u.sway, settled * wave * 0.3);
    gl.uniform1f(u.lens, pointer.lens * settled);
    gl.uniform1f(u.lensRadius, MOTION.lensRadius);
    gl.uniform1f(u.seed, (Math.floor(clock * MOTION.grainFps) % 97) * 13);
    gl.uniform1f(u.fade, Math.min(clock / 0.7, 1));
    gl.uniform2f(u.pointer, pointer.x, pointer.y);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const play = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible) frame = requestAnimationFrame(draw);
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !visible) return;
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * WIDTH;
    const y = ((event.clientY - box.top) / box.height) * HEIGHT;
    const inside = x > 0 && y > 0 && x < WIDTH && y < HEIGHT;
    if (inside && pointer.lens < 0.05) { pointer.x = x; pointer.y = y; }
    if (inside) { pointer.tx = x; pointer.ty = y; }
    pointer.active = inside;
  };
  const onLeave = () => { pointer.active = false; };
  const onContextLost = () => { cancelAnimationFrame(frame); onLost(); };

  // Ngừng vẽ khi hero đã cuộn khỏi màn hình.
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; play(); });
  observer.observe(canvas);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("webglcontextlost", onContextLost);
  onReady();
  play();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    canvas.removeEventListener("webglcontextlost", onContextLost);
  };
}
