"use client";

import { useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { links } from "@/lib/site";
import { Button } from "./Button";
import styles from "./Services.module.css";

export function Services({ t }: { t: Dictionary }) {
  const { services } = t;
  const [open, setOpen] = useState(() => new Set(services.items.filter((item) => item.defaultOpen).map((item) => item.id)));

  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <section className={`container ${styles.section}`} id="services">
      <div className={styles.intro}>
        <p className={styles.label}>{services.label}</p>
        <h2 className="h2">
          {services.heading.main} <span className="script" style={{ color: "var(--text-brand)" }}>{services.heading.script}</span>
        </h2>
        <p className={`lead ${styles.text}`}>{services.intro}</p>
        <Button href={links.process} variant="secondary" arrow>{services.cta}</Button>
      </div>
      <ul>
        {services.items.map((item) => {
          const isOpen = open.has(item.id);
          return (
            <li key={item.id} className={`${styles.item} ${isOpen ? styles.open : ""}`}>
              <h3>
                <button type="button" className={styles.toggle} aria-expanded={isOpen} aria-controls={`service-${item.id}`} onClick={() => toggle(item.id)}>
                  <span className={styles.number}>{item.number}</span>
                  <span>{item.title}</span>
                  <span className={styles.sign} aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              <div className={styles.panel} id={`service-${item.id}`}>
                <div className={styles.panelInner}>
                  <div className={styles.details}>
                    <p>{item.description}</p>
                    <p className={`caption ${styles.tags}`}>{item.tags.join(" · ")}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
