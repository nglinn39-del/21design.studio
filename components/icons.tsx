import type { ReactNode } from "react";

function Icon({ box, size = box, children }: { box: number; size?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox={`0 0 ${box} ${box}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const MenuIcon = () => <Icon box={24}><path d="M4 8H20M4 16H20" /></Icon>;
export const CloseIcon = () => <Icon box={24}><path d="M6 6L18 18M18 6L6 18" /></Icon>;
export const ArrowUp = () => <Icon box={20}><path d="M10 15.8337V4.16699M5 9.16699L10 4.16699L15 9.16699" /></Icon>;
export const ArrowUpRight = ({ size = 16 }: { size?: number }) => <Icon box={16} size={size}><path d="M4.66663 11.3337L11.3333 4.66699M6 4.66699H11.3333V10.0003" /></Icon>;
export const MailIcon = () => <Icon box={18}><path d="M3 4.5H15V13.5H3V4.5ZM3 5.25L9 9.75L15 5.25" /></Icon>;
export const PhoneIcon = () => <Icon box={18}><path d="M4.875 3H7.125L8.25 6L6.75 7.125C7.57676 8.95647 9.04353 10.4232 10.875 11.25L12 9.75L15 10.875V13.125C15 13.5228 14.842 13.9044 14.5607 14.1857C14.2794 14.467 13.8978 14.625 13.5 14.625C10.8992 14.3756 8.4662 13.2288 6.6187 11.3813C4.77119 9.5338 3.62435 7.10084 3.375 4.5C3.375 4.10218 3.53304 3.72064 3.81434 3.43934C4.09564 3.15804 4.47718 3 4.875 3Z" /></Icon>;
export const PinIcon = () => <Icon box={18}><path d="M9 15.75C9 15.75 4.5 11.625 4.5 7.5C4.5 6.30653 4.97411 5.16193 5.81802 4.31802C6.66193 3.47411 7.80653 3 9 3C10.1935 3 11.3381 3.47411 12.182 4.31802C13.0259 5.16193 13.5 6.30653 13.5 7.5C13.5 11.625 9 15.75 9 15.75Z" /><circle cx="9" cy="7.5" r="1.65" /></Icon>;
