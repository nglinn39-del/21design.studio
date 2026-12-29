"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { asset } from "@/lib/site";
import styles from "./CtaOrbit.module.css";

/** Mỗi vòng: bán kính và cỡ chữ mong muốn ở khung 1440, số giây quay hết một vòng. Càng ra ngoài càng to và chậm. */
const RINGS = [
  { radius: 180, target: 19, turn: 60 },
  { radius: 217, target: 24, turn: 72 },
  { radius: 263, target: 31, turn: 86 },
  { radius: 324, target: 40, turn: 102 },
  { radius: 405, target: 52, turn: 120 },
  { radius: 510, target: 66, turn: 140 },
  { radius: 646, target: 88, turn: 165 },
];

/** Bề rộng trung bình một chữ in hoa và khoảng nghỉ giữa hai lần lặp, tính theo cỡ chữ. */
const LETTER = 0.58;
const GAP = 2.6;

/** Chọn số lần lặp để chữ vừa khít vòng tròn và cỡ chữ gần mong muốn nhất. */
function fit(name: string, radius: number, target: number) {
  const length = (2 * Math.PI * radius) / (name.length * LETTER + GAP);
  const count = Math.max(1, Math.round(length / target));
  return { count, size: Math.min(Math.round((length / count) * 10) / 10, target * 1.18) };
}

/** Tên các dịch vụ xoay quanh biểu tượng 21, mỗi vòng một dịch vụ. Chỉ để trang trí nên ẩn với trình đọc màn hình. */
export function CtaOrbit({ names }: { names: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  // Chỉ quay khi đang nhìn thấy.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => node.toggleAttribute("data-spin", entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.orbit} data-reveal="moon" aria-hidden="true">
      {RINGS.map(({ radius, target, turn }, index) => {
        const name = names[index % names.length];
        const { count, size } = fit(name, radius, target);
        const box = Math.ceil(radius + size);
        const id = `cta-ring-${index}`;
        return (
          <div key={index} className={styles.ring} style={{ "--box": box * 2, "--turn": `${turn}s`, "--i": index } as CSSProperties}>
            <svg viewBox={`${-box} ${-box} ${box * 2} ${box * 2}`} fontSize={size}>
              <path id={id} d={`M0 ${radius}A${radius} ${radius} 0 0 1 0 ${-radius}A${radius} ${radius} 0 0 1 0 ${radius}`} />
              {Array.from({ length: count }, (_, copy) => (
                <g key={copy} transform={`rotate(${(360 / count) * copy + index * 47})`}>
                  <text><textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{name}</textPath></text>
                  <circle r={size * 0.13} cy={-(radius + size * 0.35)} transform={`rotate(${180 / count})`} />
                </g>
              ))}
            </svg>
          </div>
        );
      })}
      <img className={styles.symbol} src={asset("/images/hero-21.webp")} alt="" width={538} height={529} loading="lazy" />
    </div>
  );
}
