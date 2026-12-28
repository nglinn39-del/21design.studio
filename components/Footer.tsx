import type { Dictionary } from "@/content/dictionary";
import { asset, links } from "@/lib/site";
import { ArrowUp, ArrowUpRight, MailIcon, PhoneIcon, PinIcon } from "./icons";
import { SiteLink } from "./SiteLink";
import styles from "./Footer.module.css";

const social = [
  { label: "Behance · voxov", href: links.behanceVox },
  { label: "Behance · nglinn2699", href: links.behanceLinh },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Instagram", href: links.instagram },
];

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.card}>
        <div className={styles.main}>
          <img className={styles.logo} src={asset("/images/logo.svg")} alt="21design.studio" width={174} height={44} />
          <div className={styles.columns}>
            <div>
              <h2 className="caption">{t.footer.studio}</h2>
              <ul>
                <li><SiteLink href={links.work}>{t.nav.work}</SiteLink></li>
                <li><SiteLink href={links.studio}>{t.nav.studio}</SiteLink></li>
              </ul>
            </div>
            <div>
              <h2 className="caption">{t.footer.contact}</h2>
              <ul>
                <li className={styles.item}><MailIcon />{t.footer.email}</li>
                <li className={styles.item}><PhoneIcon />{t.footer.phone}</li>
                <li className={styles.item}><PinIcon />{t.footer.place}</li>
              </ul>
            </div>
            <div className={styles.social}>
              <h2 className="caption">{t.footer.follow}</h2>
              <ul>
                {social.map((item) => (
                  <li key={item.label}><SiteLink href={item.href} className={styles.item}>{item.label}<ArrowUpRight /></SiteLink></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className={styles.legal}>© 2026 21design.studio</p>
      </div>
      <a className={styles.top} href="#top" aria-label={t.footer.top}><ArrowUp /></a>
    </footer>
  );
}
