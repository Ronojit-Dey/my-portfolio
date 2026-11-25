"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { sitePages } from "@/lib/sitePages";
import { siteConfig } from "@/lib/siteConfig";
import BouncingBox from "@/components/BouncingBox";


const REDIRECT_SECONDS = 15;

// Small edit-distance helper for the "did you mean" guess
function distance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[a.length][b.length];
}

const btn =
  "inline-block border-4 border-black px-6 py-3 font-bold uppercase tracking-wide shadow-neo " +
  "transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-none";

export default function NotFoundContent() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [left, setLeft] = useState(REDIRECT_SECONDS);
  const [paused, setPaused] = useState(false);

  // Countdown tick
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [paused]);

  // Redirect when it hits zero
  useEffect(() => {
    if (left <= 0) router.replace("/");
  }, [left, router]);

  // "Did you mean" guess among non-home pages
  const typed = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const guess = sitePages
    .filter((p) => p.href !== "/")
    .map((p) => ({ page: p, d: distance(typed, p.href) }))
    .sort((a, b) => a.d - b.d)[0];
  const suggestion = guess && guess.d <= 3 ? guess.page : null;

  const progress = ((REDIRECT_SECONDS - left) / REDIRECT_SECONDS) * 100;

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:py-24">
      <div className="border-4 border-black bg-white shadow-neo">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b-4 border-black bg-black px-4 py-2 font-mono text-xs uppercase text-[#24fde8]">
          <span>ERROR // 404</span>
          <span>PAGE_NOT_FOUND</span>
        </div>

        <div className="p-6 sm:p-10">
          <h1 className="text-7xl font-black leading-none text-[#ff5c00] sm:text-9xl">404</h1>
          <p className="mt-4 text-xl font-bold uppercase sm:text-2xl">
            This page doesn&apos;t exist (or it moved).
          </p>
          <p className="mt-2 font-mono text-sm break-all text-black/70">
            You asked for: <span className="bg-[#ffe170] px-1 text-black">{pathname}</span>
          </p>
          <p className="mt-1 font-mono text-xs break-all text-black/60">
        FULL_URL: {siteConfig.url}{pathname}
        </p>

          {/* Primary: homepage */}
          <div className="mt-8">
            <p className="font-mono text-xs uppercase text-black/60">Did you mean</p>
            <Link href="/" className={`${btn} mt-2 w-full bg-[#ff5c00] text-center text-lg sm:w-auto`}>
              {siteConfig.url.replace("https://", "")}/ → HOMEPAGE
            </Link>

            {suggestion && (
              <p className="mt-4 text-sm">
                Or maybe:{" "}
                <Link href={suggestion.href} className="font-bold underline decoration-4 underline-offset-4">
                  {suggestion.href}
                </Link>
              </p>
            )}
          </div>
          <BouncingBox onCatch={() => setPaused(true)} caught={paused} />

          {/* Countdown */}
          <div className="mt-8 border-4 border-black bg-[#f9f9f9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-sm uppercase">
              <span aria-live="polite">
                {paused ? "AUTO_REDIRECT PAUSED" : `Redirecting to homepage in ${Math.max(left, 0)}s`}
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="border-4 border-black bg-[#24fde8] px-3 py-1 font-bold uppercase hover:bg-[#ffe170]"
              >
                {paused ? "RESUME" : "STAY_HERE"}
              </button>
            </div>
            <div className="mt-3 h-3 border-2 border-black bg-white">
              <div
                className="h-full bg-[#ff5c00] transition-[width] duration-1000 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Pages list */}
          <div className="mt-8">
            <p className="font-mono text-xs uppercase text-black/60">Pages on this site</p>
            <ul className="mt-2 divide-y-4 divide-black border-4 border-black">
              {sitePages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[#ffe170]"
                  >
                    <span className="font-bold">{p.label}</span>
                    <span className="hidden font-mono text-xs text-black/60 sm:inline">{p.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Feedback */}
          <div className="mt-8 border-4 border-black bg-[#ffe170] p-4">
            <p className="font-bold uppercase">Think this is a mistake on my side?</p>
            <p className="mt-1 text-sm">
              If a link on this site led you here, I&apos;d like to know so I can fix it. Please provide your feedback
            </p>
            <Link href="/#contact" className={`${btn} mt-3 bg-white text-sm`}>
              SEND_FEEDBACK
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}