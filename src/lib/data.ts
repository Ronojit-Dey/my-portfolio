import {
  Code2,
  BarChart3,
  Database,
  Settings2,
  Terminal,
  LineChart,
  PieChart,
  Layers,
  Share2,
  TrendingUp,
  LayoutGrid,
  Search,
  Cpu,
  CheckCircle2,
  GitBranch,
  Globe,
  Brain,
  type LucideIcon,
} from "lucide-react";

export interface TechItem {
  name: string;
  icon: LucideIcon;
  level: string; // Used for a structural neo-brutalism indicator meter
}

export interface TechCategory {
  groupName: string;
  description: string;
  items: TechItem[];
}

export const techMatrix: TechCategory[] = [
  {
    groupName: "INGEST_&_COMPUTE",
    description: "Core programming layers and automation scripts",
    items: [
      { name: "PYTHON", icon: Code2, level: "90%" },
      { name: "FASTAPI", icon: Cpu, level: "75%" },
      { name: "GO_LANG", icon: Terminal, level: "60%" },
      { name: "GIT/VERSION", icon: GitBranch, level: "85%" },
    ],
  },
  {
    groupName: "STORE_&_MANAGE",
    description: "Database architectures and structured query environments",
    items: [
      { name: "SQL", icon: Database, level: "90%" },
      { name: "POSTGRESQL", icon: Layers, level: "85%" },
      { name: "MYSQL", icon: Database, level: "80%" },
      { name: "AUTOMATION", icon: Settings2, level: "85%" },
    ],
  },
  {
    groupName: "ANALYZE_&_VISUALIZE",
    description: "Data intelligence tools and analytics processing engines",
    items: [
      { name: "PANDAS / NUMPY", icon: BarChart3, level: "90%" },
      { name: "POWER_BI / EXCEL", icon: PieChart, level: "85%" },
      { name: "DATA_VIS (MATPLOTLIB)", icon: LineChart, level: "85%" },
      { name: "GA4 / SEO_AUDIT", icon: Search, level: "80%" },
    ],
  },
];

export interface StackItem {
  label: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "tertiary" | "neutral";
}


export const stackItems: StackItem[] = [
  { label: "PYTHON", icon: Code2, tone: "primary" },
  { label: "PANDAS", icon: BarChart3, tone: "secondary" },
  { label: "SQL", icon: Database, tone: "tertiary" },
  { label: "AUTOMATION", icon: Settings2, tone: "neutral" },
  { label: "GO_LANG", icon: Terminal, tone: "primary" },
  { label: "DATA_VIS", icon: LineChart, tone: "secondary" },
];

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  bulletPoints: string[];
  tags: string[];
  markerTone: "primary" | "secondary";
  themeStyle: "light" | "dark"; // Controls the contrast theme injection
}

export const experienceEntries: ExperienceEntry[] = [
  {
    role: "Operations Executive",
    company: "INTRASOFT TECHNOLOGIES / 123GREETINGS",
    period: "NOV 2025 – PRESENT",
    bulletPoints: [
      "Optimized website audit scores from 45 to 90+ across SEO, accessibility, and performance metrics.",
      "Conducted end-to-end web and mobile QA testing (Android & iOS) ensuring stable production deployments.",
      "Monitored performance loops and user actions using GA4, Google Tag Manager, and Search Console.",
      "Managed ticket lifecycles and coordinated with developers using Git/GitHub workflows for issue validation.",
      "Created daily operational tracking systems and analytical reporting dashboards inside Excel."
    ],
    tags: ["WEB_QA", "SEO_AUDITS", "GA4", "MOBILE_TESTING", "GIT_WORKFLOWS"],
    markerTone: "primary",
    themeStyle: "light" // White card theme
  },
  {
    role: "Data Science Intern",
    company: "RENU SHARMA FOUNDATION (REMOTE)",
    period: "AUG 2025 – OCT 2025",
    bulletPoints: [
      "Engineered machine learning models to predict product pricing, evaluating R² and error metrics.",
      "Performed Exploratory Data Analysis (EDA) and visualization on large product sales datasets.",
      "Designed and solved structured SQL analytical queries for data extraction and database handling.",
      "Collaborated in a development team to engineer an AutoML platform using a shared GitHub repository."
    ],
    tags: ["MACHINE_LEARNING", "PYTHON", "SQL", "EDA", "AUTO_ML"],
    markerTone: "secondary",
    themeStyle: "dark" // High-contrast inverted dark theme
  }
];

export interface ProjectEntry {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

// Exactly 6 target portfolio item repositories
export const projectEntries: ProjectEntry[] = [
  {
    title: "NEURAL_NET_VISUALIZER",
    description: "An open-source React & Three.js platform for visualizing multi-layer perceptron training cycles in 3D space with real-time gradient maps.",
    icon: Brain,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBU3Bt5o0RPulyhSEYk8bcKIYMioh6ugs_fNkVg8-gpLn07Q8nWz-EWo9WH6gsOpnQ99TwiST7pQTVRLhXbLZgSrCfcxxXSugNwNUD6r0M-mPRONr4GXIowL5v_QOnxZdvFNLCre-nJtVapy2ByJgjvLlV8nsJdMkEjk8h-EsWcYHCtLBXBkeJIwKib6hSlMpjq_FiubYpV8la9xEHgfCGfNek9oVDrATT_bCsyPwTqhLhGbdY9U0FdA",
    ctaLabel: "GITHUB_REPOSITORY",
    ctaHref: "#",
  },
  {
    title: "AUTO_SCRAPE_DB",
    description: "Distributed Python scraper with automatic proxy rotation and SQL data validation schemas.",
    icon: Database,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2xeAmkZm2NuoaEWMC45b1vxzoXXSEhznCfLhVeAYZUCPPxeXO0x1jQz6kOWBvpTQaYtxCdinMjY-cSY3ze613sm7dnsshC_QjO_CeeaG0QVvZOtTrh2gkm1yQy-ALZhXrUnTwfXY8dubYEOydIjYYCJWgltBhsTT20VsZDh-xCguWBCcKRpamYmLaOrscxXUeKDOl4rr3j2yCyyFqXtUtj8qOhb3GRdS84X8O3_JrSGDU22HpXlDd7w",
    ctaLabel: "GITHUB_REPOSITORY",
    ctaHref: "#",
  },
  {
    title: "ALGO_TRADER_01",
    description: "Backtesting engine for HFT strategies using historical market depth data and Pandas optimization.",
    icon: TrendingUp,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBU3Bt5o0RPulyhSEYk8bcKIYMioh6ugs_fNkVg8-gpLn07Q8nWz-EWo9WH6gsOpnQ99TwiST7pQTVRLhXbLZgSrCfcxxXSugNwNUD6r0M-mPRONr4GXIowL5v_QOnxZdvFNLCre-nJtVapy2ByJgjvLlV8nsJdMkEjk8h-EsWcYHCtLBXBkeJIwKib6hSlMpjq_FiubYpV8la9xEHgfCGfNek9oVDrATT_bCsyPwTqhLhGbdY9U0FdA",
    ctaLabel: "GITHUB_REPOSITORY",
    ctaHref: "#",
  },
  {
    title: "QA_WORKBENCH_CORE",
    description: "A fast automated framework for UI element overlap detection using FastAPI, OpenCV, and automated black-box regression algorithms.",
    icon: CheckCircle2,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2xeAmkZm2NuoaEWMC45b1vxzoXXSEhznCfLhVeAYZUCPPxeXO0x1jQz6kOWBvpTQaYtxCdinMjY-cSY3ze613sm7dnsshC_QjO_CeeaG0QVvZOtTrh2gkm1yQy-ALZhXrUnTwfXY8dubYEOydIjYYCJWgltBhsTT20VsZDh-xCguWBCcKRpamYmLaOrscxXUeKDOl4rr3j2yCyyFqXtUtj8qOhb3GRdS84X8O3_JrSGDU22HpXlDd7w",
    ctaLabel: "GITHUB_REPOSITORY",
    ctaHref: "#",
  },
  {
    title: "TALK_TO_PDF_LLM",
    description: "An intelligent document chat platform utilizing Hugging Face open-source language models and FAISS index vectors for deep query context.",
    icon: Terminal,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBU3Bt5o0RPulyhSEYk8bcKIYMioh6ugs_fNkVg8-gpLn07Q8nWz-EWo9WH6gsOpnQ99TwiST7pQTVRLhXbLZgSrCfcxxXSugNwNUD6r0M-mPRONr4GXIowL5v_QOnxZdvFNLCre-nJtVapy2ByJgjvLlV8nsJdMkEjk8h-EsWcYHCtLBXBkeJIwKib6hSlMpjq_FiubYpV8la9xEHgfCGfNek9oVDrATT_bCsyPwTqhLhGbdY9U0FdA",
    ctaLabel: "GITHUB_REPOSITORY",
    ctaHref: "#",
  },
  {
    title: "SEO_AUDIT_TRACKER",
    description: "An optimization logger tracking core web vitals, indexation maps, and search impressions connected to GA4 API loops.",
    icon: Search,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2xeAmkZm2NuoaEWMC45b1vxzoXXSEhznCfLhVeAYZUCPPxeXO0x1jQz6kOWBvpTQaYtxCdinMjY-cSY3ze613sm7dnsshC_QjO_CeeaG0QVvZOtTrh2gkm1yQy-ALZhXrUnTwfXY8dubYEOydIjYYCJWgltBhsTT20VsZDh-xCguWBCcKRpamYmLaOrscxXUeKDOl4rr3j2yCyyFqXtUtj8qOhb3GRdS84X8O3_JrSGDU22HpXlDd7w",
    ctaLabel: "GITHUB_REPOSITORY",
    ctaHref: "#",
  },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  { question: "WHAT IS YOUR PREFERRED STACK?", answer: "Primary focus on Python for data/automation, Go for performance backends, and React for specialized internal tooling." },
  { question: "ARE YOU OPEN TO FREELANCE?", answer: "Yes. I specialize in building MVP backends, data scrapers, and automation pipelines for startups and scale-ups." },
  { question: "WHERE ARE YOU LOCATED?", answer: "Operating from a remote terminal in Berlin, Germany. Available for global collaboration in GMT/EST timezones." },
];

export const tickerStatus = [
  { label: "SYSTEM STATUS:", value: "AVAILABLE_FOR_NEW_OPPORTUNITIES" },
  { label: "LATENCY:", value: "24MS" },
  { label: "UPTIME:", value: "99.9%" },
  { label: "BUILD:", value: "STABLE_ARCH_01" },
];