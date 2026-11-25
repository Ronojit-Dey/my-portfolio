import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";
import SiteFooter from "@/components/SiteFooter"; // copy this import line from src/app/privacy/page.tsx


export const metadata: Metadata = {
  title: "404 | Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <main>
        <NotFoundContent />
      </main>
      <SiteFooter />
    </>
  );
}