import {
  Code2,
  BarChart3,
  Database,
  Settings2,
  Terminal,
  LineChart,
  Share2,
  TrendingUp,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";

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
  description: string;
  tags: string[];
  markerTone: "primary" | "secondary";
}

export const experienceEntries: ExperienceEntry[] = [
  {
    role: "Lead Data Engineer",
    company: "QUANTUM_FLOW SOLUTIONS",
    period: "2022 - PRESENT",
    description:
      "Scaled real-time data pipelines processing 2TB+ daily. Implemented automated anomaly detection reducing latency by 40%.",
    tags: ["APACHE_KAFKA", "PYSPARK", "AWS_REDSHIFT"],
    markerTone: "primary",
  },
  {
    role: "Backend Architect",
    company: "NEXUS_CORE SYSTEMS",
    period: "2020 - 2022",
    description:
      "Built high-concurrency microservices in Go. Engineered custom ORM layer for legacy database integration.",
    tags: ["GOLANG", "POSTGRES", "DOCKER"],
    markerTone: "secondary",
  },
];

export interface ProjectEntry {
  title: string;
  description: string;
  icon: LucideIcon;
  span: "large" | "small";
  bg: string;
  textColor: string;
  actions: { label: string; tone: "black" | "white" | "primary" }[];
  image?: string;
}

export const projectEntries: ProjectEntry[] = [
  {
    title: "NEURAL_NET VISUALIZER_V4",
    description:
      "An open-source React & Three.js platform for visualizing multi-layer perceptron training cycles in 3D space with real-time gradient maps.",
    icon: Share2,
    span: "large",
    bg: "bg-primary-container",
    textColor: "text-white",
    actions: [
      { label: "SOURCE", tone: "black" },
      { label: "LIVE_DEMO", tone: "white" },
    ],
  },
  {
    title: "AUTO_SCRAPE_DB",
    description:
      "Distributed Python scraper with automatic proxy rotation and SQL data validation schemas.",
    icon: LayoutGrid,
    span: "small",
    bg: "bg-secondary-fixed",
    textColor: "text-black",
    actions: [{ label: "VIEW_DETAILS", tone: "black" }],
  },
  {
    title: "ALGO_TRADER_01",
    description:
      "Backtesting engine for HFT strategies using historical market depth data and Pandas optimization.",
    icon: TrendingUp,
    span: "small",
    bg: "bg-tertiary-fixed",
    textColor: "text-black",
    actions: [{ label: "VIEW_DETAILS", tone: "black" }],
  },
  {
    title: "ANALYTICS_DASHBOARD_UI",
    description: "A custom-built analytics framework for marketing attribution using D3.js and Go backends.",
    icon: LayoutGrid,
    span: "large",
    bg: "bg-surface-container-highest",
    textColor: "text-black",
    actions: [{ label: "DEMO_01", tone: "primary" }],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVFyqvehoPlVC7hVp9-_N3NI5HPP2qpHXEJmMGPbQFvzYbxYjaQmjwLR6bYxQMnpNEXS8vDi79UikfEtPZAMr-D6bYW6p_BtO6tL7A7pLycJsK1woKfYDeMKkhUXe5HPZEU6ghLZJx6LxrMoGo94i1CW0t7S5mIYtdETLKN-38XDm-NcmqdkPPg-YC9G6ct_CId401GvDsb0EyjauHKRPerdcQp7H3SdIzF7U12-q8b1U1Gwjdkq4Yzw",
  },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  {
    question: "WHAT IS YOUR PREFERRED STACK?",
    answer:
      "Primary focus on Python for data/automation, Go for performance backends, and React for specialized internal tooling. I leverage AWS and GCP for cloud infrastructure.",
  },
  {
    question: "ARE YOU OPEN TO FREELANCE?",
    answer:
      "Yes. I specialize in building MVP backends, data scrapers, and automation pipelines for startups and scale-ups.",
  },
  {
    question: "WHERE ARE YOU LOCATED?",
    answer:
      "Operating from a remote terminal in Berlin, Germany. Available for global collaboration in GMT/EST timezones.",
  },
];

export const tickerStatus = [
  { label: "SYSTEM STATUS:", value: "AVAILABLE_FOR_NEW_OPPORTUNITIES" },
  { label: "LATENCY:", value: "24MS" },
  { label: "UPTIME:", value: "99.9%" },
  { label: "BUILD:", value: "STABLE_ARCH_01" },
];
