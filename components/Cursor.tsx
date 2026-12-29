"use client";

import { useEffect, useRef } from "react";
import styles from "./Cursor.module.css";

/** Trên các phần tử này dùng con trỏ bình thường của máy. */
const NATIVE = "a, button, input, textarea, select, label";

function modeFor(target: Element | null) {
  if (!target) return "native";
  if (target.closest("[data-cursor-view]")) return "view";
  return target.closest(NATIVE) ? "native" : "dot";
}

/** Con trỏ của trang: con mắt trên card dự án, chấm xanh nhỏ ở chỗ còn lại và ở màn mở đầu. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let x = 0;
    let y = 0;
    let active = false;

    const hide = () => {
      active = false;
      delete root.dataset.cursor;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return hide();
      active = true;
      x = event.clientX;
      y = event.clientY;
      if (ref.current) ref.current.style.transform = `translate(${x}px, ${y}px)`;
      root.dataset.cursor = modeFor(event.target as Element | null);
    };
    // Cuộn trang khi chuột đứng yên vẫn đổi phần tử nằm dưới con trỏ.
    const scroll = () => {
      if (active) root.dataset.cursor = modeFor(document.elementFromPoint(x, y));
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      root.removeEventListener("pointerleave", hide);
      hide();
    };
  }, []);

  return (
    <div ref={ref} className={styles.cursor} aria-hidden="true">
      <svg className={styles.shape} width="69" height="68" viewBox="0 0 69 68" fill="none">
        <path d="M69 35.4783C69 54.6882 57.4425 68 34.6725 68C15.6187 68 0 54.6882 0 35.4783C0 16.2684 14.3175 0 38.1225 0C57.1763 0 69 16.2684 69 35.4783Z" fill="#5383B5" />
        <g className={styles.eye}>
          <path className={styles.lid} d="M38.1875 37.1875C39.0625 36.3125 39.5 35.25 39.5 34C39.5 32.75 39.0625 31.6875 38.1875 30.8125C37.3125 29.9375 36.25 29.5 35 29.5C33.75 29.5 32.6875 29.9375 31.8125 30.8125C30.9375 31.6875 30.5 32.75 30.5 34C30.5 35.25 30.9375 36.3125 31.8125 37.1875C32.6875 38.0625 33.75 38.5 35 38.5C36.25 38.5 37.3125 38.0625 38.1875 37.1875ZM33.0875 35.9125C32.5625 35.3875 32.3 34.75 32.3 34C32.3 33.25 32.5625 32.6125 33.0875 32.0875C33.6125 31.5625 34.25 31.3 35 31.3C35.75 31.3 36.3875 31.5625 36.9125 32.0875C37.4375 32.6125 37.7 33.25 37.7 34C37.7 34.75 37.4375 35.3875 36.9125 35.9125C36.3875 36.4375 35.75 36.7 35 36.7C34.25 36.7 33.6125 36.4375 33.0875 35.9125ZM28.35 39.4625C26.35 38.1042 24.9 36.2833 24 34C24.9 31.7167 26.35 29.8958 28.35 28.5375C30.35 27.1792 32.5667 26.5 35 26.5C37.4333 26.5 39.65 27.1792 41.65 28.5375C43.65 29.8958 45.1 31.7167 46 34C45.1 36.2833 43.65 38.1042 41.65 39.4625C39.65 40.8208 37.4333 41.5 35 41.5C32.5667 41.5 30.35 40.8208 28.35 39.4625ZM40.1875 38.0125C41.7625 37.0208 42.9667 35.6833 43.8 34C42.9667 32.3167 41.7625 30.9792 40.1875 29.9875C38.6125 28.9958 36.8833 28.5 35 28.5C33.1167 28.5 31.3875 28.9958 29.8125 29.9875C28.2375 30.9792 27.0333 32.3167 26.2 34C27.0333 35.6833 28.2375 37.0208 29.8125 38.0125C31.3875 39.0042 33.1167 39.5 35 39.5C36.8833 39.5 38.6125 39.0042 40.1875 38.0125Z" fill="#F9F8F3" />
        </g>
      </svg>
    </div>
  );
}
