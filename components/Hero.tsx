import type { Dictionary } from "@/content/dictionary";
import { links } from "@/lib/site";
import { Button } from "./Button";
import { HeroGraphic } from "./HeroGraphic";
import styles from "./Hero.module.css";

export function Hero({ t }: { t: Dictionary }) {
  const { hero } = t;
  return (
    <section className={styles.hero}>
      <HeroGraphic />
      <div className={`container ${styles.inner}`}>
        <h1 className="display hero-title">
          {hero.line1}
          <span className={`script ${styles.write}`} style={{ color: "var(--text-brand)" }}>{hero.script1}</span>
          <br />
          {hero.line2}
          <span className={`script ${styles.focus}`} style={{ color: "var(--text-brand-secondary)" }}>{hero.script2}</span>
        </h1>
        <div className={styles.details}>
          <dl className={styles.meta}>
            <div><dt className="caption">{hero.since}</dt><dd>2026</dd></div>
            <div><dt className="caption">{hero.basedIn}</dt><dd>{hero.place}</dd></div>
            <div><dt className="caption">{hero.focus}</dt><dd>{hero.focusValue}</dd></div>
          </dl>
          <div className={styles.intro}>
            <p className="lead">{hero.intro}</p>
            <div className={styles.buttons}>
              <Button href={links.work}>{hero.work}</Button>
              <Button href={links.contact} variant="secondary" arrow className={styles.book}>{hero.book}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
