"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import { buttonClass } from "./Button";
import { ButtonContent } from "./ButtonContent";
import styles from "./Splash.module.css";

/** Thông số chỉnh nhanh. Độ dài tính theo khung rộng 1440, thời gian tính bằng giây. */
const MOTION = {
  phrase: "21design.studio",
  repeat: 6,
  firstRadius: 186,
  growth: 1.2,
  rings: 14,
  /** Khoảng nghỉ giữa hai lần lặp, tính theo cỡ chữ. Ngôi sao nằm giữa khoảng này. */
  gap: 2.2,
  /** Thời gian quay hết một vòng. Các vòng cùng tốc độ, xen kẽ ngược chiều nhau. */
  turn: 64,
  symbol: 332,
  drift: 16,
  intro: 1.5,
  exit: 1.15,
};

/** Hạt nhỏ rải phía sau chữ, hạt lớn tỏa sáng ở phía trước. Tất cả trôi rất chậm quanh tâm và nhấp nháy nhẹ. */
const SPARKS = { count: 1300, countSmall: 560, turn: 240, glow: 0.09 };

type Spark = { reach: number; angle: number; speed: number; light: number; size: number; phase: number; beat: number; glow: boolean };

type Ring = { sprite: HTMLCanvasElement; radius: number; width: number; height: number };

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
  return { sprite: canvas, radius: outer, width, height };
}

function makeSparks(count: number): Spark[] {
  return Array.from({ length: count }, () => {
    const k = Math.random();
    const glow = Math.random() < SPARKS.glow;
    return {
      reach: 0.16 + 0.84 * Math.random(),
      angle: Math.random() * 2 * Math.PI,
      speed: ((2 * Math.PI) / SPARKS.turn) * (0.6 + Math.random() * 0.8),
      light: glow ? 1 : 0.4 + 0.6 * k * k,
      size: glow ? 1.8 + 1.9 * k * k : 1.1 + 1.1 * k * k,
      phase: Math.random() * 2 * Math.PI,
      beat: (2 * Math.PI) / (3 + Math.random() * 5),
      glow,
    };
  });
}

/** Một đốm sáng mềm vẽ sẵn, dùng chung cho các hạt lớn. */
function drawGlow(color: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const tint = (alpha: number) => `color-mix(in srgb, ${color} ${alpha}%, transparent)`;
  const light = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, tint(100));
  light.addColorStop(0.12, tint(85));
  light.addColorStop(0.28, tint(24));
  light.addColorStop(1, tint(0));
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 64, 64);
  return canvas;
}

/**
 * Màn mở đầu: chữ 21design.studio xoay quanh biểu tượng 21, phủ kín trang cho tới khi khách bấm vào.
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

    let rings: Ring[] = [];
    let sparks: Spark[] = [];
    const glow = drawGlow(ink);
    let width = 0, height = 0, unit = 1, ratio = 1;
    let frame = 0, last = 0, clock = 0, gone = -1, cancelled = false;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const measure = () => {
      ratio = Math.min(devicePixelRatio || 1, 2);
      width = node.clientWidth;
      height = node.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      unit = (node.querySelector("img")?.offsetWidth ?? MOTION.symbol) / MOTION.symbol;
      const reach = Math.hypot(width, height) / 2 + MOTION.drift * 2;
      const count = width < 768 ? SPARKS.countSmall : SPARKS.count;
      if (sparks.length !== count) sparks = makeSparks(count);
      rings = [];
      for (let i = 0; i < MOTION.rings; i++) {
        const radius = MOTION.firstRadius * MOTION.growth ** i * unit;
        if (radius > reach) break;
        const ring = drawArc(radius, ratio, ink, family);
        if (ring) rings.push(ring);
      }
    };

    const draw = (now: number) => {
      const delta = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      clock += delta;
      if (gone >= 0) gone += delta;
      const out = gone < 0 ? 0 : Math.min(gone / (calm ? 0.4 : MOTION.exit), 1);
      if (!ctx || out >= 1) {
        cancelled = true;
        callbacks.current.onDone();
        return;
      }
      if (!calm || gone >= 0) frame = requestAnimationFrame(draw);

      const follow = 1 - Math.exp(-delta * 4);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = ground;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Lúc vào trang, các vòng chữ lao về phía người xem.
      const rush = calm ? 1 : 1 + 2.6 * out * out * out + 0.5 * out;
      // Hạt nằm sau chữ, xa gần khác nhau nên lúc vào trang chúng lướt qua người xem.
      const appear = calm ? 1 : Math.min(clock / 2, 1);
      const spread = (Math.hypot(width, height) / 2) * ratio;
      ctx.fillStyle = ink;
      const scatter = (front: boolean) => sparks.forEach((spark) => {
        if (spark.glow !== front) return;
        const angle = spark.angle + (calm ? 0 : spark.speed * clock);
        const far = spark.reach * spread * rush;
        const x = canvas.width / 2 + Math.cos(angle) * far - pointer.x * MOTION.drift * 0.4 * ratio;
        const y = canvas.height / 2 + Math.sin(angle) * far - pointer.y * MOTION.drift * 0.4 * ratio;
        if (x < 0 || y < 0 || x > canvas.width || y > canvas.height) return;
        ctx.globalAlpha = spark.light * appear * (calm ? 0.8 : 0.62 + 0.38 * Math.sin(spark.phase + clock * spark.beat));
        const size = spark.size * ratio;
        if (spark.glow) ctx.drawImage(glow, x - size * 4, y - size * 4, size * 8, size * 8);
        else ctx.fillRect(x, y, size, size);
      });
      scatter(false);

      rings.forEach((ring, i) => {
        const p = calm ? 1 : Math.min(Math.max((clock - 0.25 - i * 0.07) / MOTION.intro, 0), 1);
        const settle = 1 - (1 - p) ** 4;
        const alpha = Math.min(p * 2.5, 1) * Math.max(1 - i * 0.07, 0.4);
        if (!alpha || !ring.sprite.width || !ring.sprite.height) return;
        const way = i % 2 ? 1 : -1; // Vòng trong cùng quay ngược chiều kim đồng hồ.
        const spin = calm ? 0 : way * ((clock * 2 * Math.PI) / MOTION.turn - (1 - settle) * 0.7);
        const depth = (i + 1) / rings.length;
        const scale = ratio * rush * (0.72 + 0.28 * settle);
        const cx = (width / 2 - pointer.x * MOTION.drift * depth) * ratio;
        const cy = (height / 2 - pointer.y * MOTION.drift * depth) * ratio;
        ctx.globalAlpha = alpha;
        for (let copy = 0; copy < MOTION.repeat; copy++) {
          const angle = spin + i * 0.31 + (copy / MOTION.repeat) * 2 * Math.PI;
          const c = Math.cos(angle) * scale, s = Math.sin(angle) * scale;
          ctx.setTransform(c, s, -s, c, cx, cy);
          ctx.drawImage(ring.sprite, -ring.width / 2, -ring.radius, ring.width, ring.height);
        }
      });

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      scatter(true);

      if (gone < 0) return;
      if (calm) { canvas.style.opacity = String(1 - out); return; }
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
    const resize = () => { if (gone < 0) { measure(); if (calm) paint(); } };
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
