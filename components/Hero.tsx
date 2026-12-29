import type { Dictionary } from "@/content/dictionary";
import { links } from "@/lib/site";
import { Button } from "./Button";
import { HeroGraphic } from "./HeroGraphic";
import styles from "./Hero.module.css";

export function Hero({ t }: { t: Dictionary }) {
  const { hero } = t;
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <HeroGraphic />
        <h1 className="display hero-title">
          {hero.line1}
          <span className={`script ${styles.write}`} style={{ color: "var(--text-brand)" }}>{hero.script1}</span>
          <br />
          <span className={styles.line2}>{hero.line2}</span>
          <span className={`script ${styles.focus}`} style={{ color: "var(--text-brand-secondary)" }}>{hero.script2}</span>
        </h1>
        <div className={styles.details}>
          <dl className={styles.meta}>
            {hero.facts.map(([label, value]) => (
              <div key={label}><dt className="caption">{label}</dt><dd>{value}</dd></div>
            ))}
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
