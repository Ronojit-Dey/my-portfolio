"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { REVEAL_ID, REVEAL_KEY } from "@/lib/resumeReveal";

// ---- Timing ----
const HOLD_MS = 2100; // card holds while the progress bar fills and WebGL starts up
const EXPAND_MS = 1000; // expand + fade out
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const EXPAND_SCALE = 1.6; // how far the card grows while it fades (1.1 = subtle)

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const STAGE_BG = {
  backgroundColor: "#0a0a0a",
  backgroundImage:
    "linear-gradient(#1f1f23 1px, transparent 1px), linear-gradient(90deg, #1f1f23 1px, transparent 1px), linear-gradient(#18181b 1px, transparent 1px), linear-gradient(90deg, #18181b 1px, transparent 1px)",
  backgroundSize: "128px 128px, 128px 128px, 32px 32px, 32px 32px",
} as const;

/** Wavy "handwriting" line made of repeating curves. */
function wave(x: number, y: number, length: number): string {
  const seg = 10;
  const n = Math.max(1, Math.floor(length / seg));
  let d = `M${x} ${y} q${seg / 2} -3 ${seg} 0`;
  for (let i = 1; i < n; i++) d += ` t${seg} 0`;
  return d;
}

function MiniResume() {
  return (
    <div className="mb-5 border-2 border-black bg-[#fafafa] p-4">
      {/* header bar */}
      <div className="flex items-center justify-between border-2 border-black bg-black px-2.5 py-1.5">
        <span className="text-sm font-black uppercase tracking-widest text-white">RESUME</span>
        <span className="h-5 w-5 border-2 border-white bg-[#ff5c00]" aria-hidden="true" />
      </div>

      {/* document lines */}
      <svg viewBox="0 0 240 132" className="mt-3 block w-full" aria-hidden="true" role="presentation">
        {/* section 1: profile */}
        <rect x="0" y="4" width="64" height="6" fill="#18181b" />
        <path d={wave(0, 22, 230)} fill="none" stroke="#52525b" strokeWidth="2.5" strokeLinecap="round" />
        <path d={wave(0, 32, 190)} fill="none" stroke="#52525b" strokeWidth="2.5" strokeLinecap="round" />

        {/* section 2: experience */}
        <rect x="0" y="48" width="92" height="6" fill="#18181b" />
        <rect x="196" y="46" width="44" height="10" fill="#d4d4d8" />
        <rect x="0" y="62" width="5" height="5" fill="#18181b" />
        <rect x="12" y="62" width="168" height="5" fill="#a1a1aa" />
        <rect x="0" y="73" width="5" height="5" fill="#18181b" />
        <rect x="12" y="73" width="140" height="5" fill="#a1a1aa" />
        <rect x="0" y="84" width="5" height="5" fill="#18181b" />
        <rect x="12" y="84" width="156" height="5" fill="#a1a1aa" />

        {/* section 3: skills */}
        <rect x="0" y="100" width="58" height="6" fill="#18181b" />
        <path d={wave(0, 118, 150)} fill="none" stroke="#52525b" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="170" y="112" width="22" height="10" fill="#18181b" />
        <rect x="196" y="112" width="22" height="10" fill="#18181b" />
        <rect x="222" y="112" width="18" height="10" fill="#d4d4d8" />
      </svg>
    </div>
  );
}

type Phase = "hold" | "expanding" | "done";

export default function ResumeRevealOverlay() {
  const [phase, setPhase] = useState<Phase>("hold");
  const [filling, setFilling] = useState(false);
  const expandedRef = useRef(false);
  const timers = useRef<number[]>([]);

  const expand = useCallback(() => {
    if (expandedRef.current) return;
    expandedRef.current = true;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    try {
      sessionStorage.setItem(REVEAL_KEY, "1");
    } catch {
      /* private mode: the intro just plays again next time */
    }
    setPhase("expanding");
    timers.current.push(window.setTimeout(() => setPhase("done"), EXPAND_MS));
  }, []);

  // Decide, before paint, whether to play at all; otherwise start the choreography
  useIsoLayoutEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(REVEAL_KEY);
    } catch {
      /* ignore */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      expandedRef.current = true;
      setPhase("done");
      return;
    }

    expandedRef.current = false;
    // two frames so the bar paints at 0% first, then transitions to 100%
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setFilling(true));
    });
    timers.current.push(window.setTimeout(expand, HOLD_MS));

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, [expand]);

  // Keyboard skip
  useEffect(() => {
    if (phase !== "hold") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") expand();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, expand]);

  if (phase === "done") return null;

  const expanding = phase === "expanding";

  return (
    <div
      id={REVEAL_ID}
      suppressHydrationWarning // the guard script may hide this element before React hydrates
      onClick={expand}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center px-4"
      style={{
        ...STAGE_BG,
        opacity: expanding ? 0 : 1,
        pointerEvents: expanding ? "none" : "auto",
        transition: `opacity ${EXPAND_MS}ms ${EASE}`,
      }}
    >
      <div
        className="relative w-full max-w-[340px] overflow-hidden border-4 border-black bg-white p-6 text-black shadow-[8px_8px_0_#ff5c00] sm:max-w-[440px] sm:p-8"
        style={{
          transform: expanding ? `scale(${EXPAND_SCALE})` : "scale(1)",
          transition: `transform ${EXPAND_MS}ms ${EASE}`,
        }}
      >
        <MiniResume />

        <p className="pb-3 font-mono text-sm font-bold leading-snug sm:text-base">
          A resume built to be explored, not skimmed.
        </p>

        {/* progress bar: transform-based so it stays smooth while WebGL boots */}
        <div
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#ff5c00]"
          style={{
            transform: filling ? "scaleX(1)" : "scaleX(0)",
            transition: `transform ${HOLD_MS}ms linear`,
          }}
          aria-hidden="true"
        />
      </div>

      <button
        type="button"
        onClick={expand}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs lowercase text-zinc-500 opacity-50 transition-opacity hover:opacity-90 focus-visible:opacity-90"
      >
        click to skip
      </button>
    </div>
  );
}