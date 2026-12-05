import type { Metadata } from "next";
import ResumeExplorer from "@/components/resume/ResumeExplorer";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Resume",
  description: `Interactive resume of ${siteConfig.name}, ${siteConfig.jobTitle} based in ${siteConfig.city}, ${siteConfig.country}.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return <ResumeExplorer />;
}