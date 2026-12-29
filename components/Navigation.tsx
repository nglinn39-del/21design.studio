"use client";

import { useEffect, useState } from "react";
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

export function Navigation({ t, onLangChange, onLogo }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
          <nav className={styles.links}>
            <SiteLink href={links.home}>{t.nav.top}</SiteLink>
            <SiteLink href={links.work}>{t.nav.work}</SiteLink>
            <SiteLink href={links.studio}>{t.nav.studio}</SiteLink>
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
            <SiteLink href={links.home} onClick={close}>{t.nav.top}<ArrowUpRight size={24} /></SiteLink>
            <SiteLink href={links.work} onClick={close}>{t.nav.work}<ArrowUpRight size={24} /></SiteLink>
            <SiteLink href={links.studio}>{t.nav.studio}<ArrowUpRight size={24} /></SiteLink>
          </nav>
          <SiteLink href={links.contact} className={styles.menuStart} onClick={close}>{t.nav.start}<ArrowUpRight size={24} /></SiteLink>
          <LanguageSwitch t={t} onLangChange={onLangChange} />
        </div>
      )}
    </>
  );
}
