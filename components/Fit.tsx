"use client";

import { motion } from "motion/react";
import { ArrowRight, Check, Play } from "lucide-react";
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

export function Fit({ s }: { s: Of<"fit"> }) {
  return (
    <Frame s={s}>
      {/* 1 · Bridges: the same user problem in two products */}
      <div className="hidden grid-cols-[1fr_200px_1fr] items-end gap-4 pb-3 @3xl:grid">
        <Mono className="text-accent">In Coin Up</Mono><div /><Mono className="text-dim">At YouTube</Mono>
      </div>
      <div className="space-y-3">
        {s.bridges.map((b, i) => (
          <motion.div key={b.from} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: i * 0.05 }}
            className="grid items-center gap-3 @3xl:grid-cols-[1fr_200px_1fr] @3xl:gap-4">
            <a href={`#${b.at}`} onClick={jump(b.at)} className="group flex items-center gap-4 rounded-2xl bg-card p-3 pr-5 ring-1 ring-line transition hover:ring-amber">
              <div className="h-16 w-[34px] shrink-0 overflow-hidden rounded-[7px] bg-black ring-[3px] ring-black"><img src={b.image} alt="" className="h-full w-full object-cover object-top" /></div>
              <div className="min-w-0 flex-1 text-[16px] font-medium leading-snug">{b.from}</div>
              <span className="hidden text-[12px] text-dim transition group-hover:text-amber @xl:block">{LABEL[b.at]} ↑</span>
            </a>
            <div className="relative flex items-center justify-center">
              <motion.div className="absolute inset-x-0 top-1/2 hidden h-px origin-left bg-amber/70 @3xl:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6, delay: 0.2 + i * 0.05 }} />
              <div className="relative z-[1] rounded-full bg-bg px-3 py-1.5 text-center text-[12.5px] leading-tight text-mute ring-1 ring-line">{b.principle}</div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-[#1c1c1e] p-3 pr-5 text-[#f2efe8]">
              <div className="grid h-16 w-[34px] shrink-0 place-items-center rounded-[7px] bg-white/10"><Play size={14} className="fill-current opacity-80" /></div>
              <div className="text-[16px] leading-snug">{b.to}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 2 · What the role asks for, and where it is on this page */}
      <div className="mt-16 grid gap-10 @4xl:grid-cols-[0.9fr_1.1fr]">
        <div className="self-start @4xl:sticky @4xl:top-24">
          <Mono className="text-accent">What the role asks for</Mono>
          <div className="mt-3 text-[30px] font-semibold leading-[1.1] tracking-tight">Every line has proof on this page.</div>
          <p className="mt-3 max-w-sm text-[15px] text-mute">Click a chip to jump back to it.</p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {s.role.map((r, i) => (
            <motion.div key={r.ask} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ delay: i * 0.06 }}
              className="grid gap-2 py-4 @xl:grid-cols-[28px_1fr_auto] @xl:items-start @xl:gap-4">
              <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 + i * 0.06 }}
                className="grid size-6 place-items-center rounded-full bg-amber text-black"><Check size={14} strokeWidth={3} /></motion.span>
              <div>
                <div className="text-[16px] font-medium leading-snug">{r.ask}</div>
                <div className="mt-0.5 text-[14px] leading-snug text-mute">{r.proof}</div>
              </div>
              <div className="flex flex-wrap gap-1.5 @xl:max-w-[230px] @xl:justify-end">
                {r.at.map((a) => <a key={a} href={`#${a}`} onClick={jump(a)} className="rounded-full bg-card px-2.5 py-1 text-[12px] text-mute ring-1 ring-line transition hover:text-ink hover:ring-amber">{LABEL[a] ?? a}</a>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3 · Why hire me */}
      <div className="mt-16">
        <Mono className="text-accent">Why me</Mono>
        <div className="mt-4 grid gap-4 @3xl:grid-cols-3">
          {s.why.map((w, i) => (
            <motion.div key={w.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: i * 0.12 }}
              className={`flex flex-col rounded-3xl p-7 ${i === 0 ? "bg-amber text-black" : "bg-card ring-1 ring-line"}`}>
              <div className={`font-mono text-[12px] ${i === 0 ? "text-black/55" : "text-dim"}`}>0{i + 1}</div>
              <div className="mt-8 text-[26px] font-semibold leading-[1.1] tracking-tight">{w.title}</div>
              <p className={`mt-3 text-[15px] leading-relaxed ${i === 0 ? "text-black/75" : "text-mute"}`}>{w.proof}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-line px-5 py-4 text-[15px] leading-relaxed text-mute">
          <ArrowRight size={16} className="mt-1 shrink-0 text-amber" />{s.honest}
        </div>
      </div>
    </Frame>
  );
}
