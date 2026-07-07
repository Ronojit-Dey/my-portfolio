import type { Metadata } from "next";
import { Archivo_Narrow, Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo-narrow",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ENGINEER_CORE | Portfolio",
  description:
    "Architecting high-performance backends and data pipelines that turn raw chaos into actionable intelligence.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivoNarrow.variable} ${geist.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-background font-body text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
