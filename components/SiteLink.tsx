import type { ReactNode } from "react";

type Props = { href: string | null; className?: string; children: ReactNode; onClick?: () => void; current?: boolean };

/** Liên kết trong trang hoặc ra ngoài. Địa chỉ `null` thì chỉ hiện chữ. */
export function SiteLink({ href, className, children, onClick, current }: Props) {
  if (href === null) {
    return (
      <a className={className} aria-disabled="true">
        {children}
      </a>
    );
  }
  const external = href.startsWith("http");
  return (
    <a className={className} href={href} aria-current={current ? "page" : undefined} onClick={onClick} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}
