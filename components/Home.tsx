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
import { Work } from "./Work";

export function Home({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState(initialLang);
  const t = getDictionary(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  // Đổi ngôn ngữ tại chỗ để giữ nguyên vị trí đang đọc, đồng thời cập nhật địa chỉ trang.
  const changeLang = (next: Lang) => {
    setLang(next);
    if (!isPreview) window.history.replaceState(null, "", next === "en" ? "/en" : "/");
  };

  return (
    <>
      <Navigation t={t} onLangChange={changeLang} />
      <main id="top">
        <Hero t={t} />
        <Work t={t} />
        <Services t={t} />
        <Process t={t} />
        <Cta t={t} />
        <Inquiry t={t} />
      </main>
      <Footer t={t} />
      <BackToTop label={t.footer.top} />
      <Cursor />
      <Reveal />
    </>
  );
}
