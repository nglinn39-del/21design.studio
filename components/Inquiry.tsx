"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import { inquiryEndpoint } from "@/lib/site";
import { buttonClass } from "./Button";
import { ButtonContent } from "./ButtonContent";
import styles from "./Inquiry.module.css";

type FieldName = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent" | "failed" | "notConnected";

const valid: Record<FieldName, (value: string) => boolean> = {
  name: (value) => value !== "",
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  message: (value) => value !== "",
};
const fields = Object.keys(valid) as FieldName[];

export function Inquiry({ t }: { t: Dictionary }) {
  const { inquiry } = t;
  const [invalid, setInvalid] = useState<FieldName[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const wrong = fields.filter((name) => !valid[name](String(data.get(name) ?? "").trim()));
    setInvalid(wrong);
    setStatus("idle");
    if (wrong.length > 0) {
      form.querySelector<HTMLElement>(`[name="${wrong[0]}"]`)?.focus();
      return;
    }
    if (!inquiryEndpoint) {
      setStatus("notConnected");
      return;
    }
    // Lựa chọn lưu theo số thứ tự nên vẫn giữ nguyên khi đổi ngôn ngữ.
    const pick = (name: string, options: string[]) => data.getAll(name).map((index) => options[Number(index)]);
    setStatus("sending");
    try {
      const response = await fetch(inquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          interests: pick("interests", inquiry.interestOptions),
          budget: pick("budget", inquiry.budgetOptions)[0] ?? null,
          language: t.lang,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const fieldProps = (name: FieldName) => ({
    id: `inquiry-${name}`,
    name,
    "aria-invalid": invalid.includes(name),
    "aria-describedby": invalid.includes(name) ? `inquiry-${name}-error` : undefined,
    onInput: () => setInvalid((current) => current.filter((item) => item !== name)),
  });
  const error = (name: FieldName) =>
    invalid.includes(name) && <span className={styles.error} id={`inquiry-${name}-error`}>{inquiry.errors[name]}</span>;

  return (
    <section className={styles.wrap} id="contact">
      <div className={`dark ${styles.panel}`}>
        <div className={styles.intro}>
          <h2 className="h2" data-reveal="title">
            {inquiry.heading.main}
            <br />
            <span className="script" style={{ color: "var(--text-brand-secondary)" }}>{inquiry.heading.script}</span>
          </h2>
          <p className="lead" data-reveal="rise">{inquiry.intro}</p>
        </div>
        <form className={styles.form} data-reveal="fields" onSubmit={submit} noValidate>
          <div className={styles.field}>
            <label htmlFor="inquiry-name">{inquiry.name}</label>
            <input type="text" autoComplete="name" placeholder={inquiry.namePlaceholder} {...fieldProps("name")} />
            {error("name")}
          </div>
          <div className={styles.field}>
            <label htmlFor="inquiry-email">{inquiry.email}</label>
            <input type="email" autoComplete="email" placeholder={inquiry.emailPlaceholder} {...fieldProps("email")} />
            {error("email")}
          </div>
          <div className={styles.group} role="group" aria-labelledby="inquiry-interests">
            <p id="inquiry-interests">{inquiry.interests}</p>
            <div className={styles.chips}>
              {inquiry.interestOptions.map((option, index) => (
                <label key={index} className={styles.chip}><input type="checkbox" name="interests" value={index} />{option}</label>
              ))}
            </div>
          </div>
          <div className={styles.group} role="radiogroup" aria-labelledby="inquiry-budget">
            <p id="inquiry-budget">{inquiry.budget}</p>
            <div className={styles.chips}>
              {inquiry.budgetOptions.map((option, index) => (
                <label key={index} className={styles.chip}><input type="radio" name="budget" value={index} />{option}</label>
              ))}
            </div>
          </div>
          <div className={styles.field}>
            <label htmlFor="inquiry-message">{inquiry.message}</label>
            <textarea placeholder={inquiry.messagePlaceholder} {...fieldProps("message")} />
            {error("message")}
          </div>
          <button type="submit" className={buttonClass("primary", styles.submit)} disabled={status === "sending"}>
            <ButtonContent label={inquiry.submit} arrow />
          </button>
          {(status === "sent" || status === "failed" || status === "notConnected") && (
            <p role="status" className={status === "sent" ? undefined : styles.error}>{inquiry[status]}</p>
          )}
        </form>
      </div>
    </section>
  );
}
