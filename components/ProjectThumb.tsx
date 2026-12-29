"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/site";
import styles from "./ProjectThumb.module.css";

/**
 * Ảnh dự án có chuyển động riêng. Lúc nghỉ chỉ hiện ảnh gốc; khi rê chuột vào card
 * thì các lớp tách từ file thiết kế thay chỗ ảnh và chuyển động.
 *
 * Mọi toạ độ tính trên khung 560 × 407 như trong Figma. Biên độ của mọi chuyển động
 * nhân với `--a` (0 khi nghỉ, 1 khi hover), nên lúc nào rời chuột cũng về đúng dáng ban đầu.
 */
const W = 560;
const H = 407;

type Box = [x: number, y: number, width: number, height: number];
type Vars = Record<`--${string}`, string | number>;

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

/** Một mảnh ảnh: phần `box` cắt ra từ ảnh `src` đang nằm ở `frame`. */
function Piece({ src, frame, box = frame, motion, vars, at }: {
  src: string;
  frame: Box;
  box?: Box;
  motion?: string;
  vars?: Vars;
  at?: string;
}) {
  const [fx, fy, fw, fh] = frame;
  const [x, y, w, h] = box;
  const style = {
    left: pct(x, W),
    top: pct(y, H),
    width: pct(w, W),
    height: pct(h, H),
    backgroundImage: `url("${asset(src)}")`,
    backgroundSize: `${pct(fw, w)} ${pct(fh, h)}`,
    backgroundPosition: `${fw === w ? 0 : pct(x - fx, fw - w)} ${fh === h ? 0 : pct(y - fy, fh - h)}`,
    transformOrigin: at,
    ...vars,
  } as CSSProperties;
  return <div className={motion ? `${styles.piece} ${styles[motion]}` : styles.piece} style={style} />;
}

/** Nhóm nhiều mảnh cùng chuyển động; `at` là tâm xoay tính theo toạ độ khung. */
function Group({ at, motion, vars, children }: { at: [number, number]; motion: string; vars?: Vars; children: ReactNode }) {
  const style = { transformOrigin: `${pct(at[0], W)} ${pct(at[1], H)}`, ...vars } as CSSProperties;
  return <div className={`${styles.group} ${styles[motion]}`} style={style}>{children}</div>;
}

const FULL: Box = [0, 0, W, H];
/** Ảnh nền phủ dư ra ngoài mép một chút để không lộ viền mờ. */
const PLATE: Box = [-0.7, -0.7, 561.4, 408.4];

function Crm() {
  const dir = "/images/work/crm";
  const title: Box = [27.29, 207.16, 175, 126.5];
  return (
    <>
      <Piece src={`${dir}/bg.webp`} frame={PLATE} motion="camera" />
      <Piece src={`${dir}/ribbon.webp`} frame={[182.82, 14.87, 323.2, 319.2]} motion="spin" />
      <Group at={[0, 0]} motion="aside">
        <Piece src={`${dir}/title.webp`} frame={title} />
        <Piece src={`${dir}/accent.webp`} frame={title} box={[46, 231, 25, 18]} motion="snap" />
      </Group>
      <Group at={[400, 215]} motion="zoom" vars={{ "--end": 0.04 }}>
        <Group at={[305, 190]} motion="fly" vars={{ "--ix": -85, "--iy": 85, "--ir": -75, "--iry": 60, "--is": 0.6, "--x": -14, "--y": -2, "--r": -5, "--s": 0.13 }}>
          <Piece src={`${dir}/phone-1.webp`} frame={[236.85, 28.64, 136.33, 323.33]} motion="sway" vars={{ "--y": -7, "--time": "3.6s" }} />
        </Group>
        <Group at={[454, 239]} motion="fly" vars={{ "--ix": 85, "--iy": -85, "--ir": 32, "--iry": -24, "--is": 0.6, "--x": 6, "--y": -14, "--r": 5, "--s": 0.16, "--wait": "0.12s" }}>
          <Piece src={`${dir}/phone-2.webp`} frame={[385.92, 77.29, 136, 323.33]} motion="sway" vars={{ "--y": 7, "--time": "3.6s" }} />
        </Group>
      </Group>
    </>
  );
}

/** Cột của ba biểu đồ trên màn dashboard: [x, đỉnh, chiều cao], cùng độ rộng và cách xuất hiện trái sang phải. */
const CHARTS: { width: number; bars: [number, number, number][] }[] = [
  {
    width: 4.6,
    bars: [251, 248.5, 244.5, 240.7, 238.2, 236.8, 235.5, 236, 237.5, 238.5, 236.5, 235.5]
      .map((top, i) => [210.8 + 5.2 * i, top - 0.3, 256.1 - top + 0.3]),
  },
  {
    width: 6.8,
    bars: [13.3, 15.2, 14.6, 19.1, 11.6, 16.5, 18.6]
      .map((h, i) => [295.1 + 8.82 * i, 255.9 - h, h + 0.2]),
  },
  {
    width: 6.9,
    bars: [14.6, 21.9, 17, 26.7, 20.7, 29.2, 23.1, 31.6, 25.5, 34, 24.3, 27.2, 21.9, 28, 19.4, 32.8, 36.5, 26.7]
      .map((h, i) => [213.7 + 7.94 * i, 333.4 - h, h + 0.4]),
  },
];

function ViettelPost() {
  const dir = "/images/work/viettel-post";
  return (
    <>
      <Piece src={`${dir}/bg.webp`} frame={PLATE} motion="camera" />
      <Piece src={`${dir}/logo.webp`} frame={[112, 53, 336, 49]} motion="logo" />
      <Group at={[280, 373]} motion="zoom">
      <Group at={[280, 361.2]} motion="lid">
        <Piece src={`${dir}/lid.webp`} frame={[65, 115, 430, 292]} />
        {CHARTS.map(({ width, bars }, chart) => bars.map(([x, y, h], i) => (
          <Piece
            key={`${chart}-${i}`}
            src={`${dir}/bars.webp`}
            frame={[210, 234, 148, 101]}
            box={[x, y, width, h]}
            motion="grow"
            at="50% 100%"
            vars={{ "--i": (i / bars.length).toFixed(3) }}
          />
        )))}
        <Piece src={`${dir}/lid.webp`} frame={[65, 115, 430, 292]} box={[289.5, 294.5, 30, 11.7]} />
      </Group>
      <Piece src={`${dir}/base.webp`} frame={[39, 128.1, 482, 278.9]} />
      </Group>
    </>
  );
}

function Leadly() {
  const dir = "/images/work/leadly-ai";
  const stars: Box = [25.88, 9.67, 490.42, 397.33];
  const star = (box: Box, i: number) => (
    <Piece key={i} src={`${dir}/stars.webp`} frame={stars} box={box} motion="burst" vars={{ "--dx": 280 - box[0] - box[2] / 2, "--dy": 203 - box[1] - box[3] / 2 }} />
  );
  return (
    <>
      <Piece src={`${dir}/bg.webp`} frame={PLATE} motion="camera" />
      <Piece src={`${dir}/rings.webp`} frame={[25.88, 11.25, 490.42, 395.75]} />
      {([
        [417, 45.5, 60, 60], [75, 161, 25, 25], [62, 318, 35, 35], [328, 58, 27, 25],
        [141, 317, 15, 15], [387, 284, 18, 18], [445, 195.5, 14, 14], [398, 6.5 + 3.2, 16, 12],
        [417, 132, 18, 18], [42.5, 227, 16, 16], [92, 194, 16, 16], [63, 120.5, 14, 14],
      ] as Box[]).map(star)}
      <Piece src={`${dir}/stars.webp`} frame={stars} box={[472, 250.5, 32, 32]} motion="orbit" />
      <Group at={[280, 160]} motion="zoom" vars={{ "--end": 0.04 }}>
        <Group at={[280, 203]} motion="warp">
          <Piece src={`${dir}/phone.webp`} frame={[195, 25, 170.81, 356]} />
          <Piece src={`${dir}/mascot.webp`} frame={[235.57, 92.86, 90.18, 76.14]} motion="popout" at="50% 70%" />
          {[0, 1, 2].map((line) => (
            <Piece key={line} src={`${dir}/text.webp`} frame={[224.6, 195.3, 112.2, 34.2]} box={[224.6, 195.3 + 11.4 * line, 112.2, 11.4]} motion={`type${line + 1}`} />
          ))}
        </Group>
      </Group>
    </>
  );
}

function Aura() {
  const dir = "/images/work/aura";
  const title: Box = [32, 215.25, 220, 113.75];
  return (
    <>
      <Piece src={`${dir}/bg.webp`} frame={PLATE} motion="camera" />
      <div className={`${styles.glow} ${styles.pink}`} />
      <div className={`${styles.glow} ${styles.cyan}`} />
      <Piece src={`${dir}/star-2.webp`} frame={[199.9, 186.3, 13.33, 16.67]} motion="twinkle" vars={{ "--i": 0.3, "--r": 60 }} />
      <Group at={[0, 0]} motion="aside">
        <Piece src={`${dir}/title.webp`} frame={title} box={[32, 256, 220, 73.4]} />
        <Piece src={`${dir}/title.webp`} frame={title} box={[74, 215.4, 178, 40.6]} />
        <Piece src={`${dir}/title.webp`} frame={title} box={[32, 215.4, 42, 40.6]} motion="beat" vars={{ "--s": 0.3 }} />
      </Group>
      <Group at={[395, 407]} motion="zoom" vars={{ "--end": 0.04 }}>
        <Group at={[335, 230]} motion="rise" vars={{ "--iy": -220, "--ir": 6, "--x": -20, "--y": 4, "--r": -7, "--s": 0.08 }}>
          <Piece src={`${dir}/phone-back.webp`} frame={[251.67, 31, 167.33, 345.67]} motion="beat" at="50% 100%" vars={{ "--s": 0.035 }} />
        </Group>
        <Group at={[450, 407]} motion="rise" vars={{ "--iy": 370, "--x": 4, "--s": 0.14, "--wait": "0.15s" }}>
          <Piece src={`${dir}/phone-front.webp`} frame={[363.67, 82, 172.33, 325]} motion="beat" at="50% 100%" vars={{ "--s": 0.045 }} />
          <Piece src={`${dir}/star-1.webp`} frame={[506, 70, 19.27, 24.97]} motion="twinkle" vars={{ "--i": 0, "--r": 60 }} />
        </Group>
      </Group>
    </>
  );
}

/** Các mẩu pháo giấy trong màn Ghép đôi thành công. */
const CONFETTI: Box[] = [
  [351, 86, 30.5, 45], [415.5, 86, 20, 12], [438, 86, 9.5, 41], [470, 87, 23, 27], [382.5, 90.5, 21.5, 20], [519, 99, 19.5, 21],
  [405, 131.5, 25, 18.5], [477.5, 144, 11.5, 10.5], [513, 154, 14.5, 14.5], [384.5, 155.5, 8.5, 7.5], [351, 159, 18, 13],
  [510.5, 181.5, 22.5, 22], [485.5, 195.5, 11.5, 11.5], [360.5, 196, 11, 12.5], [534, 207, 4.5, 12.5], [383.5, 227.5, 15, 13.5],
  [521, 230, 17.5, 15], [351, 234.5, 14.5, 11.5],
];

/** Từng chữ cái trong ảnh chữ "Joie Talk" (rộng 823px): [mép trái, mép phải]. */
const JOIE_LETTERS = [
  [0, 72], [87, 203], [216, 258], [271, 380], [428, 542], [543, 646], [664, 702], [723, 823],
] as const;

function JoieTalk() {
  const dir = "/images/work/joie-talk";
  const cheer: Box = [394.75, 181.5, 100, 100];
  const cat: Box = [50, 171, 150, 150];
  return (
    <>
      <div className={styles.yellow} />
      <Group at={[124, 242]} motion="part" vars={{ "--x": -290, "--y": 30, "--r": -14 }}>
        <Piece src={`${dir}/splash.webp`} frame={[16, 77, 217.5, 330]} />
      </Group>
      <Group at={[445, 242]} motion="part" vars={{ "--x": 290, "--y": 30, "--r": 14 }}>
        <Piece src={`${dir}/pairing.webp`} frame={[336, 77, 217.5, 330]} />
        <div className={styles.confetti}>
          {CONFETTI.map((box, i) => (
            <Piece key={i} src={`${dir}/confetti.webp`} frame={[351, 86, 187.5, 176]} box={box} motion="fall" vars={{ "--i": ((i * 7) % 18) / 18, "--r": i % 2 ? 70 : -70 }} />
          ))}
        </div>
        <Piece src={`${dir}/cheer.webp`} frame={cheer} motion="hop" at="50% 92%" vars={{ "--i": 0.5 }} />
        <Piece src={`${dir}/badge.webp`} frame={cheer} box={[462, 248, 29, 29]} motion="beat" vars={{ "--s": 0.22 }} />
      </Group>
      <Group at={[287, 407]} motion="part" vars={{ "--x": -7, "--y": 390, "--r": 0 }}>
        <Piece src={`${dir}/home.webp`} frame={[165.2, 40.92, 243.67, 366.33]} />
        <Piece src={`${dir}/ring.webp`} frame={[239.68, 131.72, 94.75, 94.75]} motion="nod" />
      </Group>
      <div className={styles.slogan}>
        {JOIE_LETTERS.map(([from, to], i) => (
          <Piece
            key={i}
            src={`${dir}/title.webp`}
            frame={[390, 128, 823 * 0.17, 154 * 0.17]}
            box={[390 + from * 0.17, 128, (to - from) * 0.17, 154 * 0.17]}
            motion={i === JOIE_LETTERS.length - 1 ? "lastKey" : "key"}
            vars={{ "--i": i }}
          />
        ))}
      </div>
      <Group at={[124, 307]} motion="hero">
        <Piece src={`${dir}/cat-shadow.webp`} frame={[88.33, 297.67, 69, 16.67]} motion="shade" />
        <Group at={[124, 307]} motion="leap">
          <Piece src={`${dir}/cat.webp`} frame={cat} />
          <Piece src={`${dir}/cat-eye.webp`} frame={cat} motion="wink" />
          <Piece src={`${dir}/cat-arm.webp`} frame={cat} motion="thumbUp" at="32.33% 55.56%" />
          <Piece src={`${dir}/ray-1.webp`} frame={[67.98, 226.75, 9, 10.33]} motion="blink" />
          <Piece src={`${dir}/ray-2.webp`} frame={[161.02, 298.55, 6.67, 5.33]} motion="blink" />
        </Group>
      </Group>
    </>
  );
}

function Finance() {
  const dir = "/images/work/finance-investment";
  const data: Box = [108, 214, 150, 88];
  return (
    <>
      <Piece src={`${dir}/bg.webp`} frame={PLATE} motion="camera" />
      <Group at={[377, 407]} motion="late">
        <Piece src={`${dir}/login.webp`} frame={[257, 57, 240, 350]} motion="sway" vars={{ "--y": 6, "--time": "4s" }} />
      </Group>
      <Group at={[187, 407]} motion="focus">
        <Piece src={`${dir}/home-empty.webp`} frame={[60, 12, 254, 395]} />
        <Piece src={`${dir}/home-data.webp`} frame={data} box={[111.5, 215.8, 67.4, 5.4]} motion="fill" />
        <Piece src={`${dir}/home-data.webp`} frame={data} box={[195, 215.8, 67, 5.4]} motion="fill" />
        {([[119.6, 0.5], [170.9, 0.583], [222.2, 0.725]] as const).map(([x, share]) => (
          <Piece key={x} src={`${dir}/home-data.webp`} frame={data} box={[x - 0.5, 263.6, 33, 33]} motion="ring" vars={{ "--share": share }} />
        ))}
      </Group>
    </>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  crm: Crm,
  "viettel-post": ViettelPost,
  "leadly-ai": Leadly,
  aura: Aura,
  "joie-talk": JoieTalk,
  "finance-investment": Finance,
};

/** Bằng thời gian `--a` chạy về 0 trong file CSS. */
const LEAVE_MS = 650;
const TOUCH_PLAY_MS = 5200;

type Phase = "rest" | "play" | "leave";

export function ProjectThumb({ id, image, alt }: { id: string; image: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<Phase>("rest");
  const Scene = SCENES[id];

  // Chỉ tải các lớp khi card sắp vào màn hình, và không tải nếu máy đặt giảm chuyển động.
  useEffect(() => {
    const node = ref.current;
    if (!node || !Scene || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: "300px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [Scene]);

  // Đợi tải đủ mọi lớp rồi mới cho chạy, để ảnh không bị thiếu mảnh.
  useEffect(() => {
    const node = ref.current;
    if (!near || !node) return;
    let alive = true;
    const urls = new Set(
      [...node.querySelectorAll<HTMLElement>(`.${styles.piece}`)].map((piece) => piece.style.backgroundImage.slice(5, -2)),
    );
    Promise.all([...urls].map((url) => {
      const img = new Image();
      img.src = url;
      return img.decode();
    })).then(() => alive && setReady(true), () => {});
    return () => { alive = false; };
  }, [near]);

  useEffect(() => {
    const node = ref.current;
    const card = node?.closest("li");
    if (!ready || !node || !card) return;
    let timer = 0;
    const play = () => {
      clearTimeout(timer);
      setPhase("play");
    };
    const leave = () => {
      clearTimeout(timer);
      setPhase((now) => (now === "rest" ? now : "leave"));
      timer = window.setTimeout(() => setPhase("rest"), LEAVE_MS);
    };

    if (matchMedia("(hover: hover)").matches) {
      if (card.matches(":hover")) play();
      card.addEventListener("pointerenter", play);
      card.addEventListener("pointerleave", leave);
      return () => {
        clearTimeout(timer);
        card.removeEventListener("pointerenter", play);
        card.removeEventListener("pointerleave", leave);
      };
    }

    // Màn cảm ứng không có hover: chạy một lượt khi card nằm trọn trong màn hình.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      play();
      timer = window.setTimeout(leave, TOUCH_PLAY_MS);
    }, { threshold: 0.8 });
    observer.observe(node);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ready]);

  return (
    <div ref={ref} className={styles.thumb} data-phase={phase}>
      <img src={asset(image)} alt={alt} width={1120} height={814} loading="lazy" />
      {near && Scene && <div className={styles.scene} aria-hidden="true"><Scene /></div>}
    </div>
  );
}
