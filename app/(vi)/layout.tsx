import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getDictionary } from "@/content/dictionary";
import { asset } from "@/lib/site";
import "@/app/globals.css";

export const metadata: Metadata = {
  ...getDictionary("vi").meta,
  icons: { icon: asset("/icon.svg") },
  alternates: { languages: { vi: "/", en: "/en" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
