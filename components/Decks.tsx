"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, type MotionValue } from "motion/react";
import { useState } from "react";
import type { Slide } from "@/content/coinup";
import { usePresent } from "./frame";

type S = Extract<Slide, { kind: "decks" }>;

/**
 * Presentation showcase in the TRC Behance style:
 * 1. title on top, then a tilted grid of every slide drifting, with no text on it;
 * 2. a scroll stack where the key pages fall one on another, week by week.
 */
export function Decks({ s }: { s: S }) {
  const present = usePresent();
  return (
    <div className="w-full">
      <div className={`mx-auto max-w-6xl px-5 md:px-8 ${present ? "pt-14" : "pt-20 md:pt-24"}`}>
        {s.label && <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div>}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[32px] font-semibold leading-[1.05] tracking-tight md:text-[46px]">{s.title}</h2>
          <div className="flex gap-6 font-mono text-[13px] text-mute">
            <span><b className="text-[20px] font-semibold text-ink">{s.grid.length}</b> slides</span>
            <span><b className="text-[20px] font-semibold text-ink">3</b> decks</span>
          </div>
        </div>
      </div>
      <Grid images={s.grid} />
      {!present && <Stack pages={s.pages} />}
    </div>
  );
}

/** Tilted, endlessly drifting wall of slides. Columns alternate direction. */
function Grid({ images }: { images: string[] }) {
  const COLS = 7;
  const cols = Array.from({ length: COLS }, (_, c) => images.filter((_, i) => i % COLS === c));
  return (
    <div className="relative mt-10 h-[78vh] min-h-[520px] overflow-hidden md:mt-14">
      <div className="absolute inset-0" style={{ perspective: "2200px" }}>
        <div className="absolute left-1/2 top-1/2 flex gap-5"
          style={{ width: "220vw", transform: "translate(-50%, -50%) rotateX(48deg) rotateZ(-32deg)", transformStyle: "preserve-3d" }}>
          {cols.map((col, c) => (
            <div key={c} className="relative flex-1 overflow-visible">
              <div className={`flex flex-col gap-5 ${c % 2 ? "deck-down" : "deck-up"}`} style={{ animationDuration: `${70 + (c % 3) * 14}s` }}>
                {[...col, ...col].map((src, i) => (
                  <img key={i} src={src} alt="" loading="lazy" draggable={false}
                    className="aspect-[16/10] w-full rounded-[6px] object-cover shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/5" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Edge fades into the section colour */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  );
}

/** Pages fall one on another as you scroll; the week label updates. */
function Stack({ pages }: { pages: S["pages"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = pages.length;
  const [cur, setCur] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setCur(Math.min(n - 1, Math.max(0, Math.floor(v * n * 1.0001)))));
  const week = pages[cur].week;
  return (
    <div ref={ref} className="relative" style={{ height: `${n * 55 + 60}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 pb-4 pt-20 md:px-8">
          <motion.span key={week} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="font-mono text-[13px] uppercase tracking-[0.2em] text-ink">{week}</motion.span>
          <span className="font-mono text-[13px] tabular-nums text-mute">{String(cur + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        </div>
        <div className="relative flex flex-1 items-center justify-center px-5 pb-10">
          <div className="relative aspect-[16/10] w-[min(88vw,960px,calc((100vh-200px)*1.6))]">
            {pages.map((p, i) => <Page key={i} i={i} n={n} p={p} progress={scrollYProgress} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// A fixed, hand-feeling scatter so every page lands slightly differently.
const REST = [-2.2, 1.6, -0.8, 2.4, -1.6, 0.9, -2.6, 1.2, -0.4, 2.0, -1.2, 0.6, -2.0, 1.8, -0.9, 2.6, -1.4, 0.8, -2.4, 1.4];
const DRIFT = [-10, 12, -6, 14, -12, 8, -14, 10, -4, 12, -8, 6, -12, 10, -6, 14, -10, 8, -14, 10];

function Page({ i, n, p, progress }: { i: number; n: number; p: S["pages"][number]; progress: MotionValue<number> }) {
  // Page 0 starts on the table; page i falls during [(i-1)/n, i/n].
  const start = i === 0 ? -1 : (i - 1) / n;
  const end = i === 0 ? 0 : i / n;
  const t = useTransform(progress, [start, end], [0, 1], { clamp: true });
  const y = useTransform(t, [0, 1], ["-120vh", "0vh"]);
  const rot = useTransform(t, [0, 0.85, 1], [REST[i % 20] * 4, REST[i % 20] * 0.6, REST[i % 20]]);
  const x = useTransform(t, [0, 1], [DRIFT[i % 20] * 3, DRIFT[i % 20] * 0.4]);
  const scale = useTransform(t, [0, 0.9, 1], [1.08, 1.0, 1]);
  return (
    <motion.div className="absolute inset-0 will-change-transform" style={{ y, x, rotate: rot, scale, zIndex: i + 1 }}>
      <img src={p.image} alt={`${p.week}, page ${i + 1}`} draggable={false}
        className="h-full w-full rounded-[8px] object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85),0_8px_24px_-8px_rgba(0,0,0,0.5)] ring-1 ring-white/10" />
    </motion.div>
  );
}
