"use client";

import FramedBox from "@/ui/FramedBox";
import { experienceEntries } from "@/lib/data";

const markerBg = {
  primary: "bg-primary-container",
  secondary: "bg-secondary-fixed",
};

// Pure target overrides that ignore internal FramedBox defaults
const cardThemes = {
  light: {
    container: "bg-white text-black p-4 md:p-6 rounded-none h-full w-full",
    subtitle: "text-gray-600",
    bullets: "text-gray-800 border-gray-200",
    bulletDot: "text-primary-container",
    tagBorder: "border-black bg-white text-black",
    periodBadge: "bg-black text-white border-black",
  },
  dark: {
    container: "bg-black text-white p-4 md:p-6 rounded-none h-full w-full -m-[1px]", // Small negative margin fixes double-border overlap
    subtitle: "text-gray-400",
    bullets: "text-gray-300 border-white/20",
    bulletDot: "text-secondary-fixed",
    tagBorder: "border-white bg-black text-white",
    periodBadge: "bg-white text-black border-white",
  },
};

export default function Experience() {
  return (
    // Increased from max-w-4xl to max-w-5xl to dynamically widen the cards across your layout
    <section className="py-margin-lg px-4 max-w-6xl mx-auto" id="experience">
      <h2 className="font-display text-headline-sm md:text-headline-lg uppercase mb-margin-md border-l-8 border-black pl-4">
        EXPERIENCE_LOG
      </h2>

      {/* Structural Timeline Vertical Bar */}
      <div className="relative pl-6 md:pl-12 border-l-4 border-black space-y-8 ml-2 md:ml-4">
        {experienceEntries.map((entry) => {
          const theme = cardThemes[entry.themeStyle];

          return (
            <div className="relative w-full" key={entry.role}>
              {/* Timeline Flow Node Pin */}
              <div
                className={`absolute -left-[38px] md:-left-[52px] top-6 w-5 h-5 md:w-6 md:h-6 border-4 border-black z-20 ${markerBg[entry.markerTone]}`}
              />

              {/* Force clean layout structure onto FramedBox wrapper */}
              <FramedBox className="p-0 overflow-hidden w-full bg-transparent">
                <div className={theme.container}>
                  
                  {/* Header Information Row */}
                  <div className="flex flex-col md:flex-row justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-display text-base md:text-headline-md uppercase tracking-tight">
                        {entry.role}
                      </h3>
                      <h4 className={`font-display text-xs md:text-sm uppercase tracking-wide mt-1 ${theme.subtitle}`}>
                        {entry.company}
                      </h4>
                    </div>
                    <span className={`font-mono text-[10px] md:text-label-mono px-3 py-1 self-start border-2 font-bold ${theme.periodBadge}`}>
                      {entry.period}
                    </span>
                  </div>

                  {/* Structured Performance Points */}
                  <ul className="space-y-2 mb-6 font-body text-xs md:text-body-md list-none">
                    {entry.bulletPoints.map((point, i) => (
                      <li key={i} className={`flex items-start gap-2 border-l-2 pl-3 py-0.5 ${theme.bullets}`}>
                        <span className={`font-black select-none ${theme.bulletDot}`}>•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technical Stack Tags Footer */}
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`font-mono text-[10px] md:text-xs border-2 px-2 py-0.5 font-bold ${theme.tagBorder}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              </FramedBox>
            </div>
          );
        })}
      </div>
    </section>
  );
}