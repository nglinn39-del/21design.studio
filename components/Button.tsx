import { ButtonContent } from "./ButtonContent";
import { SiteLink } from "./SiteLink";
import styles from "./Button.module.css";

type Props = { href: string | null; variant?: "primary" | "secondary" | "accent"; arrow?: boolean; className?: string; children: string };

export const buttonClass = (variant: "primary" | "secondary" | "accent" = "primary", extra = "") =>
  `${styles.button} ${styles[variant]} ${extra}`.trim();

export function Button({ href, variant = "primary", arrow = false, className = "", children }: Props) {
  return (
    <SiteLink href={href} className={buttonClass(variant, className)}>
      <ButtonContent label={children} arrow={arrow} />
    </SiteLink>
  );
}
