"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary, Lang } from "@/content/dictionary";
import { asset, links } from "@/lib/site";
import { Button } from "./Button";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./icons";
import { SiteLink } from "./SiteLink";
import styles from "./Navigation.module.css";

type SwitchProps = { t: Dictionary; onLangChange: (lang: Lang) => void };
/** `onLogo` có ở trang Home: mở lại màn mở đầu tại chỗ. Trang khác thì logo là link về địa chỉ gốc, màn mở đầu tự hiện. */
type Props = SwitchProps & { onLogo?: () => void };

function LanguageSwitch({ t, onLangChange }: SwitchProps) {
  return (
    <div className={styles.language} role="group" aria-label={t.nav.language}>
      {(["vi", "en"] as const).map((lang) => (
        <a
          key={lang}
          href={lang === "en" ? "/en" : "/"}
          hrefLang={lang}
          aria-current={t.lang === lang ? "true" : undefined}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            onLangChange(lang);
          }}
        >
          {lang.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

/** Hình giọt màu xanh, cùng hình với con trỏ chuột của trang. */
function Blob({ className }: { className: string }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 69 68" aria-hidden="true">
      <path d="M69 35.4783C69 54.6882 57.4425 68 34.6725 68C15.6187 68 0 54.6882 0 35.4783C0 16.2684 14.3175 0 38.1225 0C57.1763 0 69 16.2684 69 35.4783Z" fill="currentColor" />
    </svg>
  );
}

type Tab = "top" | "work" | "studio";

const tabs: { id: Tab; href: string | null }[] = [
  { id: "top", href: links.home },
  { id: "work", href: links.work },
  { id: "studio", href: links.studio },
];

/** Tab đang xem: Dự án khi phần Dự án nằm ở khoảng giữa màn hình, còn lại là Home. */
function useCurrentTab() {
  const [tab, setTab] = useState<Tab>("top");
  useEffect(() => {
    const update = () => {
      const box = document.getElementById("work")?.getBoundingClientRect();
      const line = window.innerHeight * 0.4;
      setTab(box && box.top <= line && box.bottom > line ? "work" : "top");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return tab;
}

export function Navigation({ t, onLangChange, onLogo }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const tab = useCurrentTab();
  const linksRef = useRef<HTMLElement>(null);
  const [center, setCenter] = useState<number | null>(null);

  // Hình giọt trượt tới giữa chữ của tab đang xem.
  useEffect(() => {
    const nav = linksRef.current;
    if (!nav) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>("[aria-current]");
      if (link?.offsetWidth) setCenter(link.offsetLeft + link.offsetWidth / 2);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [tab, t.lang]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 1280px)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`${styles.header} ${scrolled && !open ? styles.scrolled : ""}`}>
        <div className={styles.bar}>
          <a
            className={styles.logo}
            href={t.lang === "en" ? "/en" : "/"}
            aria-label={t.nav.home}
            onClick={(event) => {
              if (!onLogo || event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              close();
              onLogo();
            }}
          >
            <img src={asset("/images/logo.svg")} alt="" width={157} height={44} />
          </a>
          <nav className={styles.links} ref={linksRef}>
            {center !== null && <span className={styles.marker} style={{ transform: `translateX(${center}px)` }}><Blob className={styles.blob} /></span>}
            {tabs.map(({ id, href }) => <SiteLink key={id} href={href} current={tab === id}>{t.nav[id]}</SiteLink>)}
          </nav>
          <div className={styles.actions}>
            <LanguageSwitch t={t} onLangChange={onLangChange} />
            <span className={styles.start} onClick={close}>
              <Button href={links.contact} arrow>{t.nav.start}</Button>
            </span>
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen(!open)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className={styles.menu} id="menu">
          <nav className={styles.menuLinks}>
            {tabs.map(({ id, href }) => (
              <SiteLink key={id} href={href} current={tab === id} onClick={close}>
                <span className={styles.menuLabel}>{tab === id && <Blob className={styles.blob} />}{t.nav[id]}</span>
                <ArrowUpRight size={24} />
              </SiteLink>
            ))}
          </nav>
          <SiteLink href={links.contact} className={styles.menuStart} onClick={close}>{t.nav.start}<ArrowUpRight size={24} /></SiteLink>
          <LanguageSwitch t={t} onLangChange={onLangChange} />
        </div>
      )}
    </>
  );
}
