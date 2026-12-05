"use client";

import { useState } from "react";
import Link from "next/link";
import ResumeCube from "@/ui/ResumeCube";
import BentoGrid from "@/components/resume/BentoGrid";
import { CANDIDATE, RESUME_PDF_PATH, SECTIONS, type Skill } from "@/lib/resumeData";

// Pitch-black stage with a 32px architectural matrix; every 4th line is a touch brighter
const STAGE_BG = {
  backgroundColor: "#0a0a0a",
  backgroundImage:
    "linear-gradient(#1f1f23 1px, transparent 1px), linear-gradient(90deg, #1f1f23 1px, transparent 1px), linear-gradient(#18181b 1px, transparent 1px), linear-gradient(90deg, #18181b 1px, transparent 1px)",
  backgroundSize: "128px 128px, 128px 128px, 32px 32px, 32px 32px",
} as const;

export default function ResumeExplorer() {
  const [activeSection, setActiveSection] = useState(0);
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const section = SECTIONS[activeSection];
  const readout = `${section.num} // ${section.label}`;

  const toggleSkill = (s: Skill) => setActiveSkill((prev) => (prev === s ? null : s));

  return (
    <div className="min-h-dvh overflow-x-hidden bg-[#0a0a0a] text-white">
      {/* ===== TOP TELEMETRY BAR ===== */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b-4 border-[#ff5c00] bg-[#0a0a0a] px-4 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-[#24fde8] hover:text-[#ffe170]"
          >
            ← HOME
          </Link>
          <span className="h-5 w-0.5 shrink-0 bg-white/25" aria-hidden="true" />
          <span className="inline-block h-3 w-3 shrink-0 animate-pulse bg-[#ff5c00]" aria-hidden="true" />
          <span className="truncate text-sm font-black uppercase tracking-wide md:text-base">
            RESUME&nbsp;//&nbsp;DOSSIER
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-white/40 xl:inline">
            {CANDIDATE.name} — {CANDIDATE.role}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span
            className="hidden border-2 border-[#24fde8] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#24fde8] sm:inline-block"
            aria-live="polite"
          >
            ACTIVE_MODULE: {readout}
          </span>
          <a
            href={RESUME_PDF_PATH}
            download
            className="border-[3px] border-white bg-[#ff5c00] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[4px_4px_0_#24fde8] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:px-4 md:py-2"
          >
            DOWNLOAD_PDF
          </a>
        </div>
      </header>

      {/* ===== MAIN SPLIT: 42% cube / 58% bento ===== */}
      {/* Desktop: fills the screen but never shorter than 640px, so 1366x768 and short windows scroll instead of clipping */}
      <main className="flex flex-col lg:h-[max(640px,calc(100dvh-3.5rem))] lg:flex-row lg:overflow-hidden">
        {/* ---- LEFT: 3D CUBE ---- */}
        <section
          className="flex min-w-0 flex-col border-b-4 border-[#27272a] lg:w-[42%] lg:border-b-0 lg:border-r-4"
          aria-label="3D section selector"
        >
          <div className="flex items-center justify-between border-b-4 border-[#27272a] bg-[#0a0a0a] px-4 py-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#24fde8]">
              DRAG_360 // CLICK_FACE
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-white/40">
              {String(activeSection + 1).padStart(2, "0")}/{String(SECTIONS.length).padStart(2, "0")}
            </span>
          </div>

          <div className="relative min-h-[300px] flex-1 md:min-h-[360px]" style={STAGE_BG}>
            <ResumeCube
              faces={SECTIONS.map((s) => ({ num: s.num, label: s.label }))}
              activeSection={activeSection}
              onFaceSelect={(i) => setActiveSection(i)}
              onWebglFail={() => setWebglFailed(true)}
            />
            {!webglFailed && (
              <div className="pointer-events-none absolute bottom-2 left-3 border-2 border-[#ff5c00] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#ff5c00]">
                FACE: {readout}
              </div>
            )}
          </div>

          {/* quick-select pills */}
          <div className="grid grid-cols-2 gap-2 border-t-4 border-[#27272a] bg-[#0a0a0a] p-3 sm:grid-cols-3 md:gap-2.5 md:p-4">
            {SECTIONS.map((s, i) => {
              const active = i === activeSection;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveSection(i)}
                  aria-pressed={active}
                  className={`border-[3px] border-black px-2 py-2 text-left font-mono text-[11px] font-bold uppercase tracking-wider shadow-[4px_4px_0_#3f3f46] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:text-xs ${
                    active ? "bg-[#ff5c00] text-black" : "bg-white text-black hover:bg-[#24fde8]"
                  }`}
                >
                  <span className="font-black">{s.num}</span>
                  <span className="ml-1.5 opacity-70">//</span> {s.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ---- RIGHT: BENTO ACCORDION ---- */}
        <section className="min-w-0 bg-[#0a0a0a] lg:w-[58%] lg:overflow-hidden" aria-label="Resume modules" style={STAGE_BG}>
          <BentoGrid
            activeSection={activeSection}
            onSelectSection={setActiveSection}
            activeSkill={activeSkill}
            onToggleSkill={toggleSkill}
            onClearSkill={() => setActiveSkill(null)}
          />
        </section>
      </main>
    </div>
  );
}