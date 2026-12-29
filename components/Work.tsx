import type { Dictionary } from "@/content/dictionary";
import { asset, links } from "@/lib/site";
import { Button } from "./Button";
import styles from "./Work.module.css";

export function Work({ t }: { t: Dictionary }) {
  return (
    <section className="container" id="work">
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2 className="display">{t.work.heading}</h2>
          <Button href={links.allProjects} variant="secondary" arrow className={styles.all}>{t.work.all}</Button>
        </div>
        <ul className={styles.grid}>
          {t.projects.map((project) => (
            <li key={project.id} className={styles.card} data-cursor-view>
              <img src={asset(project.image)} alt={project.title} width={1120} height={814} loading="lazy" />
              <div className={styles.meta}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
