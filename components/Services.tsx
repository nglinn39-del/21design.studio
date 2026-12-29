"use client";

import { useState, type CSSProperties } from "react";
import type { Dictionary } from "@/content/dictionary";
import { links } from "@/lib/site";
import { Button } from "./Button";
import styles from "./Services.module.css";

export function Services({ t }: { t: Dictionary }) {
  const { services } = t;
  // Mỗi lúc chỉ mở một dịch vụ, mặc định đóng hết.
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className={`container ${styles.section}`} id="services">
      <div className={styles.intro}>
        <p className={styles.label}>{services.label}</p>
        <h2 className="h2" data-reveal="title">
          {services.heading.main} <span className="script" style={{ color: "var(--text-brand)", whiteSpace: "nowrap" }}>{services.heading.script}</span>
        </h2>
        <p className={`lead ${styles.text}`} data-reveal="rise">{services.intro}</p>
        <Button href={links.process} variant="secondary" arrow>{services.cta}</Button>
      </div>
      <ul>
        {services.items.map((item, index) => {
          const isOpen = open === item.id;
          return (
            <li key={item.id} className={`${styles.item} ${isOpen ? styles.open : ""}`} data-reveal="row" style={{ "--i": index } as CSSProperties}>
              <h3>
                <button type="button" className={styles.toggle} aria-expanded={isOpen} aria-controls={`service-${item.id}`} onClick={() => setOpen(isOpen ? null : item.id)}>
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
