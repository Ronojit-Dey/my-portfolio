"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface RevealImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

/**
 * Stateful Brutalist Decode Reveal.
 * - Desktop: Waits strictly for the first mouse hover/click.
 * - Mobile/Touch: Smoothly reveals when scrolled into view via IntersectionObserver.
 */
export default function RevealImage({ src, alt, priority }: RevealImageProps) {
  const [revealed, setRevealed] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (revealed) return;
    const el = wrapperRef.current;
    if (!el) return;

    // Detect if the device is touch-first (no hover capability)
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    // Only auto-reveal via scroll if on a touch device
    if (isTouchDevice) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, [revealed]);

  return (
    <div
      ref={wrapperRef}
      className="absolute inset-0 cursor-pointer group"
      onMouseEnter={() => setRevealed(true)}
      onClick={() => setRevealed(true)}
    >
      {/* The Image with transition states */}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={`object-cover transition-all duration-700 ease-out ${
          revealed
            ? "blur-none scale-100 saturate-100 contrast-100 grayscale-0"
            : "blur-md scale-105 saturate-150 contrast-125 sepia grayscale brightness-90"
        }`}
      />

     {/* Terminal Grid Matrix Overlay (Clears completely on reveal) */}
        <div
        className={`absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] transition-opacity duration-500 pointer-events-none ${
        revealed ? "opacity-0" : "opacity-40"
        }`}
        />

      {/* Animated Scanline Effect (Visible when unrevealed) */}
      {!revealed && (
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/20 to-transparent animate-pulse pointer-events-none" />
      )}

      {/* Status Badge */}
      <div
        className={`absolute top-3 right-3 font-mono text-[10px] font-bold text-white bg-black px-2.5 py-1 border-2 border-white uppercase tracking-widest transition-all duration-500 shadow-neo-sm ${
          revealed
            ? "opacity-0 pointer-events-none -translate-y-2"
            : "opacity-100 translate-y-0"
        }`}
      >
        <span className="inline-block w-2 h-2 rounded-full bg-orange-500 animate-ping mr-2" />
        CALIBRATING...
      </div>
    </div>
  );
}