import type { Metadata } from "next";
import { Archivo_Narrow, Geist, JetBrains_Mono } from "next/font/google";
import Analytics from "@/components/Analytics";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";

// const SITE_URL = "https://ranajitdey.vercel.app";


// export const metadata: Metadata = {
//   metadataBase: new URL(SITE_URL),
//   title: "RANAJIT_DEY | Portfolio",
//   description:
//     "Architecting high-performance backends and data pipelines that turn raw chaos into actionable intelligence.",
//   verification: {
//     google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
//   },
//   openGraph: {
//     title: "RANAJIT_DEY | Portfolio",
//     description:
//       "Architecting high-performance backends and data pipelines that turn raw chaos into actionable intelligence.",
//     url: SITE_URL,
//     siteName: "RANAJIT_DEY",
//     images: [
//       {
//         url: "/og-image.webp",
//         width: 1200,
//         height: 630,
//         alt: "RANAJIT_DEY — Software Engineer & Architect Portfolio",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "RANAJIT_DEY | Portfolio",
//     description:
//       "Architecting high-performance backends and data pipelines that turn raw chaos into actionable intelligence.",
//     images: ["/og-image.webp"],
//   },
// };

const pageTitle = `${siteConfig.name} | ${siteConfig.jobTitle} in ${siteConfig.city}, ${siteConfig.country}`;
const pageDescription = `${siteConfig.name} is a ${siteConfig.jobTitle} based in ${siteConfig.city}, ${siteConfig.region}, ${siteConfig.country}. Development, automation and data analytics. Open to remote work.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: pageTitle, template: `%s | ${siteConfig.name}` },
  description: pageDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: pageTitle }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og-image.webp"],
  },
};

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


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivoNarrow.variable} ${geist.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body 
        className="bg-background font-body text-on-surface antialiased"
        suppressHydrationWarning
      >
        {children}
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  );
}
