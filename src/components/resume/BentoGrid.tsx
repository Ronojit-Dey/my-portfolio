import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { SECTIONS, SKILLS, type ResumeItem, type ResumeSection, type Skill } from "@/lib/resumeData";

const EASE = "550ms cubic-bezier(0.65, 0, 0.35, 1)";

/* ---------- pieces ---------- */

function SkillChips({ skills, active }: { skills: Skill[]; active: Skill | null }) {
  if (skills.length === 0) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {skills.map((s) => (
        <span
          key={s}
          className={`border-2 border-black px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${
            active === s ? "bg-[#ff5c00] text-black" : "bg-black text-[#24fde8]"
          }`}
        >
          {s}
        </span>
      ))}
    </div>
  );
}

function ItemCard({ item, activeSkill }: { item: ResumeItem; activeSkill: Skill | null }) {
  return (
    <article className="border-4 border-black bg-white p-4 text-black shadow-[4px_4px_0_#000]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-base font-black uppercase leading-tight md:text-lg">{item.title}</h3>
          {item.org && (
            <div className="mt-0.5 break-words font-mono text-[11px] font-bold uppercase text-black/50">
              {item.org}
            </div>
          )}
        </div>
        <span className="border-2 border-black bg-[#ffe170] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider">
          {item.period}
        </span>
      </div>

      {item.metric && (
        <div className="mt-3">
          <span className="inline-block border-2 border-black bg-[#24fde8] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider">
            {item.metric}
          </span>
        </div>
      )}

      <ul className="mt-3 space-y-1.5 border-t-2 border-black/10 pt-3 font-mono text-[13px] leading-relaxed">
        {item.points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-[#ff5c00]">▸</span>
            <span className="min-w-0 break-words">{p}</span>
          </li>
        ))}
      </ul>

      <SkillChips skills={item.skills} active={activeSkill} />
    </article>
  );
}

function SkillStrip({
  section,
  activeSkill,
  matches,
  onToggleSkill,
  onClearSkill,
}: {
  section: ResumeSection;
  activeSkill: Skill | null;
  matches: number;
  onToggleSkill: (s: Skill) => void;
  onClearSkill: () => void;
}) {
  return (
    <div className="shrink-0 border-b-4 border-black bg-[#f9f9f9] px-3 py-2.5 md:px-4">
      <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-black/50">
        <span>SKILL FILTER — ISOLATE PROOF</span>
        <span className="text-black">
          {activeSkill ? `${matches}/${section.items.length} MATCH` : `${section.items.length} ENTRIES`}
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {SKILLS.map((s) => {
          const count = section.items.filter((it) => it.skills.includes(s)).length;
          const on = activeSkill === s;
          const disabled = count === 0 && !on;
          return (
            <button
              key={s}
              type="button"
              disabled={disabled}
              onClick={() => onToggleSkill(s)}
              aria-pressed={on}
              className={`flex items-center gap-1.5 border-2 border-black px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider shadow-[3px_3px_0_#000] transition-transform ${
                on
                  ? "bg-[#ff5c00] text-black"
                  : "bg-[#0a0a0a] text-white hover:bg-[#24fde8] hover:text-black"
              } ${disabled ? "cursor-not-allowed opacity-35 shadow-none" : "hover:-translate-x-px hover:-translate-y-px active:translate-x-px active:translate-y-px active:shadow-none"}`}
            >
              {s}
              <span className={`border border-current px-1 text-[10px] leading-4 ${on ? "" : "opacity-70"}`}>{count}</span>
            </button>
          );
        })}
        {activeSkill && (
          <button
            type="button"
            onClick={onClearSkill}
            className="border-2 border-black bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-black shadow-[3px_3px_0_#000]"
          >
            ✕ CLEAR
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- main component ---------- */

interface BentoGridProps {
  activeSection: number;
  onSelectSection: (i: number) => void;
  activeSkill: Skill | null;
  onToggleSkill: (s: Skill) => void;
  onClearSkill: () => void;
}

/**
 * Accordion-style bento: all six modules stay in a fixed order. On desktop the
 * active one grows to fill the panel and the other five compress into 44px strips.
 * The morph is a pure-CSS transition on grid-template-rows, no animation library.
 * On mobile the strips simply stack and the active module opens in place.
 */
export default function BentoGrid({
  activeSection,
  onSelectSection,
  activeSkill,
  onToggleSkill,
  onClearSkill,
}: BentoGridProps) {
  const rows = SECTIONS.map((_, i) => (i === activeSection ? "1fr" : "0fr")).join(" ");
  const gridStyle: CSSProperties = { gridTemplateRows: rows, transition: `grid-template-rows ${EASE}` };

  return (
    <div
      className="flex flex-col gap-2.5 p-3 pb-4 pr-4 lg:grid lg:h-full lg:gap-2.5 lg:p-4 lg:pb-5 lg:pr-5"
      style={gridStyle}
    >
      {SECTIONS.map((section, i) => {
        const active = i === activeSection;
        const hasSkills = section.items.some((it) => it.skills.length > 0);
        const visible = activeSkill ? section.items.filter((it) => it.skills.includes(activeSkill)) : section.items;
        const inertProps = active ? {} : { inert: true as never };

        return (
          <article
            key={section.num}
            className={`flex min-h-[44px] min-w-0 flex-col overflow-hidden border-4 border-black ${
              active
                ? "bg-white shadow-[6px_6px_0_#ff5c00]"
                : "bg-white shadow-[4px_4px_0_#3f3f46]"
            }`}
            style={{ transition: `box-shadow ${EASE}` }}
          >
            {/* header: the whole bar is the button on inactive tiles */}
            <button
              type="button"
              onClick={() => onSelectSection(i)}
              aria-expanded={active}
              aria-controls={`module-${section.num}`}
              className={`group flex min-h-9 w-full shrink-0 items-center gap-3 px-3 py-1 text-left ${
                active
                  ? "cursor-default border-b-4 border-black bg-black text-white"
                  : "bg-white text-black hover:bg-[#24fde8]"
              }`}
              style={{ transition: `background-color 150ms ease-out` }}
            >
              <span
                className={`border-2 px-1.5 font-mono text-xs font-black ${
                  active ? "border-[#ff5c00] bg-[#ff5c00] text-black" : "border-black bg-black text-white"
                }`}
              >
                {section.num}
              </span>
              <span className="text-sm font-black uppercase tracking-wide">{section.faceLabel}</span>

              {active ? (
                <span className="ml-auto flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#24fde8]">
                  <span className="hidden sm:inline">{section.tagline}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 animate-pulse bg-[#ff5c00]" aria-hidden="true" />
                    ACTIVE
                  </span>
                </span>
              ) : (
                <ArrowUpRight
                  className="ml-auto h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={3}
                  aria-hidden="true"
                />
              )}
            </button>

            {/* body: always in the DOM on desktop (so the morph can animate), hidden on mobile when inactive */}
            <div
              id={`module-${section.num}`}
              {...inertProps}
              aria-hidden={!active}
              className={`min-h-0 flex-1 flex-col ${active ? "flex" : "hidden lg:flex"}`}
            >
              {hasSkills && (
                <SkillStrip
                  section={section}
                  activeSkill={activeSkill}
                  matches={visible.length}
                  onToggleSkill={onToggleSkill}
                  onClearSkill={onClearSkill}
                />
              )}

              <div className="min-h-0 flex-1 overflow-y-auto bg-[#f9f9f9] p-3 md:p-4">
                <div className="space-y-4">
                  {visible.length > 0 ? (
                    visible.map((it) => <ItemCard key={it.id} item={it} activeSkill={activeSkill} />)
                  ) : (
                    <div className="border-4 border-black bg-white p-5 text-center font-mono text-sm font-bold uppercase text-black shadow-[4px_4px_0_#000]">
                      NO PROOF FOR “{activeSkill}” IN THIS MODULE
                      <div className="mt-1 text-[11px] font-normal normal-case text-black/60">
                        Clear the filter or open another module.
                      </div>
                    </div>
                  )}
                </div>
                <div className="mt-4 border-t-2 border-black/10 pt-2 font-mono text-[10px] uppercase tracking-widest text-black/40">
                  END OF FILE — {section.num} // {section.faceLabel}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}