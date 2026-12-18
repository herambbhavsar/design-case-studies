"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUpRight, ChevronLeft, Pause, Play } from "lucide-react";
import type { Slide } from "@/content/coinup";
import { usePresent } from "./frame";
import { M } from "@/content/mad";
import { DocViewer } from "./DocViewer";

type S = Extract<Slide, { kind: "decks" }>;

/**
 * Presentation showcase in the TRC Behance style:
 * 1. title on top, then a tilted grid of every slide drifting, with no text on it;
 * 2. a scroll stack where the key pages fall one on another, week by week.
 */
/** "pack:<key>" images ship inside a packed JSON (see content/mad.ts). */
const res = (src: string) => (src.startsWith("pack:") ? M(src.slice(5)) : src);

export function Decks({ s }: { s: S }) {
  const present = usePresent();
  const a4 = s.ratio === "a4";
  return (
    <div className="w-full">
      <div className={`mx-auto max-w-6xl px-5 md:px-8 ${present ? "pt-14" : "pt-20 md:pt-24"}`}>
        {s.label && <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div>}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[32px] font-semibold leading-[1.05] tracking-tight md:text-[46px]">{s.title}</h2>
          <div className="flex gap-6 font-mono text-[13px] text-mute">
            <span><b className="text-[20px] font-semibold text-ink">{s.grid.length}</b> slides</span>
          </div>
        </div>
      </div>
      {s.stats && (
        <div className="mx-auto mt-8 grid max-w-6xl grid-cols-3 gap-y-6 px-5 md:px-8 lg:grid-cols-6">
          {s.stats.map((b, k) => <div key={b.t} className="border-l border-line px-4 first:border-l-0 first:pl-0 max-lg:[&:nth-child(4)]:border-l-0 max-lg:[&:nth-child(4)]:pl-0"><div className={`text-[26px] font-semibold leading-none ${k === s.stats!.length - 1 ? "text-amber" : ""}`}>{b.v}</div><div className="mt-2 text-[12.5px] leading-snug text-mute">{b.t}</div></div>)}
        </div>
      )}
      <Grid images={s.grid.map(res)} a4={a4} />
      <Stack pages={s.pages.map((p) => res(p.image))} title={s.title ?? ""} week={s.pages[0]?.week ?? ""} a4={a4} figma={s.figma} />
    </div>
  );
}

/** Tilted, endlessly drifting wall of slides. Columns alternate direction. */
function Grid({ images, a4 }: { images: string[]; a4?: boolean }) {
  const COLS = a4 ? 15 : 11;
  const n = images.length;
  // Every column runs the whole deck, moving together, each starting at a far-apart
  // point (a golden-ratio step), so repeats on screen are never neighbours.
  const step = Math.max(1, Math.round(n * 0.382));
  const cols = Array.from({ length: COLS }, (_, c) => Array.from({ length: n }, (_, k) => images[(k + c * step) % n]));
  return (
    <div className="pointer-events-none relative mt-10 h-[60vh] min-h-[420px] overflow-hidden [contain:paint] md:mt-14">
      <div className="absolute inset-0" style={{ perspective: "4000px" }}>
        <div className="absolute left-1/2 top-1/2 flex gap-3"
          style={{ width: "max(300vw, 2400px)", transform: "translate(-50%, -50%) rotateX(48deg) rotateZ(-32deg)", transformStyle: "preserve-3d" }}>
          {cols.map((col, c) => (
            <div key={c} className="relative h-[250vh] flex-1 overflow-hidden">
              <div className="deck-up flex flex-col gap-3" style={{ animationDuration: `${n * 8}s` }}>
                {[...col, ...col].map((src, i) => (
                  <img key={i} src={src} alt="" decoding="async" draggable={false}
                    className={`${a4 ? "aspect-[1/1.414]" : "aspect-[16/10]"} w-full rounded-[6px] object-cover shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/5`} />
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

/**
 * The deck playing like a video: every page falls onto the pile in turn, on a loop,
 * while the section is on screen. Pause and "view full presentation" sit beside it.
 */
function Stack({ pages, title, week, a4, figma }: { pages: string[]; title: string; week: string; a4?: boolean; figma?: string }) {
  const [doc, setDoc] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [count, setCount] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [clearing, setClearing] = useState(false);
  const n = pages.length;
  // Preload and decode every page as the section approaches, so no page ever
  // falls as an empty frame. A page only drops once its image is ready.
  const near = useInView(ref, { margin: "800px 0px" });
  const [ready, setReady] = useState<boolean[]>(() => pages.map(() => false));
  useEffect(() => {
    if (!near) return;
    let alive = true;
    pages.forEach((src, i) => {
      const im = new Image(); im.src = src;
      (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { if (alive) setReady((r) => { const c = r.slice(); c[i] = true; return c; }); });
    });
    return () => { alive = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near, pages.join("|")]);
  useEffect(() => {
    if (!inView || !playing) return;
    if (count < n && !ready[count]) return; // wait for the next page's image
    const t = setTimeout(() => {
      if (count < n) setCount((c) => c + 1);
      else { setClearing(true); setTimeout(() => { setCount(1); setClearing(false); }, 700); }
    }, count < n ? 1100 : 2200);
    return () => clearTimeout(t);
  }, [inView, playing, count, n, ready]);
  return (
    <div ref={ref} className="mx-auto max-w-6xl px-5 pb-20 pt-6 md:px-8 md:pb-24">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className={`relative mx-auto w-full md:pl-[104px] ${a4 ? "max-w-[480px]" : "max-w-[680px]"}`}>
        <button type="button" aria-label="Previous slide" title="Previous slide" disabled={count <= 1 || clearing}
          onClick={() => { setPlaying(false); setCount((c) => Math.max(1, c - 1)); }}
          className="absolute left-2 top-1/2 z-[60] grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#111]/80 text-white backdrop-blur transition hover:border-amber hover:text-amber disabled:pointer-events-none disabled:opacity-30 md:left-0">
          <ChevronLeft size={20} />
        </button>
        <button type="button" aria-label="Next slide" title="Click for the next slide"
          onClick={() => { if (clearing) return; if (count < n) { if (ready[count]) setCount((c) => c + 1); } else { setClearing(true); setTimeout(() => { setCount(1); setClearing(false); }, 700); } }}
          className={`relative block w-full cursor-pointer ${a4 ? "aspect-[1/1.414]" : "aspect-[16/10]"}`}>
          <AnimatePresence initial={false} custom={count}>
          {pages.map((src, i) => i < count && i >= count - 7 && ready[i] && (
            <motion.img key={i} src={src} alt={`${week}, page ${i + 1}`} draggable={false}
              className="absolute inset-0 h-full w-full rounded-[6px] object-cover shadow-[0_30px_60px_-24px_rgba(0,0,0,0.85),0_6px_18px_-6px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
              initial={i === 0 && count === 1 ? false : { y: "-140%", x: `${DRIFT[i % 20] * 4}%`, rotate: REST[i % 20] * 5, opacity: 1 }}
              animate={clearing ? { y: "60%", opacity: 0, rotate: REST[i % 20] * 2 } : { y: "0%", x: `${DRIFT[i % 20] * 0.25}%`, rotate: REST[i % 20], opacity: 1 }}
              transition={clearing ? { duration: 0.6, ease: "easeIn" } : { type: "spring", stiffness: 140, damping: 17, mass: 0.9 }}
              // Only a page taken off the top (back) flies away. A page that just drops
              // out of the 7-page window sits under the pile, so it leaves instantly.
              custom={count}
              variants={{ out: (c: number) => i >= c
                ? { y: "-130%", rotate: REST[i % 20] * 5, opacity: 0, transition: { duration: 0.45, ease: "easeIn" } }
                : { opacity: 0, transition: { duration: 0 } } }}
              exit="out"
              style={{ zIndex: i + 1 }} />
          ))}
          </AnimatePresence>
        </button>
        </div>
        <div className="flex flex-row items-center justify-between gap-6 md:w-56 md:flex-col md:items-start">
          <div>
            <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-mute">{week}</div>
            <div className="mt-2 font-mono text-[28px] tabular-nums text-ink">{String(count).padStart(2, "0")}<span className="text-mute"> / {String(n).padStart(2, "0")}</span></div>
            <div className="mt-1 font-mono text-[11px] text-dim">Click slide for next · ‹ for back</div>
            <div className="mt-3 h-[2px] w-40 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-amber" animate={{ width: `${(count / n) * 100}%` }} /></div>
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={() => setPlaying((p) => !p)} className="flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-[14px] text-mute transition hover:text-ink">
              {playing ? <Pause size={14} /> : <Play size={14} />}{playing ? "Pause" : "Play"}
            </button>
            <button onClick={() => { setPlaying(false); setDoc(true); }} className="flex w-fit items-center gap-2 rounded-full bg-amber px-4 py-2 text-[14px] font-medium text-black transition hover:brightness-105">
              View full presentation <ArrowUpRight size={15} />
            </button>
            {figma && (
              <a href={figma} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-[14px] font-medium text-ink transition hover:border-mute">
                <svg width="11" height="16" viewBox="0 0 38 57" fill="currentColor" aria-hidden><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" /><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" /><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" /><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" /><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" /></svg>
                Open in Figma <ArrowUpRight size={15} />
              </a>
            )}
            {doc && <DocViewer title={title} pages={pages} a4={a4} onClose={() => setDoc(false)} />}
          </div>
        </div>
      </div>
    </div>
  );
}

// A fixed, hand-feeling scatter so every page lands slightly differently.
const REST = [-2.2, 1.6, -0.8, 2.4, -1.6, 0.9, -2.6, 1.2, -0.4, 2.0, -1.2, 0.6, -2.0, 1.8, -0.9, 2.6, -1.4, 0.8, -2.4, 1.4];
const DRIFT = [-10, 12, -6, 14, -12, 8, -14, 10, -4, 12, -8, 6, -12, 10, -6, 14, -10, 8, -14, 10];
