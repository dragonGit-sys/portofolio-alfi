import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/archivo/wght.css";
import "@fontsource-variable/archivo/wght-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alfi Nur Danialin — Network & IT Infrastructure",
  description:
    "Portfolio of Alfi Nur Danialin, an informatics engineering graduate working in network and IT infrastructure: VLAN, NAT and MikroTik, Linux servers, CCTV, SPBU device audits and databases.",
  keywords: [
    "network engineer",
    "IT support",
    "MikroTik",
    "VLAN",
    "NAT",
    "Linux server",
    "CCTV",
    "PostgreSQL",
    "portfolio",
  ],
  openGraph: {
    title: "Alfi Nur Danialin — Network & IT Infrastructure",
    description:
      "Networks kept up, secure and documented. Projects, experience and certification of Alfi Nur Danialin.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
