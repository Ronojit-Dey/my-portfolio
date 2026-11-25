"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const BASE_SPEED = 130;      // px/sec normal cruising speed
const Y_RATIO = 0.73;        // vertical speed vs horizontal (so paths don't repeat)
const MAX_BOOST = 3.6;       // how much faster it flees when you hover slowly
const SLOW_POINTER = 0.6;    // px/ms: below this the cursor counts as "slow"
const DODGE_MARGIN = 36;     // px around the box that triggers the dodge
const CORNER_TOL = 14;       // px: how close to a corner counts as a corner hit
const COLORS = ["#ff5c00", "#24fde8", "#ffe170", "#ff3b8a", "#7cff6b", "#ffffff"];

type Particle = {
  x: number; y: number; vx: number; vy: number;
  life: number; max: number; size: number; color: string;
};

type Props = { onCatch: () => void; caught: boolean };

export default function BouncingBox({ onCatch, caught }: Props) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const sim = useRef({ x: 0, y: 0, dx: 1, dy: 1, boost: 1, flashUntil: 0, lastFlash: 0, flashIdx: 0 });
  const [corners, setCorners] = useState(0);

  const spawn = useCallback((x: number, y: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 120 + Math.random() * 320;
      const life = 0.7 + Math.random() * 0.8;
      particles.current.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 120,
        life, max: life,
        size: 5 + Math.floor(Math.random() * 3) * 3, // 5, 8 or 11 px squares
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }
  }, []);

  useEffect(() => {
    const arena = arenaRef.current;
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!arena || !box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = sim.current;
    let W = 0;
    let H = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      W = arena.clientWidth;
      H = arena.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(arena);

    const bw = () => box.offsetWidth;
    const bh = () => box.offsetHeight;

    // Respect reduced motion: static, centered, still clickable
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.x = Math.max(0, (W - bw()) / 2);
      s.y = Math.max(0, (H - bh()) / 2);
      box.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      return () => ro.disconnect();
    }

    s.x = Math.random() * Math.max(1, W - bw());
    s.y = Math.random() * Math.max(1, H - bh());
    s.dx = Math.random() < 0.5 ? 1 : -1;
    s.dy = Math.random() < 0.5 ? 1 : -1;

    // Pointer tracking (mouse/pen only; touch has no hover)
    const ptr = { inside: false, x: 0, y: 0, t: 0, speed: 9 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = arena.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const now = performance.now();
      if (ptr.t) {
        const dt = Math.max(now - ptr.t, 1);
        ptr.speed = ptr.speed * 0.5 + (Math.hypot(x - ptr.x, y - ptr.y) / dt) * 0.5;
      } else {
        ptr.speed = 9; // first event counts as fast
      }
      ptr.x = x; ptr.y = y; ptr.t = now; ptr.inside = true;
    };
    const onLeave = () => { ptr.inside = false; ptr.t = 0; ptr.speed = 9; };
    arena.addEventListener("pointermove", onMove);
    arena.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const w = bw();
      const h = bh();
      const maxX = Math.max(0, W - w);
      const maxY = Math.max(0, H - h);

      // Dodge: slow or resting cursor close to the box makes it accelerate away
      let target = 1;
      if (ptr.inside) {
        const slow = now - ptr.t > 120 || ptr.speed < SLOW_POINTER;
        const near =
          ptr.x > s.x - DODGE_MARGIN && ptr.x < s.x + w + DODGE_MARGIN &&
          ptr.y > s.y - DODGE_MARGIN && ptr.y < s.y + h + DODGE_MARGIN;
        if (slow && near) target = MAX_BOOST;
      }
      const rate = target > s.boost ? 8 : 1.2; // speeds up fast, calms down slowly
      s.boost += (target - s.boost) * Math.min(1, dt * rate);

      // Move
      const v = BASE_SPEED * s.boost;
      s.x += s.dx * v * dt;
      s.y += s.dy * v * Y_RATIO * dt;

      let hitX = false;
      let hitY = false;
      if (s.x <= 0) { s.x = 0; s.dx = 1; hitX = true; }
      else if (s.x >= maxX) { s.x = maxX; s.dx = -1; hitX = true; }
      if (s.y <= 0) { s.y = 0; s.dy = 1; hitY = true; }
      else if (s.y >= maxY) { s.y = maxY; s.dy = -1; hitY = true; }

      const nearX = s.x <= CORNER_TOL || s.x >= maxX - CORNER_TOL;
      const nearY = s.y <= CORNER_TOL || s.y >= maxY - CORNER_TOL;
      if ((hitX && nearY) || (hitY && nearX)) {
        const cx = s.x < maxX / 2 ? 0 : W;
        const cy = s.y < maxY / 2 ? 0 : H;
        spawn(cx, cy, 70);
        setCorners((c) => c + 1);
        s.flashUntil = now + 700;
      }

      // Colour flash after a corner hit
      if (now < s.flashUntil) {
        if (now - s.lastFlash > 90) {
          s.lastFlash = now;
          s.flashIdx = (s.flashIdx + 1) % COLORS.length;
          box.style.backgroundColor = COLORS[s.flashIdx];
        }
      } else if (box.style.backgroundColor) {
        box.style.backgroundColor = "";
      }

      box.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;

      // Pixel particles
      ctx.clearRect(0, 0, W, H);
      const ps = particles.current;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life -= dt;
        if (p.life <= 0) { ps.splice(i, 1); continue; }
        p.vy += 500 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        ctx.globalAlpha = Math.min(1, (p.life / p.max) * 1.5);
        const px = Math.round(p.x);
        const py = Math.round(p.y);
        ctx.fillStyle = "#000";
        ctx.fillRect(px - 1, py - 1, p.size + 2, p.size + 2);
        ctx.fillStyle = p.color;
        ctx.fillRect(px, py, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      arena.removeEventListener("pointermove", onMove);
      arena.removeEventListener("pointerleave", onLeave);
    };
  }, [spawn]);

  const handleClick = () => {
    const s = sim.current;
    const box = boxRef.current;
    if (box) spawn(s.x + box.offsetWidth / 2, s.y + box.offsetHeight / 2, 18);
    onCatch();
  };

  return (
    <div className="mt-8 border-4 border-black">
      <div className="flex items-center justify-between gap-3 border-b-4 border-black bg-black px-3 py-1 font-mono text-[11px] uppercase text-[#24fde8]">
        <span>CATCH_THE_404 // PAUSES_THE_TIMER</span>
        <span>CORNER_HITS: {corners}</span>
      </div>
      <div
        ref={arenaRef}
        className="relative h-56 overflow-hidden bg-[#f9f9f9] sm:h-64"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <button
          ref={boxRef}
          type="button"
          onClick={handleClick}
          aria-label="Catch the 404 box to pause the redirect countdown"
          className={`absolute left-0 top-0 z-10 flex h-16 w-28 cursor-pointer items-center justify-center border-4 border-black text-3xl font-black text-black shadow-neo sm:h-20 sm:w-32 ${
            caught ? "bg-[#24fde8]" : "bg-[#ff5c00]"
          }`}
        >
          {caught ? "CAUGHT" : "404"}
        </button>
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-20 h-full w-full" />
      </div>
    </div>
  );
}