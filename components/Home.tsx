"use client";

import { useEffect, useState } from "react";
import { getDictionary, type Lang } from "@/content/dictionary";
import { isPreview } from "@/lib/site";
import { BackToTop } from "./BackToTop";
import { Cta } from "./Cta";
import { Cursor } from "./Cursor";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Inquiry } from "./Inquiry";
import { Navigation } from "./Navigation";
import { Process } from "./Process";
import { Reveal } from "./Reveal";
import { Services } from "./Services";
import { Splash } from "./Splash";
import { Work } from "./Work";

export function Home({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState(initialLang);
  const t = getDictionary(lang);
  // Màn mở đầu: "cover" đang phủ kín, "opening" đang tan ra, "off" đã xong.
  const [splash, setSplash] = useState<"cover" | "opening" | "off">("cover");
  const [returning, setReturning] = useState(false);
  const covered = splash === "cover";

  // Link trỏ thẳng tới một phần của trang thì vào luôn, không qua màn mở đầu.
  useEffect(() => { if (window.location.hash) setSplash("off"); }, []);

  useEffect(() => {
    document.documentElement.style.overflow = covered ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [covered]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  // Bấm logo: phủ lại màn mở đầu, và bỏ phần #... trên địa chỉ để tải lại trang vẫn ra màn này.
  const reopen = () => {
    if (splash !== "off") return;
    setReturning(true);
    setSplash("cover");
    if (!isPreview) window.history.replaceState(null, "", window.location.pathname);
  };

  const enter = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setSplash("opening");
  };

  // Đổi ngôn ngữ tại chỗ để giữ nguyên vị trí đang đọc, đồng thời cập nhật địa chỉ trang.
  const changeLang = (next: Lang) => {
    setLang(next);
    if (!isPreview) window.history.replaceState(null, "", next === "en" ? "/en" : "/");
  };

  return (
    <>
      {splash !== "off" && <Splash label={t.splash} fade={returning} onEnter={enter} onDone={() => setSplash("off")} />}
      <div inert={covered}>
        <Navigation t={t} onLangChange={changeLang} onLogo={reopen} />
        <main id="top">
          {/* Đổi key để hero diễn lại phần mở màn đúng lúc màn mở đầu tan ra. */}
          <Hero key={covered ? "waiting" : "live"} t={t} />
          <Work t={t} />
          <Services t={t} />
          <Process t={t} />
          <Cta t={t} />
          <Inquiry t={t} />
        </main>
        <Footer t={t} />
        <BackToTop label={t.footer.top} />
      </div>
      {!covered && <Cursor />}
      {!covered && <Reveal />}
    </>
  );
}
