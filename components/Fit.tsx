"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, Check, CloudOff, Globe, Pause, Play, Sparkles, Upload, WifiOff } from "lucide-react";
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

/** Phone bezel shared by both sides, so the two screens read as a pair. */
function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[232px] rounded-[34px] bg-black p-[7px] ring-1 ring-white/15 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[713/1561] overflow-hidden rounded-[28px] bg-[#111]">{children}</div>
    </div>
  );
}

/* Concept screens for the creator side: my own wireframes, not YouTube's UI. */
const Bar = ({ w, c = "bg-white/12" }: { w: string; c?: string }) => <div className={`h-2 rounded-full ${c}`} style={{ width: w }} />;
function Mock({ k }: { k: number }) {
  const shell = "absolute inset-0 flex flex-col gap-3 bg-[#141414] px-4 pb-5 pt-9 text-[11px] text-white/85";
  const btn = "mt-auto rounded-full bg-[#f2efe8] py-2.5 text-center text-[11.5px] font-semibold text-black";
  if (k === 0) return (
    <div className={shell}>
      <div className="text-[13px] font-semibold">Upload</div>
      <div className="flex gap-1">{["Video", "Details", "Publish"].map((t, i) => <div key={t} className={`flex-1 rounded-full py-1 text-center text-[9.5px] ${i === 0 ? "bg-amber text-black" : "bg-white/8 text-white/45"}`}>{t}</div>)}</div>
      <div className="grid flex-1 place-items-center rounded-2xl border border-dashed border-white/20">
        <div className="text-center"><Upload size={22} className="mx-auto text-amber" /><div className="mt-2 font-medium">Pick one video</div><div className="mt-1 text-[9.5px] text-white/45">That's the only step on this screen</div></div>
      </div>
      <div className={btn}>Next</div>
    </div>
  );
  if (k === 1) return (
    <div className={shell}>
      <div className="text-[13px] font-semibold">Before you publish</div>
      <div className="aspect-video rounded-xl bg-gradient-to-br from-white/15 to-white/5" />
      {[["Public", "Anyone can find it"], ["Unlisted", "Only people with the link"], ["Private", "Only you"]].map(([t, d], i) => (
        <div key={t} className={`flex items-center gap-2 rounded-xl px-3 py-2 ${i === 0 ? "bg-white/10 ring-1 ring-amber" : "bg-white/5"}`}>
          <span className={`size-3 rounded-full border-2 ${i === 0 ? "border-amber bg-amber" : "border-white/30"}`} />
          <div><div className="font-medium">{t}</div><div className="text-[9.5px] text-white/45">{d}</div></div>
        </div>
      ))}
      <div className="rounded-xl bg-white/5 px-3 py-2 text-[9.5px] text-white/55">Audience: not made for kids · <span className="text-amber">Change</span></div>
      <div className={btn}>Publish</div>
    </div>
  );
  if (k === 2) return (
    <div className={shell}>
      <div className="text-[13px] font-semibold">Uploading</div>
      <div className="aspect-video rounded-xl bg-gradient-to-br from-white/15 to-white/5" />
      <div><div className="flex justify-between text-[9.5px] text-white/55"><span>62%</span><span>Paused</span></div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full bg-amber" initial={{ width: "20%" }} animate={{ width: "62%" }} transition={{ duration: 1.2 }} /></div></div>
      <div className="mt-2 rounded-2xl bg-[#1f1f1f] p-3 ring-1 ring-white/10">
        <WifiOff size={16} className="text-amber" />
        <div className="mt-2 text-[12px] font-semibold">Connection lost</div>
        <div className="mt-1 text-[9.5px] leading-snug text-white/55">Your progress is saved. It carries on by itself when you're back online.</div>
      </div>
      <div className="mt-auto flex flex-col gap-2"><div className="rounded-full bg-[#f2efe8] py-2.5 text-center text-[11.5px] font-semibold text-black">Try again now</div><div className="rounded-full bg-white/8 py-2.5 text-center text-[11.5px]">Save as draft</div></div>
    </div>
  );
  if (k === 3) return (
    <div className={shell}>
      <div className="text-[13px] font-semibold">Your first week</div>
      <div className="rounded-2xl bg-amber p-3 text-black">
        <Sparkles size={15} />
        <div className="mt-2 text-[12px] font-semibold leading-snug">Most viewers found you through search.</div>
        <div className="mt-1 text-[9.5px] leading-snug text-black/65">Try a clearer title on your next video.</div>
      </div>
      <div className="flex h-20 items-end gap-1.5 rounded-2xl bg-white/5 p-3">{[30, 45, 38, 60, 72, 55, 80].map((h, i) => <motion.div key={i} className="flex-1 rounded-sm bg-white/25" initial={{ height: 4 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.05 }} />)}</div>
      <div className="space-y-2 rounded-2xl bg-white/5 p-3"><Bar w="70%" /><Bar w="45%" /><Bar w="58%" /></div>
      <div className="mt-auto text-center text-[9.5px] text-white/40">Plain words first, numbers second</div>
    </div>
  );
  return (
    <div className={shell}>
      <div className="flex items-center justify-between"><span className="text-[13px] font-semibold">Upload</span><span className="flex items-center gap-1 rounded-full bg-white/8 px-2 py-0.5 text-[9.5px]"><Globe size={10} />हिन्दी · EN</span></div>
      <div className="flex items-center gap-2 rounded-2xl bg-white/5 p-3"><CloudOff size={15} className="text-amber" /><div><div className="font-medium">Data saver on</div><div className="text-[9.5px] text-white/45">Upload waits for Wi-Fi</div></div></div>
      <div className="rounded-2xl bg-white/5 p-3"><div className="text-[9.5px] text-white/45">Title</div><div className="mt-1 font-medium">मेरी पहली रेसिपी · My first recipe</div></div>
      <div className="flex items-center gap-2 rounded-2xl bg-white/5 p-3"><Pause size={14} className="text-amber" /><div className="text-[9.5px] leading-snug text-white/60">Small file mode · 480p first, HD later</div></div>
      <div className={btn}>Upload later</div>
    </div>
  );
}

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
      <div className="grid items-center gap-8 @4xl:grid-cols-[232px_1fr_232px] @4xl:gap-12">
        <div>
          <Mono className="mb-3 text-center text-accent">In Coin Up</Mono>
          <Phone>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={b.image} src={b.image} alt="" className="absolute inset-0 h-full w-full object-cover object-top" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.4 }} />
            </AnimatePresence>
          </Phone>
        </div>

        <div className="relative text-center">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}>
              <div className="font-mono text-[13px] text-dim">0{i + 1} / 0{s.bridges.length}</div>
              <div className="mx-auto mt-4 max-w-[340px] text-[22px] font-medium leading-snug">{b.from}</div>
              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber/70" />
                <span className="rounded-full bg-amber px-4 py-2 text-[14px] font-semibold text-black">{b.principle}</span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber/70" />
              </div>
              <div className="mx-auto max-w-[340px] text-[22px] font-medium leading-snug text-ink">{b.to}</div>
              <a href={`#${b.at}`} onClick={jump(b.at)} className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-mute hover:text-amber">See it in {LABEL[b.at]} ↑</a>
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <Mono className="mb-3 text-center text-dim">At YouTube · my concept</Mono>
          <Phone>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.4 }}><Mock k={i} /></motion.div>
            </AnimatePresence>
          </Phone>
        </div>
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
