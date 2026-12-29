"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./RunningLine.module.css";

/** Đường kính chấm và khoảng hở giữa chấm với hai đầu viền, tính bằng px. */
const DOT = 6;
const GAP = 4;

/** Viền nút có một chấm tròn chạy vòng quanh; viền hở ra ở hai bên chấm. Đặt trong một nút bo tròn. */
export function RunningLine() {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const button = ref.current?.parentElement;
    if (!button) return;
    const measure = () => {
      // Lấy số lẻ đúng tới từng phần px, để viền khép kín không lệch.
      const style = getComputedStyle(button);
      setSize({ width: parseFloat(style.width), height: parseFloat(style.height) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  const { width, height } = size;
  const radius = (height - 1) / 2;
  const around = 2 * (width - 1 - 2 * radius) + 2 * Math.PI * radius;
  const open = DOT + GAP * 2;
  const shape = { x: 0.5, y: 0.5, width: width - 1, height: height - 1, rx: radius };

  return (
    <svg ref={ref} className={styles.svg} aria-hidden="true">
      {width > 0 && (
        <g style={{ "--around": `${-around}px`, "--half": `${-open / 2}px` } as CSSProperties}>
          <rect {...shape} className={styles.line} strokeDasharray={`${around - open} ${open}`} />
          <rect {...shape} className={styles.dot} strokeWidth={DOT} strokeDasharray={`0 ${around}`} />
        </g>
      )}
    </svg>
  );
}
