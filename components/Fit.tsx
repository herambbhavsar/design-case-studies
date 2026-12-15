"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, Check, Pause, Play } from "lucide-react";
import type { Slide } from "@/content/coinup";
import { Frame } from "./frame";

type Of<K extends Slide["kind"]> = Extract<Slide, { kind: K }>;

const LABEL: Record<string, string> = {
  flow: "User flow", evolution: "Sketches", decisions: "Decisions", prototype: "Prototype", components: "Components",
  teardown: "Walkthrough", community: "Community", personas: "Personas", "deck-w3": "Week 3 deck", edges: "Edge cases", hypotheses: "Hypotheses",
};
const jump = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
const Mono = ({ children, className = "" }: { children: React.ReactNode; className?: string }) =>
  <div className={`font-mono text-[11px] uppercase tracking-[0.18em] ${className}`}>{children}</div>;

function Bridges({ s }: { s: Of<"fit"> }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  useEffect(() => {
    if (!auto || !inView) return;
    const t = setTimeout(() => setI((x) => (x + 1) % s.bridges.length), 4200);
    return () => clearTimeout(t);
  }, [i, auto, inView, s.bridges.length]);
  const b = s.bridges[i];
  return (
    <div ref={ref}>
      <div className="relative overflow-hidden rounded-3xl bg-card px-6 py-12 ring-1 ring-line @3xl:px-12 @3xl:py-16">
        <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-semibold leading-none text-white/[0.04] text-[180px]">0{i + 1}</div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className="relative grid items-center gap-8 @4xl:grid-cols-[1fr_auto_1fr] @4xl:gap-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.45 }}>
              <Mono className="text-accent">In Coin Up</Mono>
              <div className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-tight @3xl:text-[34px]">{b.from}</div>
              <a href={`#${b.at}`} onClick={jump(b.at)} className="mt-4 inline-flex text-[13px] text-mute hover:text-amber">See it in {LABEL[b.at]} ↑</a>
            </motion.div>
            <motion.div className="flex flex-col items-center gap-3" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 20 }}>
              <span className="hidden h-10 w-px bg-gradient-to-b from-transparent to-amber/70 @4xl:block" />
              <span className="max-w-[220px] rounded-full bg-amber px-5 py-2.5 text-center text-[14px] font-semibold leading-snug text-black">{b.principle}</span>
              <span className="hidden h-10 w-px bg-gradient-to-t from-transparent to-amber/70 @4xl:block" />
            </motion.div>
            <motion.div className="@4xl:text-right" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.45, delay: 0.1 }}>
              <Mono className="text-dim">At YouTube</Mono>
              <div className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-tight text-ink/90 @3xl:text-[34px]">{b.to}</div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mx-auto mt-10 flex max-w-3xl items-center gap-2">
        {s.bridges.map((x, k) => (
          <button key={x.from} onClick={() => { setI(k); setAuto(false); }} aria-label={x.principle} className="group relative h-10 flex-1">
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-line">
              {k === i && <motion.span key={`${i}-${auto}`} className="block h-full bg-amber" initial={{ width: auto && inView ? "0%" : "100%" }} animate={{ width: "100%" }} transition={{ duration: auto && inView ? 4.2 : 0, ease: "linear" }} />}
              {k < i && <span className="block h-full w-full bg-amber/45" />}
            </span>
          </button>
        ))}
        <button onClick={() => setAuto((a) => !a)} className="ml-2 grid size-9 shrink-0 place-items-center rounded-full border border-line text-mute hover:text-ink" aria-label={auto ? "Pause" : "Play"}>
          {auto ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
    </div>
  );
}

export function Fit({ s }: { s: Of<"fit"> }) {
  return (
    <Frame s={s}>
      <Bridges s={s} />

      {/* What the role asks for: a tile per line of the job post, each linked to its proof */}
      <div className="mt-24">
        <div className="flex flex-col justify-between gap-3 @3xl:flex-row @3xl:items-end">
          <div>
            <Mono className="text-accent">What the role asks for</Mono>
            <div className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-tight">Every line, already on this page.</div>
          </div>
          <div className="font-mono text-[13px] text-dim">{s.role.length} / {s.role.length} covered</div>
        </div>
        <div className="mt-8 grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-5">
          {s.role.map((r, i) => (
            <motion.div key={r.ask} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: i * 0.08 }}
              className="flex flex-col rounded-2xl bg-card p-5 ring-1 ring-line">
              <motion.span initial={{ scale: 0, rotate: -40 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.25 + i * 0.08 }}
                className="grid size-8 place-items-center rounded-full bg-amber text-black"><Check size={16} strokeWidth={3} /></motion.span>
              <div className="mt-5 text-[17px] font-semibold leading-snug">{r.ask}</div>
              <div className="mt-2 text-[14px] leading-snug text-mute">{r.proof}</div>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {r.at.map((a) => <a key={a} href={`#${a}`} onClick={jump(a)} className="rounded-full bg-paper px-2.5 py-1 text-[12px] text-mute transition hover:bg-amber hover:text-black">{LABEL[a] ?? a} ↑</a>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Why me */}
      <div className="mt-24">
        <Mono className="text-accent">Why me</Mono>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {s.why.map((w, i) => (
            <motion.div key={w.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.45, delay: i * 0.1 }}
              className="group grid items-baseline gap-2 py-7 @3xl:grid-cols-[80px_1.1fr_1fr] @3xl:gap-8">
              <div className="font-mono text-[14px] text-amber">0{i + 1}</div>
              <div className="text-[34px] font-semibold leading-[1.05] tracking-tight transition-colors group-hover:text-amber @3xl:text-[44px]">{w.title}</div>
              <p className="text-[16px] leading-relaxed text-mute">{w.proof}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 flex items-start gap-3 rounded-2xl bg-card px-5 py-4 text-[15px] leading-relaxed text-mute ring-1 ring-line">
          <ArrowRight size={16} className="mt-1 shrink-0 text-amber" /><span><span className="text-ink">Honest gap · </span>{s.honest}</span>
        </div>
      </div>
    </Frame>
  );
}
