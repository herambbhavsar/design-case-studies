"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Slide, Feature, Trace } from "@/content/coinup";
import { decisions, TRACE } from "@/content/coinup";
import { usePresent } from "./frame";

type Of<K extends Slide["kind"]> = Extract<Slide, { kind: K }>;
type Pos = { s: number; f: number | null };

/** The pinned phone: current screen + a spotlight on the active feature. */
function Phone({ pos }: { pos: Pos }) {
  const scr = decisions[pos.s];
  const ft = pos.f !== null ? scr.features[pos.f] : null;
  return (
    <div className="flex h-full items-center justify-center py-6">
    <div className="h-full max-h-[70vh] rounded-[46px] bg-black p-[10px] shadow-[0_40px_90px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/20">
    <div className="relative mx-auto h-full w-auto" style={{ aspectRatio: /\/amount\.jpg/.test(scr.image) ? "713 / 1590" : "713 / 1561" }}>
      <div className="absolute inset-0 overflow-hidden rounded-[36px] bg-[#111]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img key={scr.image} src={scr.image} alt={scr.name} className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
        </AnimatePresence>
        <AnimatePresence>
          {ft && (
            <motion.div key="spot" className="pointer-events-none absolute rounded-xl ring-[3px] ring-amber"
              initial={{ opacity: 0 }} exit={{ opacity: 0 }}
              animate={{ opacity: 1, left: `${ft.box[0]}%`, top: `${ft.box[1]}%`, width: `${ft.box[2]}%`, height: `${ft.box[3]}%` }}
              transition={{ type: "spring", stiffness: 160, damping: 22 }}
              style={{ boxShadow: "0 0 0 2000px rgba(10,10,10,.55)" }}>
              <motion.span className="absolute -right-3 -top-3 grid size-7 place-items-center rounded-full bg-amber text-[13px] font-bold text-black shadow"
                key={pos.f} initial={{ scale: 0 }} animate={{ scale: 1 }}>{(pos.f ?? 0) + 1}</motion.span>
              <motion.span className="absolute inset-0 rounded-xl ring-2 ring-amber" animate={{ opacity: [0.9, 0, 0.9], scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1.8 }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    </div>
    </div>
  );
}

function TraceTag({ t }: { t: Trace }) {
  const x = TRACE[t];
  return (
    <span title={x.long} className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[13px]">
      <span className="font-mono text-[11px] font-semibold text-accent">{t}</span>{x.short}<span className="text-[11px] text-dim">{x.week}</span>
    </span>
  );
}

function FeatureCard({ ft, n, total }: { ft: Feature; n: number; total: number }) {
  // Three groups, tight inside and clearly apart: what it is → why → evidence.
  return (
    <div className="flex max-w-[560px] flex-col gap-8">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-full bg-amber text-[14px] font-bold text-black">{n}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Feature {n} of {total}</span>
        </div>
        <h3 className="mt-1 text-[28px] font-semibold leading-[1.08] tracking-tight md:text-[34px]">{ft.name}</h3>
        <p className="text-[16px] leading-relaxed text-mute md:text-[17px]">{ft.what}</p>
      </div>
      <div className="rounded-2xl border-l-4 border-amber bg-card">
        <div className="px-5 pb-4 pt-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Why</div>
          <p className="mt-2 text-[17px] leading-[1.55] md:text-[18px]">{ft.why}</p>
        </div>
        <div className={`grid gap-4 border-t border-line px-5 py-3.5 ${ft.rejected ? "sm:grid-cols-2" : ""}`}>
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim">Principle</div>
            <div className="mt-1 text-[15px] font-medium">{ft.principle}</div>
          </div>
          {ft.rejected && (
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim">Rejected</div>
              <div className="mt-1 text-[15px] text-mute line-through decoration-bad decoration-2">{ft.rejected}</div>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim">Evidence</div>
        <div className="flex flex-wrap gap-2">{ft.trace.map((t) => <TraceTag key={t} t={t} />)}</div>
      </div>
    </div>
  );
}

/** Scroll mode: phone stays pinned while feature cards scroll past. */
function ScrollStory({ s }: { s: Of<"decisions"> }) {
  const [pos, setPos] = useState<Pos>({ s: 0, f: null });
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The active card is the one whose content sits nearest the middle of the screen,
    // so the spotlight always matches the card being read.
    const els = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-pos]") ?? []);
    if (!els.length) return;
    let raf = 0, last = "";
    const pick = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let best: HTMLElement | null = null, bd = Infinity;
      for (const el of els) {
        const c = (el.firstElementChild as HTMLElement | null) ?? el;
        const r = c.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        const d = Math.abs((r.top + r.bottom) / 2 - mid);
        if (d < bd) { bd = d; best = el; }
      }
      const key = best?.dataset.pos;
      if (!key || key === last) return;
      last = key;
      const [a, b] = key.split(":");
      setPos({ s: +a, f: b === "-" ? null : +b });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const total = decisions.reduce((a, d) => a + d.features.length, 0);
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <div className="mb-12">
        <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div>
        <h2 className="max-w-4xl text-[32px] font-semibold leading-[1.05] tracking-tight md:text-[52px]">{s.title}</h2>
        <p className="mt-4 text-[17px] text-mute">{decisions.length} screens · {total} features · every one tied back to evidence</p>
      </div>
      <div ref={root} className="grid gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-20">
        {/* pinned phone */}
        <div className="sticky top-14 z-10 -mx-5 self-start h-[46vh] bg-bg/90 px-5 py-3 backdrop-blur md:top-24 md:mx-0 md:h-[calc(100vh-8rem)] md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
          <div className="flex h-full flex-col items-center gap-3">
            <div className="flex w-full items-center justify-between text-[13px]">
              <span className="font-mono uppercase tracking-[0.16em] text-dim">Screen {String(pos.s + 1).padStart(2, "0")}/{String(decisions.length).padStart(2, "0")}</span>
              <span className="font-semibold">{decisions[pos.s].name}</span>
            </div>
            <div className="min-h-0 flex-1"><Phone pos={pos} /></div>
            <div className="hidden w-full gap-1 md:flex">
              {decisions.map((d, k) => <span key={d.name} className={`h-1 flex-1 rounded-full transition ${k < pos.s ? "bg-amber/50" : k === pos.s ? "bg-amber" : "bg-line"}`} />)}
            </div>
          </div>
        </div>
        {/* story */}
        <div>
          {decisions.map((d, si) => (
            <div key={d.name}>
              <div data-pos={`${si}:-`} className="flex min-h-[55vh] flex-col justify-center py-10">
                <div className="font-mono text-[13px] uppercase tracking-[0.18em] text-accent">Screen {String(si + 1).padStart(2, "0")}</div>
                <div className="mt-2 text-[44px] font-semibold leading-none tracking-tight md:text-[72px]">{d.name}</div>
                <p className="mt-5 max-w-xl text-[20px] leading-snug text-mute md:text-[24px]">{d.goal}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {d.features.map((f, k) => <span key={f.name} className="rounded-full bg-card px-3 py-1 text-[13px] text-mute ring-1 ring-line">{k + 1}. {f.name}</span>)}
                </div>
              </div>
              {d.features.map((ft, fi) => (
                <div key={ft.name} data-pos={`${si}:${fi}`} className="flex min-h-[70vh] items-center py-10">
                  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }} className="w-full">
                    <FeatureCard ft={ft} n={fi + 1} total={d.features.length} />
                  </motion.div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Present mode: the same story, click through. */
function ClickStory({ s }: { s: Of<"decisions"> }) {
  const flat = decisions.flatMap((d, si) => [{ s: si, f: null as number | null }, ...d.features.map((_, fi) => ({ s: si, f: fi }))]);
  const [k, setK] = useState(0);
  const pos = flat[k];
  const d = decisions[pos.s];
  return (
    <div className="flex h-full flex-col px-24 pb-12 pt-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="mb-2 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div>
          <h2 className="text-[48px] font-semibold leading-none tracking-tight">{s.title}</h2>
        </div>
        <div className="flex gap-1.5">
          {decisions.map((x, si) => (
            <button key={x.name} onClick={() => setK(flat.findIndex((p) => p.s === si))}
              className={`rounded-full px-3 py-1.5 text-[13px] ${si === pos.s ? "bg-amber text-black" : "bg-card text-mute ring-1 ring-line"}`}>{x.name}</button>
          ))}
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[380px_1fr] gap-20">
        <Phone pos={pos} />
        <div className="flex min-h-0 flex-col">
          <AnimatePresence mode="wait">
            <motion.div key={k} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }} className="flex-1">
              {pos.f === null ? (
                <div className="flex h-full flex-col justify-center">
                  <div className="font-mono text-[13px] uppercase tracking-[0.18em] text-accent">Screen {pos.s + 1}</div>
                  <div className="mt-2 text-[80px] font-semibold leading-none">{d.name}</div>
                  <p className="mt-5 text-[26px] text-mute">{d.goal}</p>
                </div>
              ) : <FeatureCard ft={d.features[pos.f]} n={pos.f + 1} total={d.features.length} />}
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center gap-3">
            <button onClick={() => setK((x) => Math.max(0, x - 1))} className="grid size-11 place-items-center rounded-full bg-card ring-1 ring-line" aria-label="Previous feature"><ChevronLeft size={18} /></button>
            <button onClick={() => setK((x) => Math.min(flat.length - 1, x + 1))} className="flex h-11 items-center gap-2 rounded-full bg-amber px-5 font-semibold text-black">Next feature <ChevronRight size={18} /></button>
            <span className="font-mono text-[13px] text-dim">{k + 1}/{flat.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Decisions({ s }: { s: Of<"decisions"> }) {
  return usePresent() ? <ClickStory s={s} /> : <ScrollStory s={s} />;
}
