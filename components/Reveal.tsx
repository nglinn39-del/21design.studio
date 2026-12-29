"use client";

import { useEffect } from "react";

/**
 * Bật chuyển động khi cuộn cho cả trang. Phần tử có `data-reveal` được gắn `data-shown` khi vào
 * màn hình, mỗi phần tử chỉ chạy một lần; hình dáng chuyển động nằm trong CSS.
 * Không có JS hoặc máy đặt giảm chuyển động thì nội dung hiện sẵn, không có gì bị ẩn.
 */
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show: IntersectionObserverCallback = (entries, observer) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        // Phần đã cuộn qua (tải lại giữa trang, bấm link xuống dưới) cũng coi như đã hiện.
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        target.setAttribute("data-shown", "");
        observer.unobserve(target);
      }
    };
    const rootMargin = "0px 0px -14% 0px";
    const early = new IntersectionObserver(show, { rootMargin });
    // Vòng quy trình cao gần bằng màn hình: đợi thấy gần nửa vòng mới vẽ, để không chạy hết ở dưới mép.
    const late = new IntersectionObserver(show, { rootMargin, threshold: 0.4 });
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
      (node.dataset.reveal === "orbit" ? late : early).observe(node);
    });
    document.documentElement.setAttribute("data-motion", "");
    return () => {
      early.disconnect();
      late.disconnect();
      document.documentElement.removeAttribute("data-motion");
    };
  }, []);
  return null;
}
