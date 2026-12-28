import type { ReactNode } from "react";
import { SiteLink } from "./SiteLink";
import styles from "./Button.module.css";

type Props = { href: string | null; variant?: "primary" | "secondary" | "accent"; arrow?: boolean; className?: string; children: ReactNode };

export const buttonClass = (variant: "primary" | "secondary" | "accent" = "primary", extra = "") =>
  `${styles.button} ${styles[variant]} ${extra}`.trim();

export function Button({ href, variant = "primary", arrow = false, className = "", children }: Props) {
  return (
    <SiteLink href={href} className={buttonClass(variant, className)}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </SiteLink>
  );
}
