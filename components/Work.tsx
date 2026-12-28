"use client";

import type { PointerEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import { asset, links } from "@/lib/site";
import { Button } from "./Button";
import styles from "./Work.module.css";

/** Con trỏ hình mắt đi theo chuột khi rê lên ảnh dự án. */
function moveCursor(event: PointerEvent<HTMLDivElement>) {
  const cursor = event.currentTarget.querySelector<HTMLElement>("[data-cursor]");
  if (!cursor) return;
  const box = event.currentTarget.getBoundingClientRect();
  cursor.style.transform = `translate(${event.clientX - box.left - 34}px, ${event.clientY - box.top - 34}px)`;
}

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
            <li key={project.id} className={styles.card}>
              <div className={styles.media} onPointerMove={moveCursor}>
                <img src={asset(project.image)} alt={project.title} width={1120} height={814} loading="lazy" />
                <img className={styles.cursor} data-cursor src={asset("/images/cursor-view.svg")} alt="" width={69} height={68} />
              </div>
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
