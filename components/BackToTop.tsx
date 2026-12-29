"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "./icons";
import styles from "./BackToTop.module.css";

/** Nút về đầu trang: ghim ở đáy màn hình, hiện khi bắt đầu cuộn, đổi sang màu xanh (như lúc hover) khi chạm vùng nền tối để không bị chìm. */
export function BackToTop({ label }: { label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [shown, setShown] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const update = () => {
      setShown(window.scrollY > 100);
      const button = ref.current;
      if (!button) return;
      const box = button.getBoundingClientRect();
      setOnDark(
        [...document.querySelectorAll("main .dark")].some((area) => {
          const r = area.getBoundingClientRect();
          return box.right > r.left && box.left < r.right && box.bottom > r.top && box.top < r.bottom;
        }),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a ref={ref} className={`${styles.top} ${shown ? styles.shown : ""} ${onDark ? styles.onDark : ""}`} href="#top" aria-label={label}>
      <ArrowUp />
    </a>
  );
}
