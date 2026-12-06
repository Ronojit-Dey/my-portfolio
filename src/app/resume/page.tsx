import type { Metadata } from "next";
import ResumeExplorer from "@/components/resume/ResumeExplorer";
import ResumeRevealOverlay from "@/ui/ResumeRevealOverlay";
import { REVEAL_GUARD_SCRIPT, REVEAL_ID } from "@/lib/resumeReveal";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Resume",
  description: `Interactive resume of ${siteConfig.name}, ${siteConfig.jobTitle} based in ${siteConfig.city}, ${siteConfig.country}.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      {/* The full page is always rendered underneath, so crawlers and screen readers get all content */}
      <ResumeRevealOverlay />
      {/* Must come right after the overlay: hides it before first paint on repeat visits */}
      <script dangerouslySetInnerHTML={{ __html: REVEAL_GUARD_SCRIPT }} />
      {/* Without JavaScript the overlay could never close, so hide it */}
      <noscript>
        <style>{`#${REVEAL_ID}{display:none!important}`}</style>
      </noscript>
      <ResumeExplorer />
    </>
  );
}