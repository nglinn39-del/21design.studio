"use client";

import { useEffect, useRef } from "react";
import styles from "./Button.module.css";

/** Mũi tên vẽ bằng nét: thân là một nét riêng để kéo dài được, đầu mũi tên trượt theo. */
function Arrow({ hidden = false }: { hidden?: boolean }) {
  return (
    <svg className={hidden ? `${styles.arrow} ${styles.hiddenArrow}` : styles.arrow} width="14" height="12" viewBox="0 0 14 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className={styles.stem} d="M1 6H13" />
      <path className={styles.head} d="M8.6 1.6L13 6L8.6 10.4" />
    </svg>
  );
}

/**
 * Ruột nút. Có mũi tên: hover thì thân mũi tên vươn dài thêm.
 * Không mũi tên: hover thì chữ nhích sang trái, một mũi tên hiện ra bên phải. Bề rộng nút không đổi.
 * Cả hai: khung chọn kiểu Figma bật ra quanh nút, có 4 chốt góc và nhãn ghi kích thước thật của nút.
 */
export function ButtonContent({ label, arrow = false }: { label: string; arrow?: boolean }) {
  const size = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tag = size.current;
    const button = tag?.closest<HTMLElement>("a, button");
    if (!tag || !button) return;
    const observer = new ResizeObserver(() => {
      tag.textContent = `${button.offsetWidth} × ${button.offsetHeight}`;
    });
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span className={arrow ? styles.label : `${styles.label} ${styles.alone}`}>{label}</span>
      <Arrow hidden={!arrow} />
      <span className={styles.selection} aria-hidden="true">
        <i /><i /><i /><i />
        <span ref={size} className={styles.size} />
      </span>
    </>
  );
}
