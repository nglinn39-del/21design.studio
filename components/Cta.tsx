import type { Dictionary } from "@/content/dictionary";
import { links } from "@/lib/site";
import { Button } from "./Button";
import { CtaOrbit } from "./CtaOrbit";
import styles from "./Cta.module.css";

export function Cta({ t }: { t: Dictionary }) {
  return (
    <section className={styles.section}>
      <CtaOrbit names={t.services.items.map((item) => item.title)} />
      <div className={`container ${styles.content}`}>
        <h2 className="display" data-reveal="title">
          {t.cta.heading.main}
          <br />
          <span className="script">{t.cta.heading.script}</span>
        </h2>
        <Button href={links.contact} variant="accent" arrow>{t.cta.button}</Button>
      </div>
    </section>
  );
}
