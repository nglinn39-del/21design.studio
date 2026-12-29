"use client";

import { useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { asset } from "@/lib/site";
import styles from "./Process.module.css";

export function Process({ t }: { t: Dictionary }) {
  const { process } = t;
  const [active, setActive] = useState(process.defaultActive);
  const current = process.steps.find((step) => step.id === active) ?? process.steps[0];

  return (
    <section className="container" id="process">
      <div className={`dark panel-grow ${styles.panel}`}>
        <p className={styles.label}>
          <img src={asset("/images/symbol.svg")} alt="" width={24} height={24} />
          {process.label}
        </p>
        <h2 className="h2" data-reveal="title">
          {process.headline.primary} <span className={styles.muted}>{process.headline.secondary}</span>
        </h2>

        <div className={styles.orbit} data-reveal="orbit">
          <div className={styles.ring} />
          {process.steps.map((step) => (
            <button key={step.id} type="button" className={styles.step} aria-pressed={step.id === current.id} onClick={() => setActive(step.id)}>
              {step.label}
            </button>
          ))}
          <p className={styles.description} aria-live="polite"><span key={current.id}>{current.description}</span></p>
        </div>

        <ol className={styles.list}>
          {process.steps.map((step) => (
            <li key={step.id} data-reveal="rise">
              <h3>{step.label}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
