import { siteConfig } from "@/lib/siteConfig";

/** Resume PDF inside /public */
export const RESUME_PDF_PATH = "/Ranajit_Dey_Resume.pdf";

export const SKILLS = ["Python", "SQL", "Next.js", "Playwright", "GA4 & SEO"] as const;
export type Skill = (typeof SKILLS)[number];

export interface ResumeItem {
  id: string;
  title: string;
  org?: string;
  period: string;
  metric?: string;
  points: string[];
  skills: Skill[]; // drives the skill filter; leave [] for items without a skill tag
}

export interface ResumeSection {
  num: string;
  label: string; // printed on the cube face, pill and bento tile
  faceLabel: string; // module header
  tagline: string;
  items: ResumeItem[];
}

export const CANDIDATE = {
  name: siteConfig.name.toUpperCase(),
  role: siteConfig.jobTitle.toUpperCase(),
  location: `${siteConfig.city}, ${siteConfig.region}`.toUpperCase(),
  availability: siteConfig.workMode.toUpperCase(),
};

/*
 * Entries marked PLACEHOLDER are sample text: replace them with your real details.
 * The "Personal portfolio" and "Interactive resume" projects describe work you
 * actually built, so you can keep or edit those.
 * Order matters: index 0..5 is what the cube, the pills and the bento tiles use.
 */
export const SECTIONS: ResumeSection[] = [
  {
    num: "01",
    label: "PROFILE",
    faceLabel: "PROFILE",
    tagline: "WHO, WHAT, WHY",
    items: [
      {
        id: "profile-summary",
        title: "SUMMARY",
        period: "2024 — NOW",
        metric: "DATA + WEB",
        points: [
          "PLACEHOLDER: Data analyst based in Kolkata who turns raw data into dashboards and decisions people can act on.",
          "PLACEHOLDER: Comfortable end to end: SQL and Python for the analysis, Next.js for shipping the product around it.",
          "PLACEHOLDER: Moving toward data engineering: pipelines, automation and reliable reporting.",
        ],
        skills: ["Python", "SQL", "Next.js"],
      },
      {
        id: "profile-facts",
        title: "QUICK FACTS",
        period: "STATUS",
        points: [
          "BASE: Kolkata, West Bengal, India (IST, UTC+5:30).",
          "WORK MODE: Open to remote.",
          "FOCUS: Analytics, automation, web performance and search visibility.",
        ],
        skills: ["Python", "SQL", "Playwright", "GA4 & SEO"],
      },
    ],
  },
  {
    num: "02",
    label: "EXPERIENCE",
    faceLabel: "EXPERIENCE",
    tagline: "EMPLOYMENT RECORD",
    items: [
      {
        id: "exp-1",
        title: "DATA ANALYST",
        org: "COMPANY_NAME (PLACEHOLDER)",
        period: "MM/YYYY — PRESENT",
        metric: "−XX% REPORTING TIME",
        points: [
          "PLACEHOLDER: Automated a weekly reporting workflow in Python, cutting manual effort from hours to minutes.",
          "PLACEHOLDER: Wrote SQL models that gave the team one trusted source for revenue and retention numbers.",
          "PLACEHOLDER: Built dashboards used in weekly reviews by non-technical stakeholders.",
        ],
        skills: ["Python", "SQL"],
      },
      {
        id: "exp-2",
        title: "QA / AUTOMATION INTERN",
        org: "COMPANY_NAME (PLACEHOLDER)",
        period: "MM/YYYY — MM/YYYY",
        metric: "XX TESTS AUTOMATED",
        points: [
          "PLACEHOLDER: Wrote Playwright end-to-end tests for the main user flows and ran them in CI.",
          "PLACEHOLDER: Reported and triaged defects with clear reproduction steps.",
        ],
        skills: ["Playwright", "Python"],
      },
    ],
  },
  {
    num: "03",
    label: "PROJECTS",
    faceLabel: "PROJECTS",
    tagline: "THINGS I BUILT",
    items: [
      {
        id: "proj-portfolio",
        title: "PERSONAL PORTFOLIO",
        org: "ranajitdey.vercel.app",
        period: "2026",
        metric: "LIVE ON VERCEL",
        points: [
          "Built with Next.js App Router and Tailwind: a modular neo-brutalist design system with a 3D city map section.",
          "Contact form on Resend with honeypot, time-trap and spam-word flagging, so junk is caught but real messages still arrive.",
          "Set up GA4, Microsoft Clarity and Search Console, plus JSON-LD, a sitemap and per-page canonical URLs for search visibility.",
        ],
        skills: ["Next.js", "GA4 & SEO"],
      },
      {
        id: "proj-dossier",
        title: "INTERACTIVE RESUME",
        org: "THIS PAGE",
        period: "2026",
        metric: "WEBGL + BENTO UI",
        points: [
          "A three.js cube and a bento grid kept in sync: rotate or click a face and the matching module expands.",
          "Full cleanup on unmount and a non-WebGL fallback, so it degrades gracefully.",
        ],
        skills: ["Next.js"],
      },
      {
        id: "proj-analytics",
        title: "SALES ANALYTICS DASHBOARD",
        org: "PLACEHOLDER",
        period: "YYYY",
        metric: "XX K ROWS MODELLED",
        points: [
          "PLACEHOLDER: Cleaned a messy dataset with Python and modelled it in SQL for trend and cohort analysis.",
          "PLACEHOLDER: Published an interactive dashboard with the three insights that mattered most.",
        ],
        skills: ["Python", "SQL"],
      },
    ],
  },
  {
    num: "04",
    label: "SKILLS",
    faceLabel: "SKILLS",
    tagline: "TOOLBOX",
    items: [
      {
        id: "skills-data",
        title: "DATA & ANALYSIS",
        period: "CORE",
        points: [
          "Python: pandas, data cleaning, automation scripts.",
          "SQL: joins, window functions, reporting queries.",
        ],
        skills: ["Python", "SQL"],
      },
      {
        id: "skills-web",
        title: "WEB & GROWTH",
        period: "CORE",
        points: [
          "Next.js and Tailwind for production sites.",
          "GA4, Search Console and on-page SEO for measurement and visibility.",
        ],
        skills: ["Next.js", "GA4 & SEO"],
      },
      {
        id: "skills-qa",
        title: "TESTING",
        period: "WORKING",
        points: ["Playwright end-to-end testing and basic CI runs."],
        skills: ["Playwright"],
      },
    ],
  },
  {
    num: "05",
    label: "CERTS",
    faceLabel: "CERTS",
    tagline: "COURSES & CERTIFICATES",
    items: [
      {
        id: "cert-1",
        title: "SQL FOR DATA ANALYSIS",
        org: "PLATFORM (PLACEHOLDER)",
        period: "YYYY",
        points: ["PLACEHOLDER: Covered joins, aggregation, window functions and query optimisation."],
        skills: ["SQL"],
      },
      {
        id: "cert-2",
        title: "PYTHON FOR DATA SCIENCE",
        org: "PLATFORM (PLACEHOLDER)",
        period: "YYYY",
        points: ["PLACEHOLDER: pandas, data visualisation and basic statistics."],
        skills: ["Python"],
      },
      {
        id: "cert-3",
        title: "GOOGLE ANALYTICS",
        org: "PLATFORM (PLACEHOLDER)",
        period: "YYYY",
        points: ["PLACEHOLDER: GA4 setup, events, conversions and reporting."],
        skills: ["GA4 & SEO"],
      },
    ],
  },
  {
    num: "06",
    label: "EDUCATION",
    faceLabel: "EDUCATION",
    tagline: "ACADEMIC RECORD",
    items: [
      {
        id: "edu-1",
        title: "DEGREE / PROGRAM",
        org: "INSTITUTION (PLACEHOLDER)",
        period: "YYYY — YYYY",
        metric: "GRADE / CGPA",
        points: [
          "PLACEHOLDER: Relevant coursework: databases, statistics, programming.",
          "PLACEHOLDER: Final-year project or thesis, one line.",
        ],
        skills: ["Python", "SQL"],
      },
      {
        id: "edu-2",
        title: "HIGHER SECONDARY",
        org: "SCHOOL (PLACEHOLDER)",
        period: "YYYY",
        points: ["PLACEHOLDER: Stream and board."],
        skills: [],
      },
    ],
  },
];