"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import { buttonClass } from "./Button";
import { ButtonContent } from "./ButtonContent";
import styles from "./Splash.module.css";

/** Thông số chỉnh nhanh. Độ dài tính theo khung rộng 1440, thời gian tính bằng giây. */
const MOTION = {
  phrase: "21design.studio",
  repeat: 9,
  growth: 1.15,
  /** Khoảng nghỉ giữa hai lần lặp, tính theo cỡ chữ. Ngôi sao nằm giữa khoảng này. */
  gap: 2.2,
  /** Thời gian quay hết một vòng. Các vòng cùng tốc độ, xen kẽ ngược chiều nhau. */
  turn: 150,
  /** Thời gian mỗi vòng chữ trôi vào tâm thêm một nấc. */
  fall: 36,
  symbol: 332,
  /** Bán kính vòng sáng ôm quanh biểu tượng. */
  halo: 232,
  drift: 16,
  intro: 1.5,
  exit: 1.15,
};

/** Đĩa bụi sáng quay quanh biểu tượng. Độ dài tính theo bán kính vòng sáng. */
const DUST = {
  count: 8000,
  countSmall: 3600,
  inner: 1.16,
  outer: 3.1,
  /** Độ dẹt của đĩa và góc nghiêng so với phương ngang. */
  flat: 0.4,
  roll: -0.26,
  /** Thời gian hạt ở mép trong bay hết một vòng; càng xa càng chậm. */
  turn: 26,
};

type Ring = { sprite: HTMLCanvasElement; base: number; radius: number; width: number; height: number };
type Speck = { r: number; angle: number; speed: number; light: number; size: number; lift: number };

/** Vẽ sẵn một đoạn vòng (một lần chữ và ngôi sao) để mỗi khung hình chỉ cần dán và xoay. */
function drawArc(radius: number, scale: number, color: string, family: string): Ring | null {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const letters = [...MOTION.phrase];
  // Font tự đổi độ rộng chữ theo cỡ (opsz), nên đo lại vài lần ở đúng cỡ sẽ vẽ.
  let size = radius * 0.1;
  for (let pass = 0; pass < 4; pass++) {
    ctx.font = `700 ${size}px ${family}`;
    size = (2 * Math.PI * radius) / (MOTION.repeat * (ctx.measureText(MOTION.phrase).width / size + MOTION.gap));
  }
  const step = (2 * Math.PI) / MOTION.repeat;
  const outer = radius + size * 1.1;
  const width = 2 * Math.sin(step / 2) * outer + size;
  const height = outer - Math.cos(step / 2) * (radius - size * 0.4);
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  ctx.scale(scale, scale);
  ctx.translate(width / 2, outer);
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px ${family}`;
  ctx.textAlign = "center";

  const place = (angle: number, paint: () => void) => {
    ctx.save();
    ctx.rotate(angle);
    ctx.translate(0, -radius);
    paint();
    ctx.restore();
  };
  const start = -ctx.measureText(MOTION.phrase).width / 2;
  letters.forEach((letter, i) => {
    // Đo cả cụm đứng trước để giữ đúng khoảng cách giữa từng cặp chữ.
    const end = ctx.measureText(letters.slice(0, i + 1).join("")).width;
    place((start + end - ctx.measureText(letter).width / 2) / radius, () => ctx.fillText(letter, 0, 0));
  });
  // Nửa khoảng nghỉ nằm ở mỗi đầu đoạn; ngôi sao đặt ở mép, đúng giữa khoảng.
  const star = size * 0.34;
  place(step / 2, () => {
    ctx.translate(0, -size * 0.27);
    ctx.beginPath();
    ctx.moveTo(0, -star);
    ctx.quadraticCurveTo(0, 0, star, 0);
    ctx.quadraticCurveTo(0, 0, 0, star);
    ctx.quadraticCurveTo(0, 0, -star, 0);
    ctx.quadraticCurveTo(0, 0, 0, -star);
    ctx.fill();
  });
  return { sprite: canvas, base: radius, radius: outer, width, height };
}

/** Hạt dày ở mép trong, thưa dần ra ngoài. */
function makeDust(count: number): Speck[] {
  return Array.from({ length: count }, () => {
    const r = DUST.inner + (DUST.outer - DUST.inner) * Math.random() ** 2;
    const k = Math.random();
    return {
      r,
      angle: Math.random() * 2 * Math.PI,
      speed: ((2 * Math.PI) / DUST.turn) * (DUST.inner / r) ** 1.5,
      light: (0.42 + 1.1 * k ** 3) * (DUST.inner / r) ** 0.7 * Math.min((DUST.outer - r) * 1.5, 1),
      size: 1 + 1.3 * k ** 4,
      lift: (Math.random() + Math.random() - 1) * 0.07 * r,
    };
  });
}

/** Vẽ sẵn vòng sáng, quầng và hai vệt lóe ở nơi đĩa bụi chạm vòng. */
function drawHalo(radius: number, scale: number, color: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const half = radius * 2;
  canvas.width = canvas.height = Math.max(Math.ceil(half * 2 * scale), 1);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const tint = (alpha: number) => `color-mix(in srgb, ${color} ${alpha * 100}%, transparent)`;
  ctx.scale(scale, scale);
  ctx.translate(half, half);
  const glow = ctx.createRadialGradient(0, 0, radius * 0.98, 0, 0, radius * 1.55);
  glow.addColorStop(0, tint(0.3));
  glow.addColorStop(0.12, tint(0.13));
  glow.addColorStop(0.45, tint(0.04));
  glow.addColorStop(1, tint(0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.55, 0, 2 * Math.PI);
  ctx.arc(0, 0, radius * 0.98, 0, 2 * Math.PI, true);
  ctx.fill();
  ctx.rotate(DUST.roll);
  // Một bên sáng hơn vì bụi bên đó đang bay về phía người xem.
  const light = ctx.createLinearGradient(-radius, 0, radius, 0);
  light.addColorStop(0, tint(1));
  light.addColorStop(1, tint(0.55));
  ctx.strokeStyle = light;
  ctx.lineWidth = radius * 0.016;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, 2 * Math.PI);
  ctx.stroke();
  for (const [side, power] of [[-1, 0.95], [1, 0.6]]) {
    ctx.save();
    ctx.translate(side * radius * 1.07, 0);
    ctx.scale(1, 0.62);
    const flare = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.42);
    flare.addColorStop(0, tint(power));
    flare.addColorStop(0.16, tint(power * 0.5));
    flare.addColorStop(0.5, tint(power * 0.12));
    flare.addColorStop(1, tint(0));
    ctx.fillStyle = flare;
    ctx.fillRect(-radius / 2, -radius / 2, radius, radius);
    ctx.restore();
  }
  return canvas;
}

/**
 * Màn mở đầu: biểu tượng 21 nằm giữa một vòng sáng có bụi bay quanh, chữ 21design.studio cong và trôi chậm vào tâm, phủ kín trang cho tới khi khách bấm vào.
 * `fade`: hiện dần lên trên trang đang xem, dùng khi khách bấm logo để quay lại.
 * `onEnter` chạy lúc bắt đầu mở ra (trang bên dưới diễn phần mở màn), `onDone` khi màn này đã tan hết.
 */
export function Splash({ label, fade = false, onEnter, onDone }: { label: string; fade?: boolean; onEnter: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leave = useRef(() => {});
  const [leaving, setLeaving] = useState(false);
  const callbacks = useRef({ onEnter, onDone });
  callbacks.current = { onEnter, onDone };

  useEffect(() => {
    const node = root.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!node || !canvas) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(node);
    const ink = css.getPropertyValue("--text-primary").trim();
    const ground = css.getPropertyValue("--bg-canvas").trim();
    const family = css.getPropertyValue("--font-display").trim();

    let sprites: Ring[] = [];
    let rings = 0, first = 1, halo = 1;
    let glow: HTMLCanvasElement | null = null;
    let dust: Speck[] = [];
    let width = 0, height = 0, unit = 1, ratio = 1;
    let frame = 0, last = 0, clock = 0, gone = -1, cancelled = false;
    // Máy yếu: bậc 1 bớt hạt và độ phân giải, bậc 2 dừng ở hình tĩnh.
    let level = 0, frames = 0, spent = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const measure = () => {
      ratio = Math.min(devicePixelRatio || 1, level ? 1 : 2);
      width = node.clientWidth;
      height = node.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      unit = (node.querySelector("img")?.offsetWidth ?? MOTION.symbol) / MOTION.symbol;
      halo = MOTION.halo * unit;
      first = halo * 1.12;
      const reach = Math.hypot(width, height) / 2 + MOTION.drift * 2;
      rings = Math.ceil(Math.log(reach / first) / Math.log(MOTION.growth)) + 1;
      // Các vòng cùng một hình, chỉ khác cỡ, nên vài cỡ vẽ sẵn là đủ dùng cho mọi vòng.
      sprites = [];
      for (let radius = first * 1.5; ; radius *= 1.5) {
        const ring = drawArc(radius, ratio, ink, family);
        if (ring) sprites.push(ring);
        if (!ring || radius > reach * MOTION.growth) break;
      }
      glow = drawHalo(halo, ratio, ink);
      const count = width < 768 ? DUST.countSmall : DUST.count;
      const want = Math.round(level ? count / 3 : count);
      dust = dust.length > want ? dust.slice(0, want) : dust.concat(makeDust(want - dust.length));
    };

    /** Vẽ nửa đĩa phía sau (bị bẻ cong vòng lên trên) hoặc nửa phía trước. */
    const drawDust = (front: boolean, scale: number, show: number) => {
      if (!ctx) return;
      const cos = Math.cos(DUST.roll), sin = Math.sin(DUST.roll);
      const cx = canvas.width / 2, cy = canvas.height / 2, size = halo * scale;
      const time = calm ? 0 : clock;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = ink;
      for (const speck of dust) {
        const angle = speck.angle - speck.speed * time;
        const depth = Math.sin(angle);
        if (depth > 0 !== front) continue;
        let x = Math.cos(angle) * speck.r;
        let y = depth * speck.r * DUST.flat + speck.lift;
        const side = x / speck.r;
        if (!front) {
          const far = Math.hypot(x, y) || 0.001;
          const bend = (far + Math.sqrt(far * far + 3.4 * Math.sqrt(-depth))) / 2 / far;
          x *= bend;
          y *= bend;
        }
        // Hạt bay ngang trước biểu tượng thì tắt dần để không làm rối.
        const room = front ? Math.min(Math.max((Math.hypot(x, y) - 0.78) * 7, 0), 1) : 1;
        const alpha = speck.light * (1 - 0.45 * side) * show * room;
        if (alpha < 0.03) continue;
        ctx.globalAlpha = Math.min(alpha, 1);
        const dot = speck.size * ratio * (width < 768 ? 0.85 : 1);
        ctx.fillRect(cx + (x * cos - y * sin) * size, cy + (x * sin + y * cos) * size, dot, dot);
      }
    };

    const draw = (now: number) => {
      const passed = now - (last || now);
      const delta = Math.min(passed / 1000, 0.05);
      last = now;
      // Sau phần mở màn, đo tốc độ thật rồi giảm bậc nếu máy không theo kịp.
      if (!calm && level < 2 && gone < 0 && clock > 0.6 && passed < 400) {
        frames += 1;
        spent += passed;
        if (frames >= 30 || spent > 1500) {
          const pace = spent / frames;
          frames = 0;
          spent = 0;
          if (pace > (level ? 45 : 26)) { level += 1; if (level === 1) measure(); }
        }
      }
      const still = calm || level === 2;
      clock += delta;
      if (gone >= 0) gone += delta;
      const out = gone < 0 ? 0 : Math.min(gone / (still ? 0.4 : MOTION.exit), 1);
      if (!ctx || out >= 1) {
        cancelled = true;
        callbacks.current.onDone();
        return;
      }
      if (!still || gone >= 0 || clock < 3) frame = requestAnimationFrame(draw);

      const follow = 1 - Math.exp(-delta * 4);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = ground;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Lúc vào trang, các vòng chữ lao về phía người xem.
      const rush = still ? 1 : 1 + 2.6 * out * out * out + 0.5 * out;
      const slide = calm ? 0 : clock / MOTION.fall;
      for (let k = 0; k < rings; k++) {
        // Vòng trôi vào tâm; tới sát vòng sáng thì mờ hẳn và quay lại từ ngoài cùng.
        const turn = Math.floor((k - slide) / rings);
        const place = k - slide - turn * rings;
        const radius = first * MOTION.growth ** place;
        const p = calm ? 1 : Math.min(Math.max((clock - 0.25 - place * 0.07) / MOTION.intro, 0), 1);
        const settle = 1 - (1 - p) ** 4;
        const near = Math.min(Math.max((radius / halo - 1.22) / 0.75, 0), 1);
        const alpha = Math.min(p * 2.5, 1) * near * 0.92 * Math.min(rings - place, 1);
        if (alpha < 0.01) continue;
        const ring = sprites.find((item) => item.base >= radius) ?? sprites[sprites.length - 1];
        if (!ring?.sprite.width || !ring.sprite.height) continue;
        const id = k - turn * rings;
        const spin = calm ? 0 : (id % 2 ? 1 : -1) * ((clock * 2 * Math.PI) / MOTION.turn - (1 - settle) * 0.7);
        const depth = place / rings;
        const scale = (radius / ring.base) * ratio * rush * (0.72 + 0.28 * settle);
        const cx = (width / 2 - pointer.x * MOTION.drift * depth) * ratio;
        const cy = (height / 2 - pointer.y * MOTION.drift * depth) * ratio;
        ctx.globalAlpha = alpha;
        for (let copy = 0; copy < MOTION.repeat; copy++) {
          const angle = spin + id * 0.31 + (copy / MOTION.repeat) * 2 * Math.PI;
          const c = Math.cos(angle) * scale, s = Math.sin(angle) * scale;
          ctx.setTransform(c, s, -s, c, cx, cy);
          ctx.drawImage(ring.sprite, -ring.width / 2, -ring.radius, ring.width, ring.height);
        }
      }

      // Vòng sáng mở ra từ biểu tượng, bụi hiện theo sau.
      const wake = calm ? 1 : Math.min(Math.max((clock - 0.15) / 1.6, 0), 1);
      const show = 1 - (1 - wake) ** 3;
      const zoom = ratio * rush * (0.8 + 0.2 * show);
      // Quầng sáng dẹt của cả đĩa bụi.
      ctx.setTransform(zoom, 0, 0, zoom, canvas.width / 2, canvas.height / 2);
      ctx.rotate(DUST.roll);
      ctx.scale(1, DUST.flat + 0.12);
      const haze = ctx.createRadialGradient(-halo * 0.25, 0, halo * 0.9, 0, 0, halo * 2.5);
      haze.addColorStop(0, `color-mix(in srgb, ${ink} 34%, transparent)`);
      haze.addColorStop(0.35, `color-mix(in srgb, ${ink} 12%, transparent)`);
      haze.addColorStop(1, `color-mix(in srgb, ${ink} 0%, transparent)`);
      ctx.globalAlpha = show;
      ctx.fillStyle = haze;
      ctx.beginPath();
      ctx.arc(0, 0, halo * 2.5, 0, 2 * Math.PI);
      ctx.fill();
      drawDust(false, zoom, show);
      ctx.setTransform(zoom, 0, 0, zoom, canvas.width / 2, canvas.height / 2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.arc(0, 0, halo, 0, 2 * Math.PI);
      ctx.fill();
      if (glow) {
        ctx.globalAlpha = show;
        ctx.drawImage(glow, -halo * 2, -halo * 2, halo * 4, halo * 4);
      }
      drawDust(true, zoom, show);

      if (gone < 0) return;
      if (still) { canvas.style.opacity = String(1 - out); return; }
      // Một ống kính mép mềm mở từ giữa ra, lộ trang Home bên dưới.
      const late = Math.max((out - 0.22) / 0.78, 0);
      const open = late * late * (3 - 2 * late);
      const radius = open * Math.hypot(width, height) * 0.75 * ratio;
      if (radius < 1) return;
      ctx.setTransform(1, 0, 0, 1, canvas.width / 2, canvas.height / 2);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "destination-out";
      const hole = ctx.createRadialGradient(0, 0, radius * 0.55, 0, 0, radius);
      hole.addColorStop(0, "#000");
      hole.addColorStop(1, "transparent");
      ctx.fillStyle = hole;
      ctx.fillRect(-canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
    };

    const paint = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };
    const resize = () => { if (gone < 0) { measure(); if (calm || level === 2) paint(); } };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || calm) return;
      pointer.tx = (event.clientX / width) * 2 - 1;
      pointer.ty = (event.clientY / height) * 2 - 1;
    };

    leave.current = () => {
      if (gone >= 0 || cancelled) return;
      gone = 0;
      last = 0;
      node.style.background = "none";
      setLeaving(true);
      callbacks.current.onEnter();
      paint();
    };

    const begin = () => {
      if (cancelled) return;
      measure();
      node.setAttribute("data-ready", "");
      paint();
    };
    Promise.race([
      document.fonts.load(`700 40px ${family}`, MOTION.phrase),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]).then(begin, begin);

    const key = (event: KeyboardEvent) => {
      if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      leave.current();
    };
    addEventListener("keydown", key);
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      removeEventListener("keydown", key);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={root} className={`dark ${styles.splash}`} data-fade={fade ? "" : undefined} data-leaving={leaving ? "" : undefined} onClick={() => leave.current()}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <img className={styles.symbol} src={asset("/images/symbol-light.svg")} alt="21design.studio" width={332} height={332} />
      <button type="button" className={buttonClass("secondary", styles.enter)}>
        <ButtonContent label={label} arrow />
      </button>
      <noscript><style>{`.${styles.splash}{display:none!important}`}</style></noscript>
    </div>
  );
}
