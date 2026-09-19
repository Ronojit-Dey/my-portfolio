import Image from "next/image";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { trackEvent } from "@/lib/gtag";

type Tone = "neutral" | "accent";

interface FolderCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: Tone;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

const toneClasses: Record<
  Tone,
  {
    card: string;
    title: string;
    description: string;
    badge: string;
    badgeIcon: string;
    arrowBtn: string;
    arrowIcon: string;
    cta: string;
  }
> = {
  neutral: {
    card: "bg-surface-container-highest", // Clean off-white/light gray framework
    title: "text-on-background",
    description: "text-on-surface-variant",
    badge: "bg-on-background",
    badgeIcon: "text-white",
    arrowBtn: "bg-primary-container",
    arrowIcon: "text-black",
    cta: "bg-white text-on-background",
  },
  accent: {
    card: "bg-primary-container", // Bright Neo-Brutalism Orange framework
    title: "text-white",
    description: "text-white/90",
    badge: "bg-on-primary-container",
    badgeIcon: "text-primary-container",
    arrowBtn: "bg-white",
    arrowIcon: "text-black",
    cta: "bg-on-primary-container text-primary-container",
  },
};

export default function FolderCard({
  title,
  description,
  icon: Icon,
  tone,
  image,
  ctaLabel,
  ctaHref,
}: FolderCardProps) {
  const t = toneClasses[tone];

  return (
    <div className="relative group pt-6">
      {/* Structural Shadow Layer: Replicates the folder silhouette with perfect synchronization */}
      <div
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 md:translate-x-3 md:translate-y-3 bg-black rounded-tl-[24px] rounded-bl-lg rounded-br-lg"
        style={{
          clipPath: "polygon(0% 0%, 65% 0%, 65% 24px, 100% 24px, 100% 100%, 0% 100%)"
        }}
        aria-hidden="true"
      />

      {/* Main Folder Container Box */}
      <div
        className={`relative border-4 border-black rounded-tl-[24px] rounded-bl-lg rounded-br-lg ${t.card} p-3 sm:p-4 md:p-6 flex flex-col h-full z-10`}
        style={{
          clipPath: "polygon(0% 0%, 65% 0%, 65% 24px, 100% 24px, 100% 100%, 0% 100%)"
        }}
      >
        {/* Top Header Grid Alignment Row */}
        <div className="flex justify-between items-center mb-4 mt-2">
          <div className={`w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded border-2 border-black ${t.badge}`}>
            <Icon className={t.badgeIcon} size={18} strokeWidth={2.5} />
          </div>
        </div>

        {/* Thumbnail Preview Picture Window */}
        <div className="relative w-full h-24 sm:h-32 md:h-44 border-2 md:border-4 border-black mb-4 overflow-hidden bg-black shrink-0">
          <Image src={image} alt={`${title} preview`} fill className="object-cover" priority />
        </div>

        {/* Details Wrapper Zone with Overflow Protection */}
        <div className="flex flex-col flex-grow min-w-0">
          <h3 className={`font-display text-[11px] sm:text-[14px] md:text-headline-md uppercase mb-2 break-words leading-tight tracking-tight ${t.title}`}>
            {title}
          </h3>
          <p className={`font-body text-[10px] sm:text-xs md:text-body-md mb-4 line-clamp-4 md:line-clamp-none flex-grow ${t.description}`}>
            {description}
          </p>
        </div>

        {/* Action Link Utility Trigger Button */}
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("project_click", {
              project_title: title,
              link_type: ctaLabel === "GITHUB_REPOSITORY" ? "github" : "live_demo",
            })
          }
          className={`block text-center py-2 md:py-3 border-2 md:border-4 border-black font-display text-[10px] sm:text-xs md:text-button-text uppercase tracking-wide shadow-neo-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo ${t.cta}`}
        >
          {ctaLabel === "GITHUB_REPOSITORY" ? "GITHUB" : ctaLabel}
        </a>
      </div>

      {/* The Floating Circle Arrow Component: Nested inside the stepped cutout zone */}
      <a
        href={ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("project_click", {
            project_title: title,
            link_type: ctaLabel === "GITHUB_REPOSITORY" ? "github" : "live_demo",
          })
        }
        className={`absolute top-0 right-1 md:right-3 w-7 h-7 md:w-11 md:h-11 rounded-full border-2 md:border-4 border-black flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-20 ${t.arrowBtn}`}
        aria-label={`Open ${title} link`}
      >
        <ArrowUpRight className={t.arrowIcon} size={16} strokeWidth={3} />
      </a>
    </div>
  );
}