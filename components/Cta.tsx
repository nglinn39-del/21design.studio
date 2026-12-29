import type { Dictionary } from "@/content/dictionary";
import { links } from "@/lib/site";
import { Button } from "./Button";
import styles from "./Cta.module.css";

export function Cta({ t }: { t: Dictionary }) {
  return (
    <section className={`container ${styles.section}`}>
      <h2 className="display" data-reveal="title">
        {t.cta.heading.main}
        <br />
        <span className="script">{t.cta.heading.script}</span>
      </h2>
      <Button href={links.contact} variant="accent" arrow>{t.cta.button}</Button>
    </section>
  );
}
