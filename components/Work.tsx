import type { Dictionary } from "@/content/dictionary";
import { links } from "@/lib/site";
import { Button } from "./Button";
import { ProjectThumb } from "./ProjectThumb";
import styles from "./Work.module.css";

export function Work({ t }: { t: Dictionary }) {
  return (
    <section className="container" id="work">
      <div className={`panel-grow ${styles.panel}`}>
        <div className={styles.header}>
          <h2 className="display" data-reveal="title">{t.work.heading}</h2>
          <Button href={links.allProjects} variant="secondary" arrow className={styles.all}>{t.work.all}</Button>
        </div>
        <ul className={styles.grid}>
          {t.projects.map((project) => (
            <li key={project.id} className={styles.card} data-cursor-view>
              <ProjectThumb id={project.id} image={project.image} alt={project.title} />
              <div className={styles.meta} data-reveal="rise">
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
