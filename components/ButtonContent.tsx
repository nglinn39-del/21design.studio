"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./Button.module.css";

/**
 * Ruột nút: vệt màu loang ra từ đúng chỗ chuột đi vào (và rút về chỗ chuột đi ra),
 * từng chữ cái lăn lên lần lượt, mũi tên bay ra rồi bay vào lại.
 * Phải là con trực tiếp của thẻ a/button mang class của Button.
 */
export function ButtonContent({ label, arrow = false }: { label: string; arrow?: boolean }) {
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const spot = fill.current;
    const button = spot?.parentElement;
    if (!spot || !button) return;
    const aim = (event: PointerEvent) => {
      const box = button.getBoundingClientRect();
      const x = Math.min(Math.max(event.clientX - box.left, 0), box.width);
      const y = Math.min(Math.max(event.clientY - box.top, 0), box.height);
      // Bán kính vừa đủ để vệt tròn phủ tới góc xa nhất.
      const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
      spot.style.setProperty("--x", `${x}px`);
      spot.style.setProperty("--y", `${y}px`);
      spot.style.setProperty("--d", `${Math.ceil(radius * 2) + 4}px`);
    };
    button.addEventListener("pointerenter", aim);
    button.addEventListener("pointerleave", aim);
    return () => {
      button.removeEventListener("pointerenter", aim);
      button.removeEventListener("pointerleave", aim);
    };
  }, []);

  const letters = [...label.normalize("NFC")];
  return (
    <>
      <span ref={fill} className={styles.fill} aria-hidden="true" />
      <span className={styles.spoken}>{label}</span>
      <span className={styles.label} aria-hidden="true">
        {letters.map((letter, i) => (
          <span key={i} style={{ "--i": (i / letters.length).toFixed(3) } as CSSProperties}>{letter}</span>
        ))}
      </span>
      {arrow && <span className={styles.arrow} aria-hidden="true"><span>→</span></span>}
    </>
  );
}
