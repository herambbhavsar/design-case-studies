"use client";

/**
 * MAD Spaces case study sections. Colours follow design-system/tokens.json:
 * ground #F6F3EE, surface #FFFFFF, sand #EFEAE1, ink #1B1A18, muted #5F5A52, yellow #FAE01A.
 */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight, Check, ChevronRight, Camera, Home, Heart, ShoppingBag, User, Info, ShieldCheck, AlertTriangle, MessageCircle, Search, X, Ruler, Truck, Hammer, Printer,
} from "lucide-react";
import type { Slide } from "@/content/coinup";
import * as D from "@/content/mad";
import { DocViewer } from "../DocViewer";
import { GuideViewer } from "../GuideViewer";
import { createPortal } from "react-dom";
import { Frame, usePresent } from "../frame";

type MS = Extract<Slide, { kind: "mad" }>;
function useSeen<T extends Element>(amount = 0.25) { const ref = useRef<T>(null); return [ref, useInView(ref, { amount, once: true })] as const; }
const Mono = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`font-mono text-[11px] uppercase tracking-[0.16em] text-[#C29102] ${className}`}>{children}</div>;
const Y = "#FAE01A", INK = "#1B1A18";

/** A phone showing one screen at its true 1170×2532 proportions. */
function Phone({ k, className = "", h = 520, children }: { k: string; className?: string; h?: number; children?: React.ReactNode }) {
  return (
    <div className={`relative shrink-0 rounded-[34px] bg-[#111] p-[6px] shadow-[0_30px_60px_-28px_rgba(27,26,24,.55)] ${className}`} style={{ height: h, width: h * (1170 / 2532) + 12 }}>
      <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#F6F3EE]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img key={k} src={D.scr(k)} alt="" className="absolute inset-0 size-full object-cover object-top" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
        </AnimatePresence>
        {children}
      </div>
    </div>
  );
}

export function MadSlide({ s }: { s: MS }) {
  switch (s.part) {
    case "cover": return <Cover />;
    case "overview": return <Overview s={s} />;
    case "process": return <Process s={s} />;
    case "context": return <Context s={s} />;
    case "study": return <Study s={s} />;
    case "stakeholders": return <Stakeholders s={s} />;
    case "observe": return <Observe s={s} />;
    case "assumptions": return <Assumptions s={s} />;
    case "rq": return <RQ s={s} />;
    case "ladder": return <Ladder s={s} />;
    case "compete": return <Compete s={s} />;
    case "personas": return <Personas s={s} />;
    case "principles": return <Principles s={s} />;
    case "moscow": return <Moscow s={s} />;
    case "ia": return <IA s={s} />;
    case "evolution": return <Evolution s={s} />;
    case "flow": return <Flow s={s} />;
    case "foundations": return <Foundations s={s} />;
    case "type": return <TypeVoice s={s} />;
    case "components": return <Components s={s} />;
    case "scan": return <Scan s={s} />;
    case "core": return <Core s={s} />;
    case "vibes": return <Vibes s={s} />;
    case "price": return <Price s={s} />;
    case "after": return <After s={s} />;
    case "vendor": return <Vendor s={s} />;
    case "proto": return <Proto s={s} />;
    case "testing": return <Testing s={s} />;
    case "business": return <Business s={s} />;
    default: return null;
  }
}

// ── Cover ─────────────────────────────────────────────────────
function Cover() {
  const p = usePresent();
  return (
    <div className={`relative w-full overflow-hidden bg-[#141311] text-white ${p ? "h-full" : "min-h-[640px]"}`}>
      <motion.img src={D.ph("hero")} alt="" className="absolute inset-0 size-full object-cover object-[70%_50%] opacity-90" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: "easeOut" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141311] via-[#141311]/80 to-transparent" />
      <div className={`relative flex h-full flex-col justify-center ${p ? "px-24" : "mx-auto max-w-6xl px-5 py-24 md:px-8"}`}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
          <img src={D.ph("logo")} alt="MAD" className="size-9 rounded-full" />
          <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-[#FAE01A]">MAD Spaces · UX/UI case study</span>
        </motion.div>
        <h1 className={`mt-6 max-w-2xl font-semibold tracking-tight ${p ? "text-[clamp(52px,5.5vw,92px)] leading-[0.96]" : "text-[44px] leading-[1] md:text-[76px]"}`}>
          {"Design the wall you live with.".split(" ").map((w, i) => (
            <motion.span key={i} className="inline-block pr-[0.22em]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.07 }}>{w}</motion.span>
          ))}
        </h1>
        <p className="mt-5 max-w-lg text-[18px] leading-relaxed text-white/75">One photo of your wall becomes a made-to-measure design: seen on your own room, priced upfront, printed and installed.</p>
      </div>
    </div>
  );
}

// ── Overview ──────────────────────────────────────────────────
function Overview({ s }: { s: MS }) {
  return (
    <Frame s={s}>
      <div className="grid gap-6 @3xl:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-5">
          <p className="text-[clamp(22px,2.4vw,30px)] font-medium leading-snug">To make a personal, made-to-measure wall as easy to order as a phone cover, by designing around the customer's own wall, not a catalogue.</p>
          <div className="flex flex-wrap gap-2">{["UX/UI design", "Research", "Visual design", "Prototyping", "Information architecture", "Design system"].map((t) => <span key={t} className="rounded-full bg-card px-3.5 py-1.5 text-[13.5px]">{t}</span>)}</div>
        </div>
        <div className="relative overflow-hidden rounded-3xl">
          <img src={D.ph("overview")} alt="A phone showing a designed wall in front of the same living room" className="h-full min-h-[300px] w-full object-cover" />
        </div>
      </div>
    </Frame>
  );
}

// ── Process ───────────────────────────────────────────────────
function Process({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  return (
    <Frame s={s}>
      <div className="overflow-hidden rounded-3xl bg-[#F4EC6B] p-6 text-[#1B1A18] md:p-8">
        <div className="grid grid-cols-2 gap-4 @3xl:grid-cols-5">
          {D.stages.map((x, k) => (
            <button key={x.t} onMouseEnter={() => setI(k)} onClick={() => setI(k)} className={`flex flex-col justify-start rounded-2xl p-4 text-left transition ${k === i ? "bg-[#1B1A18] text-white" : "hover:bg-black/5"}`}>
              <div className={`text-[clamp(36px,4vw,56px)] font-semibold leading-none tabular-nums ${k === i ? "text-[#F4EC6B]" : ""}`}>0{k + 1}</div>
              <div className="mt-2 text-[20px] font-bold">{x.t}</div>
              <ul className={`mt-3 divide-y border-t text-[13.5px] leading-snug ${k === i ? "divide-white/15 border-white/25 text-white/75" : "divide-black/10 border-black/20 text-black/65"}`}>{x.did.map((d) => <li key={d} className="py-2.5">{d}</li>)}</ul>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 grid gap-3 @3xl:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl bg-card p-5"><Mono>0{i + 1} · {D.stages[i].t} · the question</Mono><p className="mt-2 text-[20px] font-medium leading-snug">{D.stages[i].q}</p></div>
          <div className="rounded-2xl bg-card p-5"><Mono>Output</Mono><p className="mt-2 text-[16px] leading-snug">{D.stages[i].out}</p></div>
        </motion.div>
      </AnimatePresence>
    </Frame>
  );
}

// ── Context & market ──────────────────────────────────────────
function Context({ s }: { s: MS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const max = 923.54;
  return (
    <Frame s={s}>
      <div ref={ref} className="grid gap-5 @4xl:grid-cols-[1fr_1fr]">
        <div className="grid grid-cols-2 gap-3">
          {D.field.map((f, k) => (
            <motion.figure key={f.k} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: k * 0.08 }} className="relative overflow-hidden rounded-2xl">
              <img src={D.ph(f.k)} alt={f.t} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-medium text-[#1B1A18]">{f.t}</figcaption>
            </motion.figure>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-[16px] leading-relaxed text-mute">One vendor at a time, each reading the reference photo their own way. The home works, but rarely feels designed.</p>
          <div className="rounded-2xl bg-card p-5">
            <div className="flex items-end justify-between"><Mono>Market · India · $ million</Mono><div className="text-right"><div className="text-[40px] font-semibold leading-none">+38%</div><div className="text-[12.5px] text-mute">wall décor, 2025 → 2030</div></div></div>
            <div className="mt-4 flex h-[170px] items-end gap-4">
              {D.market.map((m, k) => (
                <div key={k} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-[13px] font-semibold tabular-nums">${m.v}M</span>
                  <motion.div className="w-full rounded-t-lg" style={{ background: k === 2 ? Y : k === 1 ? "#E9DD84" : "#D6CFC3" }} initial={{ height: 0 }} animate={seen ? { height: `${(m.v / max) * 130}px` } : {}} transition={{ delay: 0.2 + k * 0.15, duration: 0.8 }} />
                  <span className="text-[12px] text-mute">{m.t} · {m.y}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-[11.5px] text-dim">Source: Research and Markets, India Wall Decor and India Wallpaper reports. Category-level figures.</div>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <Mono>How a wall gets done today</Mono>
          <span className="flex gap-4 text-[12.5px] text-mute"><span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#1B1A18]" />Step</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#B3261E]" />Guess or wait</span></span>
        </div>
        <ol className="mt-5 grid grid-cols-2 gap-y-7 @2xl:grid-cols-4 @5xl:grid-cols-8">
          {D.today.map((t, k) => (
            <motion.li key={t.t} initial={{ opacity: 0, y: 8 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 + k * 0.07 }} className="relative border-t border-line pr-4 pt-4">
              <span className={`absolute -top-[5px] left-0 size-2.5 rounded-full ${t.pain ? "bg-[#B3261E]" : "bg-[#1B1A18]"}`} />
              <span className="font-mono text-[11px] text-dim">0{k + 1}</span>
              <div className="mt-1 text-[14.5px] leading-snug">{t.t}</div>
            </motion.li>
          ))}
        </ol>
        <p className="mt-6 text-[14.5px] text-mute">People already spend on walls; the journey is what's broken. Six of the eight steps are guesses or waits.</p>
      </div>
    </Frame>
  );
}

// ── User study ────────────────────────────────────────────────
function Study({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  const [doc, setDoc] = useState(false);
  const [guide, setGuide] = useState(false);
  return (
    <Frame s={s}>
      <div className="grid gap-5 @4xl:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Stats size={34} items={D.counts.map((c) => ({ v: c.v, t: c.t }))} />
          <div className="mt-3 grid gap-2 @xl:grid-cols-4">
            {D.methods.map((m, k) => (
              <button key={m.k} onMouseEnter={() => setI(k)} onClick={() => setI(k)} className={`rounded-xl px-3 py-2.5 text-left text-[14px] font-medium transition ${k === i ? "bg-[#1B1A18] text-white" : "bg-card hover:bg-[#EFEAE1]"}`}>{m.t}</button>
            ))}
          </div>
          <div className="relative mt-3 overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait"><motion.img key={D.methods[i].k} src={D.ph(D.methods[i].k)} alt={D.methods[i].t} className="aspect-[16/9] w-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /></AnimatePresence>
            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/92 px-4 py-2.5 text-[14px] text-[#1B1A18]">{D.methods[i].d}</div>
          </div>
        </div>
        {/* survey */}
        <div className="flex flex-col rounded-3xl bg-card p-5">
          <Mono>Online survey · Google Form</Mono>
          <div className="mt-2 divide-y divide-line">
            {D.surveyHead.map((x) => <div key={x.t} className="flex items-baseline gap-4 py-3"><div className="w-[76px] shrink-0 text-[26px] font-semibold leading-none">{x.v}</div><div className="text-[13.5px] leading-snug text-mute">{x.t}</div></div>)}
          </div>
          <button onClick={() => setGuide(true)} className="mt-auto flex items-center justify-between gap-3 rounded-2xl border border-[#1B1A18]/15 bg-white px-4 py-3 text-left text-[#1B1A18] transition hover:border-[#1B1A18]/40 [margin-top:max(12px,auto)]">
            <span><span className="block text-[15px] font-semibold">Open the interview guide</span><span className="block text-[12.5px] text-mute">The questions we asked in homes, with the design connect for each</span></span>
            <ArrowUpRight size={18} className="shrink-0" />
          </button>
          {guide && <GuideViewer title="Interview guide · homes, renters and vendors" blocks={D.guide} onClose={() => setGuide(false)} />}
          <button onClick={() => setDoc(true)} className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl bg-[#FAE01A] px-4 py-3 text-left text-[#1B1A18] transition hover:brightness-105">
            <span><span className="block text-[15px] font-semibold">Open the survey responses</span><span className="block text-[12.5px]">26 answers, 12 questions, results by home and age</span></span>
            <ArrowUpRight size={18} className="shrink-0" />
          </button>
          {doc && <DocViewer title="Survey study · 26 Google Form responses" pages={D.surveyPages.map(D.M)} onClose={() => setDoc(false)} />}
        </div>
      </div>
    </Frame>
  );
}

// ── Discover: structured observation ──────────────────────────
function Observe({ s }: { s: MS }) {
  const [g, setG] = useState(0);
  const G = D.obsGroups[g];
  return (
    <Frame s={s}>
      <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 border-b border-line">
        {D.obsGroups.map((x, k) => (
          <button key={x.t} onClick={() => setG(k)} onMouseEnter={() => setG(k)} className={`-mb-px border-b-2 pb-2.5 text-[15px] font-medium transition ${k === g ? "border-[#1B1A18] text-ink" : "border-transparent text-mute hover:text-ink"}`}>
            {x.t} <span className="font-mono text-[12px] text-dim">{x.items.length}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-8 @4xl:grid-cols-[0.8fr_1.2fr]">
        <div className="relative overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait"><motion.img key={G.k} src={D.ph(G.k)} alt={G.t} className="aspect-[4/3] w-full object-cover @4xl:aspect-auto @4xl:h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /></AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          <motion.ol key={g} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="divide-y divide-line self-start">
            {G.items.map(([id, t]) => (
              <li key={id} className="flex gap-4 py-3"><span className="w-9 shrink-0 font-mono text-[13px] text-dim">{id}</span><span className="text-[16px] leading-snug">{t}</span></li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
      <p className="mt-6 border-l-2 border-[#FAE01A] pl-4 text-[18px] font-medium leading-snug">The shape behind all 26: a decision made with too little information, too late, and apart from the decisions around it.</p>
    </Frame>
  );
}

// ── Discover: assumption register ─────────────────────────────
function Assumptions({ s }: { s: MS }) {
  const [i, setI] = useState(13);
  const a = D.assumptions[i];
  const dot = (v?: { ok: boolean | null }) => !v ? "bg-[#C9C2B6]" : v.ok === true ? "bg-[#2E6B3F]" : v.ok === false ? "bg-[#B3261E]" : "bg-[#E8C800]";
  return (
    <Frame s={s}>
      <div className="grid gap-8 @4xl:grid-cols-[1.25fr_0.75fr]">
        <div>
        <div className="divide-y divide-line">
          {D.assumptions.map((x, k) => {
            return (
              <button key={x.id} onMouseEnter={() => setI(k)} onClick={() => setI(k)} className={`flex w-full items-center gap-3 py-2 text-left transition ${k === i ? "" : "opacity-70 hover:opacity-100"}`}>
                <span className="w-8 shrink-0 font-mono text-[12px] text-dim">{x.id}</span>
                <span className={`min-w-0 flex-1 text-[14.5px] leading-snug ${k === i ? "font-semibold" : ""}`}>{x.t}</span>
                <span className={`size-2.5 shrink-0 rounded-full ${dot(x.v)}`} />
              </button>
            );
          })}
        </div>
        </div>
        <div className="flex flex-col gap-5 self-start @4xl:sticky @4xl:top-24">
          <div className="font-mono text-[13px] text-dim">{a.id} · confidence {Math.round(a.c * 100)}%</div>
          <div className="text-[24px] font-semibold leading-tight">{a.t}</div>
          <div className="border-t-2 border-[#FAE01A] pt-3"><Mono>What would prove it wrong</Mono><p className="mt-1.5 text-[15px] leading-relaxed text-ink/80">{a.dis}</p></div>
          <div className="border-t-2 border-[#FAE01A] pt-3"><Mono>After the research</Mono><p className="mt-1.5 text-[15px] leading-relaxed text-ink/80">{a.v?.t ?? "Not tested in this round."}</p></div>
        </div>
      </div>
    </Frame>
  );
}

// ── Discover: research questions ──────────────────────────────
function RQ({ s }: { s: MS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [on, setOn] = useState<number | null>(0);
  return (
    <Frame s={s}>
      <div ref={ref} className="divide-y divide-line border-y border-line" onMouseLeave={() => setOn(null)}>
        {D.rqs.map((r, k) => (
          <motion.div key={r.q} initial={{ opacity: 0, x: -12 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: k * 0.07 }}
            onMouseEnter={() => setOn(k)} onClick={() => setOn(on === k ? null : k)} className="cursor-default py-3.5">
            <div className="flex items-baseline gap-6">
              <span className={`w-12 shrink-0 font-mono text-[14px] transition-colors ${on === k ? "text-ink" : "text-dim"}`}>RQ{k + 1}</span>
              <span className={`text-[clamp(17px,1.7vw,22px)] leading-snug transition-opacity ${on === null || on === k ? "" : "opacity-45"}`}>{r.q}</span>
            </div>
            <AnimatePresence initial={false}>
              {on === k && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                  <div className="grid gap-5 pb-1 pl-[72px] pt-3 @3xl:grid-cols-[0.4fr_0.6fr]">
                    <div className="border-t-2 border-[#FAE01A] pt-2.5"><Mono>Answered by</Mono><p className="mt-1 text-[15px] leading-snug text-ink/80">{r.how}</p></div>
                    <div className="border-t-2 border-[#FAE01A] pt-2.5"><Mono>Design connect</Mono><p className="mt-1 text-[15px] leading-snug text-ink/80">{r.design}</p></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

// ── Discover: price ladder ────────────────────────────────────
function Ladder({ s }: { s: MS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const L = (v: number) => Math.log10(v), lo = L(1000), hi = L(2500000);
  const pct = (v: number) => ((L(v) - lo) / (hi - lo)) * 100;
  const inr = (v: number) => v >= 100000 ? `₹${(v / 100000).toFixed(v >= 1000000 ? 0 : 1)} lakh` : `₹${v.toLocaleString("en-IN")}`;
  return (
    <Frame s={s}>
      <div ref={ref} className="flex flex-col">
        {D.ladder.map((r, k) => (
          <div key={r.t} className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-line px-2 py-4 @3xl:grid-cols-[240px_minmax(0,1fr)_150px] ${r.us ? "bg-[#FCF3B0]/60" : ""}`}>
            <div><div className={`text-[16px] ${r.us ? "font-bold" : "font-semibold"}`}>{r.t}</div><div className="text-[13px] text-mute">{r.d}</div></div>
            <div className="order-3 col-span-2 h-3 @3xl:order-none @3xl:col-span-1">
              <motion.div className={`h-3 rounded-full ${r.us ? "bg-[#FAE01A] ring-2 ring-[#1B1A18]" : "bg-[#1B1A18]"}`}
                initial={{ width: 0 }} animate={seen ? { width: `${Math.max(pct(r.hi), 2)}%` } : {}} transition={{ delay: 0.2 + k * 0.15, duration: 0.8 }} />
            </div>
            <div className={`text-right font-mono text-[13.5px] ${r.us ? "font-bold" : ""}`}>{r.lo === r.hi ? inr(r.lo) : `${inr(r.lo)}–${inr(r.hi)}`}</div>
          </div>
        ))}
      </div>
      <p className="mt-6 border-l-2 border-[#FAE01A] pl-4 text-[18px] font-medium leading-snug">Between ₹11,000 of material with no advice and several lakh for a whole home, there was no rung. MAD Spaces sits at ₹15–20k. Bars on a log scale.</p>
    </Frame>
  );
}

// ── Discover: competitive matrix ──────────────────────────────
function Compete({ s }: { s: MS }) {
  const Dot = ({ v }: { v: number }) => <span className={`inline-block size-3.5 rounded-full ${v === 2 ? "bg-[#1B1A18]" : v === 1 ? "border-2 border-[#1B1A18] bg-[linear-gradient(90deg,#1B1A18_50%,transparent_50%)]" : "border-2 border-[#D6CFC3]"}`} />;
  return (
    <Frame s={s}>
      <div className="grid gap-8 @5xl:grid-cols-[1.35fr_0.65fr]">
        <div className="overflow-x-auto [scrollbar-width:none]">
          <table className="w-full min-w-[620px] text-[14px]">
            <thead><tr className="border-b border-[#1B1A18]">
              <th className="py-2 pr-3 text-left font-medium text-mute">Route</th>
              {D.compCols.map((c) => <th key={c} className="px-2 py-2 text-center text-[12.5px] font-medium text-mute">{c}</th>)}
              <th className="py-2 pl-3 text-right text-[12.5px] font-medium text-mute">Entry cost</th>
            </tr></thead>
            <tbody>
              {D.compRows.map((r) => (
                <tr key={r.t} className={`border-b border-line ${r.us ? "bg-[#FAE01A] font-semibold" : ""}`}>
                  <td className="py-2.5 pl-2 pr-3">{r.t}</td>
                  {r.v.map((v, k) => <td key={k} className="px-2 py-2.5 text-center"><Dot v={v} /></td>)}
                  <td className="py-2.5 pl-3 pr-2 text-right font-mono text-[12.5px]">{r.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex gap-5 text-[12.5px] text-mute"><span className="flex items-center gap-1.5"><Dot v={2} />Yes</span><span className="flex items-center gap-1.5"><Dot v={1} />Partly</span><span className="flex items-center gap-1.5"><Dot v={0} />No</span></div>
        </div>
        <div>
          <Mono>Four precedents, four partial answers</Mono>
          <div className="mt-2 divide-y divide-line">
            {D.cases.map((c) => (
              <div key={c.t} className="py-3">
                <div className="text-[15.5px] font-semibold">{c.t}</div>
                <div className="mt-1 text-[13.5px] leading-snug"><span className="text-[#2E6B3F]">Proves </span>{c.got}</div>
                <div className="text-[13.5px] leading-snug"><span className="text-[#B3261E]">Stops </span>{c.stop}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── Stakeholder map: four rings by proximity to the decision ──
const RR = [0.155, 0.265, 0.37, 0.462]; // chip radius per ring (fraction of the map)
const RB = [0.1, 0.21, 0.32, 0.42, 0.5]; // ring band edges
function Stakeholders({ s }: { s: MS }) {
  const [on, setOn] = useState<string>("Makes the decision");
  const [map, setMap] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const sel = D.rings.flatMap((r) => r.groups.map((g) => ({ ...g, ring: r.r, sub: r.sub }))).find((g) => g.t === on)!;
  return (
    <Frame s={s}>
      <div ref={ref} className="grid items-center gap-8 @4xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="relative mx-auto hidden aspect-square w-full max-w-[640px] @2xl:block">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
            {RB.slice(1).reverse().map((r, k) => <circle key={r} cx={50} cy={50} r={r * 100} fill={["#FCF3B0", "#EFEAE1", "#F6F3EE", "#FFFFFF"][3 - k]} stroke="#E4DED4" strokeWidth={0.3} />)}
            <circle cx={50} cy={50} r={RB[0] * 100} fill="#1B1A18" />
          </svg>
          <div className="absolute left-1/2 top-1/2 grid w-[18%] -translate-x-1/2 -translate-y-1/2 place-items-center text-center text-[clamp(10px,1.1vw,13px)] font-semibold leading-tight text-[#FAE01A]">The decision to change a room</div>
          {D.rings.map((ring, ri) => {
            const chips = ring.groups.flatMap((g) => g.who.map((w) => ({ w, g: g.t })));
            const off = [-90, -75, -100, -45][ri];
            return chips.map((c, k) => {
              const ang = ((off + (k * 360) / chips.length) * Math.PI) / 180;
              const x = 50 + Math.cos(ang) * RR[ri] * 100, y = 50 + Math.sin(ang) * RR[ri] * 100;
              const act = c.g === on;
              return (
                <motion.button key={ring.r + c.w} onMouseEnter={() => setOn(c.g)} onClick={() => setOn(c.g)}
                  initial={{ opacity: 0, scale: 0.6 }} animate={seen ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.1 + ri * 0.15 + k * 0.03 }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[clamp(9.5px,0.95vw,12.5px)] font-medium transition-colors ${act ? "z-10 bg-[#1B1A18] text-white" : "bg-white text-[#1B1A18] ring-1 ring-[#D6CFC3] hover:ring-[#1B1A18]"}`}
                  style={{ left: `${x}%`, top: `${y}%` }}>{c.w}</motion.button>
              );
            });
          })}
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            {D.rings.map((ring, ri) => (
              <div key={ring.r} className="rounded-2xl bg-card p-3">
                <div className="flex items-center gap-2"><span className="size-3 rounded-full ring-1 ring-[#D6CFC3]" style={{ background: ["#FCF3B0", "#EFEAE1", "#F6F3EE", "#FFFFFF"][ri] }} /><span className="text-[14px] font-semibold">{ring.r}</span><span className="text-[13px] text-mute">· {ring.sub}</span></div>
                <div className="mt-2 flex flex-wrap gap-1.5">{ring.groups.map((g) => <button key={g.t} onMouseEnter={() => setOn(g.t)} onClick={() => setOn(g.t)} className={`rounded-full px-3 py-1 text-[12.5px] transition ${g.t === on ? "bg-[#1B1A18] text-white" : "bg-[#F6F3EE] hover:bg-[#EFEAE1]"}`}>{g.t}</button>)}</div>
              </div>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={sel.t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-[#1B1A18] p-4 text-white">
              <div className="text-[12px] uppercase tracking-[0.14em] text-[#FAE01A]">{sel.ring} · {sel.t}</div>
              <div className="mt-1 text-[17px] leading-snug">{sel.rel}</div>
              <div className="mt-3 flex flex-wrap gap-1.5">{sel.who.map((w) => <span key={w} className="rounded-full bg-white/10 px-2.5 py-1 text-[12.5px]">{w}</span>)}</div>
            </motion.div>
          </AnimatePresence>
          <button onClick={() => setMap(true)} className="group flex items-center gap-4 rounded-2xl border border-[#1B1A18]/15 bg-white p-3 text-left transition hover:border-[#1B1A18]/40">
            <div className="grid size-16 shrink-0 grid-cols-2 gap-0.5 overflow-hidden rounded-lg">{D.strategy.map((q) => <span key={q.k} style={{ background: q.bg }} />)}</div>
            <span className="min-w-0 flex-1"><span className="block text-[15px] font-semibold">Open the strategy map</span><span className="block text-[12.5px] text-mute">The same people by power and interest, and how the design treats each group</span></span>
            <ArrowUpRight size={18} className="shrink-0" />
          </button>
        </div>
      </div>
      {map && <StrategyMap onClose={() => setMap(false)} />}
    </Frame>
  );
}

/** Power × interest grid, opened over the page. */
function StrategyMap({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = o; };
  }, [onClose]);
  return createPortal(
    <motion.div className="fixed inset-0 z-[200] flex flex-col bg-[#111]/92 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}>
      <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-3 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0"><div className="truncate text-[16px] font-semibold">Stakeholder strategy map · power and interest</div><div className="font-mono text-[12px] text-white/55">Esc to close</div></div>
        <button onClick={onClose} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 hover:border-white/60"><X size={20} /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-10" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto max-w-[1040px] rounded-2xl bg-[#FAF8F4] p-5 text-[#1B1A18] md:p-8">
          <div className="grid grid-cols-[28px_1fr] gap-3">
            <div className="relative flex items-center justify-center"><div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#1B1A18]/30" /><span className="relative -rotate-90 whitespace-nowrap bg-[#FAF8F4] px-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-black/55">Power over the decision →</span></div>
            <div className="grid gap-3 md:grid-cols-2">
              {D.strategy.map((q, i) => (
                <motion.div key={q.k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }} className="flex flex-col rounded-2xl p-5" style={{ background: q.bg, color: q.fg }}>
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] opacity-70">{q.sub}</div>
                  <div className="mt-1 text-[24px] font-bold leading-tight">{q.t}</div>
                  <div className="mt-3 flex flex-wrap gap-1.5">{q.who.map((w) => <span key={w} className="rounded-full bg-white/85 px-2.5 py-1 text-[12.5px] text-[#1B1A18]">{w}</span>)}</div>
                  <p className="mt-4 border-t border-current/25 pt-3 text-[14px] leading-relaxed opacity-90">{q.how}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="ml-[40px] mt-3 flex items-center gap-3"><div className="h-px flex-1 bg-[#1B1A18]/30" /><span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-black/55">Interest in the outcome →</span><div className="h-px flex-1 bg-[#1B1A18]/30" /></div>
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}

/** Plain figures split by thin lines: no boxes. */
function Stats({ items, size = 40 }: { items: { v: string | number; t: string; hi?: boolean }[]; size?: number }) {
  return (
    <div className="grid divide-x divide-line" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((x) => (
        <div key={x.t} className="px-4 first:pl-0 last:pr-0">
          <div className="font-semibold leading-none" style={{ fontSize: size }}>{x.v}</div>
          {x.hi && <div className="mt-2 h-[3px] w-8 rounded-full bg-[#FAE01A]" />}
          <div className="mt-2 text-[12.5px] leading-snug text-mute">{x.t}</div>
        </div>
      ))}
    </div>
  );
}

// ── Personas ──────────────────────────────────────────────────
function Personas({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  const x = D.people[i];
  const frac = (n: string) => { const [a, b] = n.split("/").map(Number); return { a, b }; };
  return (
    <Frame s={s} right={
      <div className="flex gap-1 rounded-full bg-card p-1">{D.people.map((p, k) => <button key={p.id} onClick={() => setI(k)} className={`rounded-full px-4 py-2 text-[14px] transition ${k === i ? "text-white" : "text-mute"}`} style={k === i ? { background: p.color } : {}}>{p.name.split(" ")[0]}</button>)}</div>
    }>
      <AnimatePresence mode="wait">
        <motion.div key={x.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid overflow-hidden rounded-3xl bg-card @3xl:grid-cols-[0.8fr_1.6fr]">
          <div className="flex flex-col gap-4 p-6" style={{ background: x.bg }}>
            <div className="grid size-20 place-items-center rounded-full text-[28px] font-semibold text-white" style={{ background: x.color }}>{x.init}</div>
            <div><div className="text-[28px] font-semibold leading-tight">{x.name}</div><div className="mt-1 text-[14px] font-medium">{x.age}</div><div className="text-[13.5px] text-mute">{x.home}</div></div>
            <p className="font-serif text-[19px] italic leading-snug" style={{ color: x.color }}>“{x.quote}”</p>
          </div>
          <div className="grid gap-5 p-6 @xl:grid-cols-2">
            <div><Mono>Goals</Mono><ul className="mt-2 space-y-1.5 text-[15px]">{x.goals.map((g) => <li key={g} className="border-b border-line pb-1.5">{g}</li>)}</ul></div>
            <div><Mono>Frustrations</Mono><ul className="mt-2 space-y-1.5 text-[15px]">{x.frustrations.map((g) => <li key={g} className="border-b border-line pb-1.5">{g}</li>)}</ul></div>
            <div className="rounded-2xl border border-line p-4 @xl:col-span-2">
              <Mono>What the survey says</Mono>
              <div className="mt-3 grid gap-4 @xl:grid-cols-3">
                {x.survey.map((v) => { const { a, b } = frac(v.n); return (
                  <div key={v.t}>
                    <div className="text-[26px] font-semibold leading-none" style={{ color: x.color }}>{v.n}</div>
                    <div className="mt-1.5 flex flex-wrap gap-[3px]">{Array.from({ length: b }, (_, j) => <span key={j} className="size-2.5 rounded-full" style={{ background: j < a ? x.color : "transparent", boxShadow: `inset 0 0 0 1.5px ${x.color}` }} />)}</div>
                    <div className="mt-1.5 text-[13px] leading-snug text-mute">{v.t}</div>
                  </div>); })}
              </div>
              <p className="mt-4 text-[14px]"><b>Design signal:</b> {x.signal}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </Frame>
  );
}

// ── Principles ────────────────────────────────────────────────
function Principles({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  const r = D.principles[i];
  return (
    <Frame s={s}>
      <div className="grid items-center gap-10 @4xl:grid-cols-[1.4fr_0.6fr]">
        <div className="@container flex flex-col gap-2">
          {D.principles.map((x, k) => (
            <button key={x.t} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className={`flex gap-4 rounded-2xl p-5 text-left transition ${k === i ? "bg-card ring-2 ring-[#FAE01A]" : "hover:bg-card/60"}`}>
              <span className={`font-mono text-[13px] ${k === i ? "text-ink" : "text-dim"}`}>0{k + 1}</span>
              <div className="min-w-0 flex-1">
                <div className={`text-[21px] font-semibold ${k === i ? "" : "text-mute"}`}>{x.t}</div>
                <motion.div initial={false} animate={{ height: k === i ? "auto" : 0, opacity: k === i ? 1 : 0 }} className="overflow-hidden">
                  <p className="pt-1 text-[15.5px] text-mute">{x.d}</p>
                  <div className="mt-4 grid gap-4 @2xl:grid-cols-2">
                    <div className="border-t-2 border-[#FAE01A] pt-3"><Mono>Why · from our research</Mono><p className="mt-1.5 text-[14px] leading-relaxed text-ink/80">{x.why}</p></div>
                    <div className="border-t-2 border-[#FAE01A] pt-3"><Mono>Supporting literature</Mono><ul className="mt-1.5 flex flex-col gap-1.5">{x.lit.map((l) => <li key={l.t} className="text-[13.5px] leading-snug text-ink/80"><b>{l.who}</b> · {l.t}</li>)}</ul></div>
                  </div>
                </motion.div>
              </div>
            </button>
          ))}
        </div>
        <Phone k={r.screen} h={540} className="mx-auto" />
      </div>
    </Frame>
  );
}

// ── MoSCoW ────────────────────────────────────────────────────
function Moscow({ s }: { s: MS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const cols = [
    { t: "Must", l: D.moscow.must, c: "bg-[#1B1A18] text-white", chip: "bg-white/10" },
    { t: "Should", l: D.moscow.should, c: "bg-[#FAE01A] text-[#1B1A18]", chip: "bg-black/8" },
    { t: "Later", l: D.moscow.later, c: "bg-card", chip: "bg-[#EFEAE1]" },
  ];
  return (
    <Frame s={s}>
      <div ref={ref} className="grid gap-5 @4xl:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-3">
          <img src={D.ph("sketch")} alt="Paper sketches and sticky notes" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div className="grid grid-cols-2 gap-2">
            {D.moscow.themes.map((t, k) => (
              <motion.div key={t.t} initial={{ opacity: 0, rotate: -3, y: 10 }} animate={seen ? { opacity: 1, rotate: k % 2 ? 1.5 : -1.5, y: 0 } : {}} transition={{ delay: k * 0.1 }}
                className="rounded-lg bg-[#FFF3A8] p-3 shadow-[0_8px_18px_-10px_rgba(0,0,0,.35)]">
                <div className="text-[14px] font-semibold">{t.t}</div><ul className="mt-1 text-[12.5px] leading-snug text-black/70">{t.ideas.map((i) => <li key={i}>· {i}</li>)}</ul>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 @2xl:grid-cols-3">
            {cols.map((c, ci) => (
              <div key={c.t} className={`rounded-2xl p-4 ${c.c}`}>
                <div className="text-[20px] font-semibold">{c.t}</div>
                <ul className="mt-3 flex flex-col gap-1.5">{c.l.map((x, k) => <motion.li key={x} initial={{ opacity: 0, x: -8 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + ci * 0.15 + k * 0.04 }} className={`rounded-lg px-2.5 py-1.5 text-[13.5px] ${c.chip}`}>{x}</motion.li>)}</ul>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border-l-4 border-[#FAE01A] bg-card px-5 py-4 text-[17px] leading-snug"><Mono className="mb-1">The one rule</Mono>{D.moscow.rule}</div>
        </div>
      </div>
    </Frame>
  );
}

// ── Information architecture (the A3 map: entry → areas → screens → options) ──
type Node = { t: string; kids?: Node[] };
const TREE: Node[] = [
  { t: "Design a room", kids: [{ t: "Photo of the wall" }, { t: "Is this the wall?" }, { t: "Vibe", kids: [{ t: "18 vibes" }, { t: "Describe it" }, { t: "Own image" }] },
    { t: "4 designs", kids: [{ t: "Edit" }, { t: "Compare" }] }, { t: "Complete the look", kids: [{ t: "Paintings" }, { t: "Lamp" }] },
    { t: "Exact size", kids: [{ t: "A4 sheet" }, { t: "Tape" }, { t: "Measure visit" }] }, { t: "Material & price", kids: [{ t: "Owner" }, { t: "Renter" }] }] },
  { t: "Your home", kids: [{ t: "Room page" }, { t: "Past orders" }] },
  { t: "Library", kids: [{ t: "Themes" }, { t: "Real homes" }, { t: "Saved" }] },
  { t: "Cart", kids: [{ t: "Checkout & pay" }, { t: "Orders & tracking" }] },
  { t: "Account", kids: [{ t: "Language · मराठी" }, { t: "Help on WhatsApp" }] },
];
const PILL = ["bg-[#FAE01A] text-[#1B1A18]", "bg-[#1B1A18] text-white", "bg-[#E9E4DB] text-[#1B1A18]", "bg-[#FBF1A6] text-[#1B1A18]"];
function Pill({ t, d, dim }: { t: string; d: number; dim?: boolean }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-medium transition-opacity duration-200 ${d === 1 ? "px-3.5 py-1.5 text-[14px] font-semibold" : ""} ${PILL[d]} ${dim ? "opacity-25" : ""}`}>{t}</span>;
}
/** One level of the tree: each child gets a stub and its own piece of the vertical line. */
function Kids({ nodes, d, on, setOn, root }: { nodes: Node[]; d: number; on: string | null; setOn: (t: string | null) => void; root?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      {nodes.map((n, k) => {
        const branch = root ?? n.t;
        const dim = on !== null && on !== branch;
        const first = k === 0, last = k === nodes.length - 1;
        return (
          <div key={n.t} className="relative flex items-center pl-5" onMouseEnter={d === 1 ? () => setOn(n.t) : undefined}>
            <span className={`absolute left-0 w-px bg-[#C9C2B6] ${first ? "top-1/2" : "top-[-3px]"} ${last ? "bottom-1/2" : "bottom-[-3px]"} ${nodes.length === 1 ? "hidden" : ""}`} />
            <span className="absolute left-0 top-1/2 h-px w-5 bg-[#C9C2B6]" />
            <Pill t={n.t} d={d} dim={dim} />
            {n.kids && <><span className="h-px w-5 shrink-0 bg-[#C9C2B6]" /><Kids nodes={n.kids} d={Math.min(d + 1, 3)} on={on} setOn={setOn} root={branch} /></>}
          </div>
        );
      })}
    </div>
  );
}
function IA({ s }: { s: MS }) {
  const [on, setOn] = useState<string | null>(null);
  const legend = [["Entry", "Where every visit starts"], ["Main area", "Tabs in the bottom bar"], ["Screen", "A step inside an area"], ["Option / state", "A choice on that screen"]];
  return (
    <Frame s={s}>
      <div className="grid gap-8 @4xl:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-6 @4xl:items-start">
          <Phone k="home" h={420} />
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 @4xl:grid-cols-1">
            {legend.map(([t, d], k) => <div key={t}><Pill t={t} d={k} /><div className="mt-1 text-[12.5px] text-mute">{d}</div></div>)}
          </div>
        </div>
        <div className="min-w-0 overflow-x-auto rounded-3xl bg-card p-6 [scrollbar-width:none]" onMouseLeave={() => setOn(null)}>
          <div className="mx-auto flex w-max items-center">
            <Pill t="Home" d={0} />
            <span className="h-px w-5 shrink-0 bg-[#C9C2B6]" />
            <Kids nodes={TREE} d={1} on={on} setOn={setOn} />
          </div>
          <p className="mt-5 text-[14px] text-mute">Hover an area to follow its branch. A first-time visitor only ever sees the top branch: Design a room.</p>
        </div>
      </div>
    </Frame>
  );
}

// ── Wireframes → hi-fi ────────────────────────────────────────
const WF = [
  { n: 1, k: "home", t: "One CTA, “Design a room”, above the fold" }, { n: 2, k: "camera", t: "Why we ask for the camera, before the system prompt" },
  { n: 3, k: "wall", t: "Four draggable corners; furniture stays in front" }, { n: 4, k: "vibe", t: "Vibes as photos of real rooms, not words" },
  { n: 5, k: "designs", t: "Swipe four designs; before/after on the photo" }, { n: 6, k: "look", t: "Art and lamp are optional add-ons, prices shown" },
  { n: 7, k: "price", t: "Owner or renter first; it changes the material" }, { n: 8, k: "cart", t: "Many rooms, one delivery, one installer visit" },
];
function Evolution({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  const [x, setX] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const w = WF[i];
  const drag = (cx: number) => { const r = box.current?.getBoundingClientRect(); if (r) setX(Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100))); };
  return (
    <Frame s={s}>
      <div className="grid gap-6 @4xl:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-2">
          {WF.map((f, k) => (
            <button key={f.n} onClick={() => { setI(k); setX(50); }} onMouseEnter={() => setI(k)} className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-left text-[15px] transition ${k === i ? "bg-[#1B1A18] text-white" : "bg-card hover:bg-[#EFEAE1]"}`}>
              <span className={`font-mono text-[12px] ${k === i ? "text-[#FAE01A]" : "text-dim"}`}>0{f.n}</span>{f.t}
            </button>
          ))}
          <p className="mt-1 text-[13.5px] text-mute">390 pt frame · 20 pt margins · 4 columns · 12 pt gutter · 8 pt spacing · 48 pt minimum tap target</p>
        </div>
        <div className="mx-auto flex flex-col items-center gap-2">
          <div ref={box} className="relative h-[540px] w-[262px] cursor-ew-resize select-none overflow-hidden rounded-[30px] bg-[#111] p-[6px]"
            onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); drag(e.clientX); }} onPointerMove={(e) => e.buttons && drag(e.clientX)}>
            <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-white">
              <img src={D.scr(w.k)} alt="High fidelity" className="absolute inset-0 size-full object-cover object-top" />
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
                <img src={D.M(`wf/${w.n}.webp`)} alt="Wireframe" className="absolute inset-0 size-full bg-white object-cover object-top" />
              </div>
              <div className="absolute inset-y-0 w-[2px] bg-[#FAE01A]" style={{ left: `${x}%` }}><span className="absolute top-1/2 -ml-[15px] grid size-8 -translate-y-1/2 place-items-center rounded-full bg-[#FAE01A] text-[12px] font-bold text-[#1B1A18] shadow">⇆</span></div>
            </div>
          </div>
          <div className="flex w-[262px] justify-between text-[12px] text-mute"><span>Wireframe</span><span>Drag</span><span>High fidelity</span></div>
        </div>
      </div>
    </Frame>
  );
}

// ── User flow ─────────────────────────────────────────────────
function Flow({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  const st = D.flow[i];
  return (
    <Frame s={s}>
      <div className="grid gap-6 @4xl:grid-cols-[auto_1fr]">
        <div className="mx-auto flex flex-col items-center gap-3">
          <Phone k={st.k} h={520} />
          <div className="flex items-center gap-2">
            <button onClick={() => setI(Math.max(0, i - 1))} className="rounded-full border border-line bg-card px-4 py-2 text-[14px]">← Back</button>
            <span className="font-mono text-[13px] text-mute">{String(i + 1).padStart(2, "0")} / 16</span>
            <button onClick={() => setI(Math.min(15, i + 1))} className="rounded-full bg-[#FAE01A] px-4 py-2 text-[14px] font-semibold text-[#1B1A18]">Next →</button>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-card p-5">
              <Mono>{String(i + 1).padStart(2, "0")} · {st.t}</Mono>
              <p className="mt-1.5 text-[20px] font-medium leading-snug">{st.d}</p>
              {st.fail && <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FAE01A] px-3 py-1.5 text-[13.5px] font-semibold text-[#1B1A18]"><AlertTriangle size={14} />Recovery: {st.fail}</div>}
            </motion.div>
          </AnimatePresence>
          <div className="grid grid-cols-4 gap-2 @2xl:grid-cols-8">
            {D.flow.map((f, k) => (
              <button key={f.k} onClick={() => setI(k)} className={`group relative overflow-hidden rounded-xl text-left ring-2 transition ${k === i ? "ring-[#1B1A18]" : f.fail ? "ring-[#FAE01A]/70" : "ring-transparent hover:ring-line"}`}>
                <img src={D.scr(f.k)} alt="" className="aspect-[1170/2532] w-full bg-[#F6F3EE] object-cover object-top" />
                <span className={`absolute left-1 top-1 rounded-full px-1.5 font-mono text-[10px] ${k === i ? "bg-[#1B1A18] text-white" : "bg-white/90"}`}>{String(k + 1).padStart(2, "0")}</span>
                {f.fail && <span className="absolute bottom-1 right-1 grid size-4 place-items-center rounded-full bg-[#FAE01A] text-[9px] font-bold">!</span>}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-[13px] text-mute"><span className="flex items-center gap-1.5"><span className="size-3 rounded ring-2 ring-[#1B1A18]" />Current step</span><span className="flex items-center gap-1.5"><span className="size-3 rounded ring-2 ring-[#FAE01A]" />Has a recovery path</span></div>
        </div>
      </div>
    </Frame>
  );
}

// ── Design system: foundations ────────────────────────────────
function Foundations({ s }: { s: MS }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (v: string) => { try { navigator.clipboard?.writeText(v); } catch {} setCopied(v); setTimeout(() => setCopied(null), 1200); };
  return (
    <Frame s={s}>
      <div className="grid gap-5 @4xl:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Mono>Colour · tokens.json · tap to copy</Mono>
          <div className="mt-3 grid grid-cols-2 gap-2 @2xl:grid-cols-5">
            {D.colors.map((c) => (
              <button key={c.n} onClick={() => copy(c.v)} className="overflow-hidden rounded-2xl bg-card text-left ring-1 ring-line transition hover:-translate-y-0.5">
                <div className="flex h-20 items-end p-2.5 text-[12px] font-semibold" style={{ background: c.v, color: c.on }}>{copied === c.v ? "Copied" : c.v}</div>
                <div className="p-2.5"><div className="font-mono text-[12px] font-semibold">{c.n}</div><div className="mt-0.5 text-[11.5px] leading-snug text-mute">{c.u}</div></div>
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 @2xl:grid-cols-2">
            <div className="rounded-2xl bg-card p-4"><Mono>Spacing · px</Mono><div className="mt-3 flex items-end gap-2">{D.spacing.map((v) => <div key={v} className="flex flex-col items-center gap-1"><span className="rounded-sm bg-[#FAE01A]" style={{ width: v, height: v }} /><span className="font-mono text-[11px] text-mute">{v}</span></div>)}</div></div>
            <div className="rounded-2xl bg-card p-4"><Mono>Radius</Mono><div className="mt-3 flex items-end gap-3">{D.radii.map((r) => <div key={r.n} className="flex flex-col items-center gap-1"><span className="size-11 border-2 border-[#1B1A18] bg-[#EFEAE1]" style={{ borderRadius: Math.min(r.v, 22) }} /><span className="font-mono text-[11px] text-mute">{r.n} {r.v === 999 ? "full" : r.v}</span></div>)}</div></div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="grid place-items-center rounded-3xl bg-[#FAE01A] p-8"><img src={D.ph("logo")} alt="MAD logo" className="size-36 rounded-full" /></div>
          <div className="rounded-2xl bg-card p-5 text-[14.5px] leading-relaxed">
            <Mono className="mb-2">The rules</Mono>
            <ul className="space-y-1.5"><li><b>Yellow</b> is the one main action on a screen, never a state, tag or decoration.</li><li><b>Selection is ink:</b> a 2px outline, a faint tint and a check.</li><li><b>Success and danger</b> always travel with an icon and words.</li><li>Every text pair meets <b>WCAG AA</b>.</li></ul>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── Design system: type & voice ───────────────────────────────
function TypeVoice({ s }: { s: MS }) {
  const [mr, setMr] = useState(false);
  return (
    <Frame s={s} right={<div className="flex gap-1 rounded-full bg-card p-1">{["English", "मराठी"].map((t, k) => <button key={t} onClick={() => setMr(!!k)} className={`rounded-full px-4 py-2 text-[14px] ${mr === !!k ? "bg-[#1B1A18] text-white" : "text-mute"}`}>{t}</button>)}</div>}>
      <div className="grid gap-5 @4xl:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-3xl bg-card p-6" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, 'Anek Devanagari', sans-serif" }}>
          <Mono className="mb-3">Type scale · Helvetica Neue + Anek Devanagari</Mono>
          {D.typeScale.map((t) => (
            <div key={t.n} className="grid grid-cols-[90px_1fr] items-baseline gap-4 border-b border-line py-2.5 last:border-0">
              <div className="font-mono text-[11.5px] text-dim">{t.n}<br />{t.s} / {t.w}</div>
              <div><div style={{ fontSize: t.s, fontWeight: t.w, lineHeight: 1.15 }}>{mr ? MR[t.n] : t.sample}</div><div className="mt-0.5 text-[12px] text-mute">{t.u}</div></div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <div className="rounded-3xl bg-[#1B1A18] p-6 text-white"><div className="text-[64px] font-bold leading-none text-[#FAE01A]">अआक</div><p className="mt-2 text-[22px] leading-snug">तुमची भिंत, तुमच्या मापाची.</p><p className="mt-1 text-[13px] text-white/60">Anek Devanagari carries Marathi and Hindi. Sentence case everywhere: uppercase labels break in Devanagari.</p></div>
          <div className="rounded-2xl bg-card p-5">
            <Mono className="mb-2">Voice · say what happens, in their words</Mono>
            {D.voice.map((v) => <div key={v.good} className="grid grid-cols-2 gap-2 border-b border-line py-2 text-[13.5px] last:border-0"><span className="text-[#B3261E] line-through decoration-1">{v.bad}</span><span className="font-medium">{v.good}</span></div>)}
          </div>
        </div>
      </div>
    </Frame>
  );
}
const MR: Record<string, string> = { Display: "तुमची भिंत, तुमच्या मापाची.", Title: "हीच भिंत आहे का?", Heading: "मटेरियल आणि किंमत", Body: "कोपऱ्यापासून कोपऱ्यापर्यंत मोजा (A).", Label: "पील-अँड-स्टिक · काढता येणारे", Fine: "GST सहित (₹३,२४९)" };

// ── Design system: live components ────────────────────────────
function Components({ s }: { s: MS }) {
  const [chips, setChips] = useState<string[]>(["Living room"]);
  const [opt, setOpt] = useState(0);
  const [tab, setTab] = useState(0);
  const [done, setDone] = useState(2);
  const [prog, setProg] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  useEffect(() => { if (!seen) return; const t = setInterval(() => setProg((p) => (p >= 4 ? 0 : p + 1)), 1100); return () => clearInterval(t); }, [seen]);
  const area = 113, mat = D.rates[opt];
  const wall = Math.round((area * mat.r) / 10) * 10, inst = 1800, total = wall + inst, gst = Math.round((total * 18) / 118);
  const card = "rounded-2xl bg-white p-4 ring-1 ring-[#E4DED4]";
  const tag = (t: string) => <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5F5A52]">{t}</div>;
  return (
    <Frame s={s}>
      <div ref={ref} className="grid gap-3 rounded-3xl bg-[#F6F3EE] p-4 text-[#1B1A18] ring-1 ring-line @3xl:grid-cols-3 md:p-5">
        <div className={card}>{tag("Button")}
          <div className="flex flex-col gap-2">
            <button className="flex h-[52px] items-center justify-center gap-2 rounded-xl bg-[#FAE01A] text-[16px] font-semibold"><Camera size={17} />Design a room →</button>
            <button className="h-[52px] rounded-xl bg-white text-[16px] font-semibold ring-[1.5px] ring-[#1B1A18]">Enter tape size</button>
            <button className="flex h-11 items-center justify-center gap-2 text-[15px] font-medium"><MessageCircle size={16} />Talk to a designer</button>
          </div>
          <p className="mt-2 text-[12px] text-[#5F5A52]">One yellow main button per screen · 52px · label then →</p>
        </div>
        <div className={card}>{tag("Chip · tap to select")}
          <div className="flex flex-wrap gap-2">
            {["Living room", "Bedroom", "Study", "Pooja room", "Kids' room"].map((c) => { const on = chips.includes(c); return (
              <button key={c} onClick={() => setChips(on ? chips.filter((x) => x !== c) : [...chips, c])} className={`flex h-11 items-center gap-1.5 rounded-full px-4 text-[14px] transition ${on ? "bg-[#1B1A18] text-white" : "bg-white ring-1 ring-[#8C857A]"}`}>{on && <Check size={14} />}{c}</button>); })}
          </div>
          <div className="mt-4">{tag("Project chip")}
            <button onClick={() => setDone((done + 1) % 5)} className="flex h-10 items-center gap-2.5 rounded-full bg-white pl-4 pr-3 text-[14px] ring-1 ring-[#D6CFC3]">Living room
              <span className="flex gap-1">{[0, 1, 2, 3].map((d) => <span key={d} className={`size-2 rounded-full ${d < done ? "bg-[#1B1A18]" : "ring-1 ring-[#8C857A]"}`} />)}</span><ChevronRight size={15} /></button>
            <p className="mt-1.5 text-[12px] text-[#5F5A52]">Photo · Vibe · Designs · Order. Tap to advance.</p>
          </div>
        </div>
        <div className={card}>{tag("Status banner")}
          <div className="flex flex-col gap-2 text-[13.5px]">
            <div className="flex gap-2 rounded-xl bg-[#EFEAE1] p-3"><Info size={16} className="mt-0.5 shrink-0" /><span><b>Tip</b> · Keep all four corners in the frame.</span></div>
            <div className="flex gap-2 rounded-xl bg-[#E6F0E8] p-3 text-[#2E6B3F]"><ShieldCheck size={16} className="mt-0.5 shrink-0" /><span><b>Our size wrong? We reprint free.</b></span></div>
            <div className="flex gap-2 rounded-xl bg-[#F9E8E6] p-3 text-[#B3261E]"><AlertTriangle size={16} className="mt-0.5 shrink-0" /><span><b>A4 not found.</b> Your design is saved.</span></div>
          </div>
        </div>
        <div className={`${card} @3xl:col-span-2`}>{tag("Option card + price line · select a material")}
          <div className="grid gap-3 @2xl:grid-cols-[1fr_0.9fr]">
            <div className="flex flex-col gap-2">
              {D.rates.map((r, k) => (
                <button key={r.k} onClick={() => setOpt(k)} className={`relative flex items-center gap-3 rounded-[14px] p-3.5 text-left transition ${k === opt ? "bg-[#F1EEE8] ring-2 ring-[#1B1A18]" : "bg-white ring-1 ring-[#8C857A]"}`}>
                  {k === 0 && <span className="absolute -top-2.5 left-3 rounded-full bg-[#1B1A18] px-2 py-0.5 text-[10.5px] font-semibold text-white">Best for renters</span>}
                  <span className="size-10 shrink-0 rounded-lg bg-cover" style={{ backgroundImage: `url(${D.mural(["japandi", "trad", "geo"][k])})` }} />
                  <span className="flex-1"><span className="block text-[15px] font-semibold">{r.t}</span><span className="block text-[12.5px] text-[#5F5A52]">{r.d}</span></span>
                  <span className="text-[14px] font-semibold tabular-nums">₹{r.r}/sq ft</span>
                  <span className={`grid size-5 place-items-center rounded-full ${k === opt ? "bg-[#1B1A18] text-white" : "ring-[1.5px] ring-[#8C857A]"}`}>{k === opt && <Check size={12} strokeWidth={3} />}</span>
                </button>
              ))}
            </div>
            <div className="rounded-2xl bg-white ring-1 ring-[#E4DED4]">
              {[[`Wall · ${mat.t}`, wall], ["Installer, one room", inst]].map(([a, b]) => <div key={a as string} className="flex justify-between border-b border-[#E4DED4] px-4 py-3 text-[15px]"><span>{a}</span><span className="tabular-nums">₹{(b as number).toLocaleString("en-IN")}</span></div>)}
              <div className="flex items-end justify-between px-4 py-3"><span><span className="block text-[15px] font-semibold">Total</span><span className="text-[12.5px] text-[#5F5A52]">GST included (₹{gst.toLocaleString("en-IN")})</span></span><motion.span key={total} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="text-[24px] font-bold tabular-nums">₹{total.toLocaleString("en-IN")}</motion.span></div>
              <div className="px-4 pb-4"><button className="h-[52px] w-full rounded-xl bg-[#FAE01A] text-[16px] font-semibold">Pay ₹{Math.round(total / 2).toLocaleString("en-IN")} now →</button><p className="mt-1.5 text-center text-[12px] text-[#5F5A52]">50% now, the rest after installation · 113 sq ft wall</p></div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className={card}>{tag("Waiting card")}
            <div className="flex items-center gap-3">
              <svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="#D6CFC3" strokeWidth="5" /><motion.circle cx="26" cy="26" r="22" fill="none" stroke="#1B1A18" strokeWidth="5" strokeLinecap="round" transform="rotate(-90 26 26)" strokeDasharray={138} animate={{ strokeDashoffset: 138 - (138 * prog) / 4 }} /></svg>
              <div><div className="text-[15px] font-semibold">Making your designs</div><div className="text-[12.5px] text-[#5F5A52]">{prog} of 4 ready · about {Math.max(0, (4 - prog) * 5)} seconds left</div></div>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5">{[0, 1, 2, 3].map((k) => <div key={k} className="aspect-[3/4] overflow-hidden rounded-md bg-[#EFEAE1]">{k < prog && <motion.img initial={{ opacity: 0 }} animate={{ opacity: 1 }} src={D.mural(["japandi", "forest", "wabi", "beach"][k])} className="size-full object-cover" alt="" />}</div>)}</div>
          </div>
          <div className={card}>{tag("Bottom nav")}
            <div className="flex justify-around">{[{ t: "Home", I: Home }, { t: "Library", I: Heart }, { t: "Cart", I: ShoppingBag }, { t: "Account", I: User }].map((x, k) => (
              <button key={x.t} onClick={() => setTab(k)} aria-current={k === tab ? "page" : undefined} className={`relative flex flex-col items-center gap-1 px-2 pt-2 text-[12.5px] ${k === tab ? "font-semibold" : "text-[#5F5A52]"}`}>
                {k === tab && <motion.span layoutId="madnav" className="absolute -top-0 h-[3px] w-8 rounded-full bg-[#1B1A18]" />}<x.I size={21} />{x.t}</button>))}</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── Wall scan ─────────────────────────────────────────────────
function Scan({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  return (
    <Frame s={s}>
      <div className="grid gap-6 @4xl:grid-cols-[auto_1fr]">
        <Phone k={D.scan[i].k} h={520} className="mx-auto" />
        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-2 @2xl:grid-cols-4">
            {D.scan.map((x, k) => (
              <button key={x.t} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className={`rounded-2xl p-4 text-left transition ${k === i ? "bg-[#1B1A18] text-white" : "bg-card hover:bg-[#EFEAE1]"}`}>
                <div className={`font-mono text-[12px] ${k === i ? "text-[#FAE01A]" : "text-dim"}`}>0{k + 1}</div><div className="mt-1 text-[17px] font-semibold">{x.t}</div>
                <p className={`mt-1 text-[13.5px] leading-snug ${k === i ? "text-white/75" : "text-mute"}`}>{x.d}</p>
              </button>
            ))}
          </div>
          <Mono>Under the hood</Mono>
          <div className="grid gap-2 @2xl:grid-cols-3">{D.underHood.map((u) => <div key={u.t} className="rounded-2xl border border-line p-4"><div className="text-[16px] font-semibold">{u.t}</div><p className="mt-1 text-[14px] leading-snug text-mute">{u.d}</p></div>)}</div>
          <p className="text-[14px] text-mute">Fallbacks: Less / Normal / More sensitivity, cover everything, a tape size or a measure visit.</p>
        </div>
      </div>
    </Frame>
  );
}

// ── Core experience ───────────────────────────────────────────
const CORE = [
  { k: "vibe2", t: "Pick a feel", d: "Tap a vibe, or type “calm, beige, with mountains”." },
  { k: "making", t: "Making designs", d: "Drafts arrive one by one; leave and we WhatsApp you." },
  { k: "designs", t: "Four designs", d: "Swipe, flip before/after, or “More like this”." },
  { k: "edit", t: "Make it yours", d: "Zoom, mirror, warmer, softer, or “make it pink”." },
  { k: "compare", t: "Compare two", d: "Two designs, one wall, one slider." },
  { k: "look", t: "Complete the look", d: "Paintings and a lamp in the mural's colours." },
];
function Core({ s }: { s: MS }) {
  const [i, setI] = useState(0);
  return (
    <Frame s={s}>
      <div className="grid gap-6 @4xl:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-2">
          {CORE.map((c, k) => (
            <button key={c.k} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className={`rounded-2xl p-4 text-left transition ${k === i ? "bg-card ring-2 ring-[#FAE01A]" : "hover:bg-card/60"}`}>
              <div className="flex items-baseline gap-3"><span className="font-mono text-[12px] text-dim">0{k + 1}</span><span className={`text-[19px] font-semibold ${k === i ? "" : "text-mute"}`}>{c.t}</span></div>
              <motion.p initial={false} animate={{ height: k === i ? "auto" : 0, opacity: k === i ? 1 : 0 }} className="overflow-hidden pl-8 pt-1 text-[15px] leading-relaxed text-mute">{c.d}</motion.p>
            </button>
          ))}
        </div>
        <Phone k={CORE[i].k} h={560} className="mx-auto" />
      </div>
    </Frame>
  );
}

// ── Vibes ─────────────────────────────────────────────────────
function Vibes({ s }: { s: MS }) {
  const [hov, setHov] = useState<string | null>(null);
  const [ref, seen] = useSeen<HTMLDivElement>(0.1);
  return (
    <Frame s={s}>
      <div ref={ref} className="grid grid-cols-2 gap-2 @2xl:grid-cols-3 @4xl:grid-cols-6">
        {D.vibes.map((v, k) => (
          <motion.button key={v.k} onMouseEnter={() => setHov(v.k)} onMouseLeave={() => setHov(null)} onClick={() => setHov(hov === v.k ? null : v.k)}
            initial={{ opacity: 0, y: 14 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: (k % 6) * 0.05 + Math.floor(k / 6) * 0.12 }}
            className="group relative overflow-hidden rounded-2xl text-left">
            <img src={D.mural(v.k, 0)} alt={v.t} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
            <img src={D.mural(v.k, 1)} alt="" className={`absolute inset-0 aspect-[4/3] w-full object-cover transition duration-500 ${hov === v.k ? "opacity-100" : "opacity-0"}`} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2.5 pt-8 text-[13.5px] font-semibold text-white">{String(k + 1).padStart(2, "0")} · {v.t}</div>
            {v.added && <span className="absolute right-2 top-2 rounded-full bg-[#FAE01A] px-2 py-0.5 text-[10.5px] font-semibold text-[#1B1A18]">New in app</span>}
          </motion.button>
        ))}
      </div>
      <p className="mt-4 text-[14.5px] text-mute">Murals keep what the real rooms share: a light base, low contrast, true wall scale. Hover for a second mural.</p>
    </Frame>
  );
}

// ── Size, price & order (a working calculator) ────────────────
function Price({ s }: { s: MS }) {
  const [w, setW] = useState(12), [h, setH] = useState(9), [m, setM] = useState(0), [set, setSet] = useState({ art: false, lamp: false, inst: true });
  const area = w * h, rate = D.rates[m].r;
  const wall = Math.round((area * rate) / 10) * 10;
  const lines: [string, number][] = [[`Wall · ${w} × ${h} ft · ${area} sq ft`, wall]];
  if (set.art) lines.push(["Two framed paintings", 5600]);
  if (set.lamp) lines.push(["Table lamp", 3800]);
  if (set.inst) lines.push(["Installer, one room", 1800]);
  const total = lines.reduce((a, [, v]) => a + v, 0), gst = Math.round((total * 18) / 118), panels = Math.ceil((w * 30.48) / 70);
  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  return (
    <Frame s={s}>
      <div className="grid gap-6 @4xl:grid-cols-[1fr_1fr_auto]">
        <div className="flex flex-col gap-4 rounded-3xl bg-card p-5">
          <Mono>Try the pricing rules</Mono>
          {[["Width", w, setW, 6, 20], ["Height", h, setH, 7, 12]].map(([t, v, f, a, b]) => (
            <label key={t as string} className="block"><div className="flex justify-between text-[15px]"><span>{t as string}</span><b className="tabular-nums">{v as number} ft</b></div>
              <input type="range" min={a as number} max={b as number} value={v as number} onChange={(e) => (f as (n: number) => void)(+e.target.value)} className="mt-2 w-full accent-[#1B1A18]" /></label>
          ))}
          <div className="flex flex-col gap-1.5">{D.rates.map((r, k) => <button key={r.k} onClick={() => setM(k)} className={`flex justify-between rounded-xl px-3.5 py-2.5 text-left text-[14px] ${k === m ? "bg-[#F1EEE8] ring-2 ring-[#1B1A18]" : "ring-1 ring-[#8C857A]"}`}><span>{r.t}</span><span className="tabular-nums">₹{r.r}/sq ft</span></button>)}</div>
          <div className="flex flex-wrap gap-2">{([["art", "Paintings ₹5,600"], ["lamp", "Lamp ₹3,800"], ["inst", "Installer ₹1,800"]] as const).map(([k, t]) => (
            <button key={k} onClick={() => setSet({ ...set, [k]: !set[k] })} className={`flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[13.5px] ${set[k] ? "bg-[#1B1A18] text-white" : "ring-1 ring-[#8C857A]"}`}>{set[k] && <Check size={13} />}{t}</button>))}</div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="rounded-3xl bg-white ring-1 ring-line">
            {lines.map(([a, b]) => <div key={a} className="flex justify-between gap-3 border-b border-line px-5 py-3.5 text-[15px]"><span>{a}</span><span className="tabular-nums">{fmt(b)}</span></div>)}
            <div className="flex items-end justify-between px-5 py-4"><span><b className="block text-[16px]">Total</b><span className="text-[13px] text-mute">GST included ({fmt(gst)})</span></span><motion.span key={total} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-[30px] font-bold tabular-nums">{fmt(total)}</motion.span></div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-2xl bg-[#FAE01A] p-4 text-[#1B1A18]"><div className="text-[13px]">Pay now</div><div className="text-[22px] font-bold tabular-nums">{fmt(Math.round(total / 2))}</div><div className="text-[12px]">50%, rest after install</div></div>
            <div className="rounded-2xl bg-card p-4"><div className="text-[13px] text-mute">Print panels</div><div className="text-[22px] font-bold">{panels}</div><div className="text-[12px] text-mute">one per 70 cm, 5 cm trim</div></div>
          </div>
          <div className="flex gap-2 rounded-2xl bg-[#E6F0E8] p-3.5 text-[14px] text-[#2E6B3F]"><ShieldCheck size={17} className="mt-0.5 shrink-0" /><span><b>Our size wrong? We reprint free.</b> Exact size from an A4 sheet, a tape, or a measure visit.</span></div>
        </div>
        <div className="mx-auto flex gap-3"><Phone k="exact" h={420} /><Phone k="price" h={420} className="hidden @6xl:block" /></div>
      </div>
    </Frame>
  );
}

// ── After the order ───────────────────────────────────────────
function After({ s }: { s: MS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s}>
      <div ref={ref} className="mb-6 flex items-center overflow-x-auto rounded-2xl bg-card p-4">
        {D.trackSteps.map((t, k) => (
          <div key={t} className="flex shrink-0 items-center">
            <motion.span initial={{ scale: 0.6, opacity: 0.3 }} animate={seen ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 0.2 + k * 0.15 }} className="flex items-center gap-2 text-[14px] font-medium">
              <span className="grid size-7 place-items-center rounded-full bg-[#1B1A18] text-white"><Check size={14} /></span>{t}</motion.span>
            {k < D.trackSteps.length - 1 && <motion.span className="mx-2 h-[2px] w-8 origin-left bg-[#1B1A18]" initial={{ scaleX: 0 }} animate={seen ? { scaleX: 1 } : {}} transition={{ delay: 0.3 + k * 0.15 }} />}
          </div>
        ))}
        <span className="ml-4 shrink-0 text-[15px] font-semibold">तुमची भिंत तयार आहे ✓</span>
      </div>
      <div className="grid grid-cols-2 gap-4 @3xl:grid-cols-5">
        {D.after.map((a, k) => (
          <motion.div key={a.k} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: k * 0.08 }} className="flex flex-col items-center gap-3 text-center">
            <Phone k={a.k} h={330} />
            <div><div className="font-mono text-[11px] text-dim">0{k + 1}</div><div className="text-[16px] font-semibold">{a.t}</div><p className="mt-0.5 text-[13.5px] leading-snug text-mute">{a.d}</p></div>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

// ── Vendor dashboards ─────────────────────────────────────────
function Vendor({ s }: { s: MS }) {
  const [step, setStep] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  useEffect(() => { if (!seen) return; const t = setInterval(() => setStep((x) => (x + 1) % D.pipeline.length), 1200); return () => clearInterval(t); }, [seen]);
  return (
    <Frame s={s}>
      <div ref={ref} className="mb-5 flex flex-wrap items-center gap-1.5">
        {D.pipeline.map((p, k) => <span key={p} className="flex items-center gap-1.5"><span className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition ${k === step ? "bg-[#FAE01A] text-[#1B1A18]" : k < step ? "bg-[#1B1A18] text-white" : "bg-card text-mute"}`}>{p}</span>{k < D.pipeline.length - 1 && <ChevronRight size={14} className="text-dim" />}</span>)}
      </div>
      <div className="grid gap-5 @4xl:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-3xl bg-card">
          <img src={D.ph("studio")} alt="Print studio desktop dashboard on a laptop in the workshop" className="aspect-[16/9] w-full object-cover" />
          <div className="p-5"><div className="flex items-center gap-2 text-[18px] font-semibold"><Printer size={18} />Print studio · desktop dashboard</div>
            <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[14.5px] @xl:grid-cols-2">{D.studio.map((x) => <li key={x} className="flex gap-2"><Check size={15} className="mt-1 shrink-0" />{x}</li>)}</ul></div>
        </div>
        <div className="rounded-3xl bg-card p-5">
          <div className="flex items-center gap-2 text-[18px] font-semibold"><Hammer size={18} />Installer · mobile app</div>
          <div className="mt-4 flex justify-center gap-3"><Phone k="inst-today" h={290} /><Phone k="inst-panel" h={290} /></div>
          <ul className="mt-4 grid gap-1.5 text-[14px]">{D.installer.map((x) => <li key={x} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0" />{x}</li>)}</ul>
        </div>
      </div>
    </Frame>
  );
}

// ── Live prototype ────────────────────────────────────────────
function Proto({ s }: { s: MS }) {
  const p = usePresent();
  const [on, setOn] = useState(false);
  return (
    <Frame s={s}>
      <div className="grid items-center gap-8 @4xl:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-4">
          <p className="text-[19px] leading-relaxed">Prototype v3, running in the page. Payment is simulated. Try this path:</p>
          <div className="grid gap-2 @xl:grid-cols-2 text-[14.5px]">
            {["Design a room", "Take a photo", "Pick a vibe", "Check out"].map((t, k) => <div key={t} className="flex items-center gap-3 rounded-xl bg-card px-3 py-2.5"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#FAE01A] text-[13px] font-semibold text-[#1B1A18]">{k + 1}</span>{t}</div>)}
          </div>
          <a href="https://mad-spaces-prototype.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-[14px] text-mute hover:text-ink">Open it full screen <ArrowRight size={15} /></a>
        </div>
        <div className="relative mx-auto rounded-[40px] bg-[#111] p-[8px] shadow-[0_40px_80px_-30px_rgba(27,26,24,.6)]" style={{ width: 390 * 0.82 + 16, height: 844 * 0.82 + 16 }}>
          <div className="relative overflow-hidden rounded-[32px] bg-[#F6F3EE]" style={{ width: 390 * 0.82, height: 844 * 0.82 }}>
            {on || p ? (
              <iframe title="MAD Spaces prototype" src={D.M("proto/index.html")} className="absolute left-0 top-0 origin-top-left border-0" style={{ width: 390, height: 844, transform: "scale(0.82)" }} />
            ) : (
              <button onClick={() => setOn(true)} className="group absolute inset-0">
                <img src={D.scr("home")} alt="" className="size-full object-cover object-top" />
                <span className="absolute inset-0 grid place-items-center bg-black/30 transition group-hover:bg-black/40"><span className="flex items-center gap-2 rounded-full bg-[#FAE01A] px-5 py-3 text-[16px] font-semibold text-[#1B1A18]">Start the prototype <ArrowRight size={17} /></span></span>
              </button>
            )}
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── Usability testing ─────────────────────────────────────────
function Testing({ s }: { s: MS }) {
  const [heat, setHeat] = useState(true);
  const T = D.testing;
  return (
    <Frame s={s} right={<button onClick={() => setHeat(!heat)} className="rounded-full border border-line bg-card px-4 py-2 text-[14px] text-mute hover:text-ink">{heat ? "Hide heatmaps" : "Show heatmaps"}</button>}>
      <div className="grid gap-5 @4xl:grid-cols-[0.75fr_1.25fr]">
        <div className="flex flex-col gap-3">
          <Stats items={[{ v: T.people, t: "hostel students, one session each" }, { v: 3, t: "tasks, think-aloud" }, { v: T.rating, t: `price clarity target, ${T.ratingT}`, hi: true }]} />
          <div className="flex flex-wrap gap-2">{T.tasks.map((t, k) => <span key={t} className="rounded-full bg-card px-3 py-1.5 text-[13.5px]">Task {k + 1} · {t}</span>)}</div>
          <div className="rounded-2xl bg-card p-5">
            <Mono className="mb-2">UX audit, round 2 · what changed</Mono>
            {[["Removed", T.removed, "#B3261E"], ["Fixed", T.fixed, "#1B1A18"], ["Added", T.added, "#2E6B3F"]].map(([a, b, c]) => <div key={a} className="border-b border-line py-2.5 last:border-0"><div className="text-[14px] font-semibold" style={{ color: c }}>{a}</div><p className="text-[14px] leading-snug text-mute">{b}</p></div>)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 @6xl:grid-cols-4">
          {T.screens.map((x) => (
            <div key={x.k} className="flex flex-col items-center gap-2">
              <Phone k={x.k} h={300}>
                <motion.img src={D.M(`heat/${x.h}.png`)} alt="" className="pointer-events-none absolute inset-0 size-full object-cover" animate={{ opacity: heat ? 0.7 : 0 }} />
              </Phone>
              <div className="text-center text-[13.5px] font-medium">{x.t}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// ── Business plan ─────────────────────────────────────────────
function Business({ s }: { s: MS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s}>
      <div ref={ref} className="grid gap-5 @4xl:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-3">
          <p className="text-[16px] leading-relaxed text-mute">Written for the Design Management course: whether the app can stand as a business, with market, competitors, SWOT, the four Ps, operations, a five-year financial model, funding and risks.</p>
          <div className="grid grid-cols-2 gap-2">{D.business.map((b, k) => <motion.div key={b.t} initial={{ opacity: 0, y: 10 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: k * 0.07 }} className={`rounded-2xl p-4 ${k === 5 ? "bg-[#FAE01A] text-[#1B1A18]" : "bg-card"}`}><div className="text-[26px] font-semibold leading-none">{b.v}</div><div className="mt-1.5 text-[13px] leading-snug opacity-75">{b.t}</div></motion.div>)}</div>
        </div>
        <div className="relative h-[460px] overflow-hidden rounded-3xl bg-[#1B1A18]">
          {Array.from({ length: 10 }, (_, k) => (
            <motion.img key={k} src={D.M(`bp/${k + 1}.webp`)} alt="" className="absolute w-[30%] rounded-md shadow-[0_20px_40px_-15px_rgba(0,0,0,.8)]"
              style={{ left: `${(k % 5) * 18 + 3}%`, top: `${Math.floor(k / 5) * 46 + 4}%` }}
              initial={{ opacity: 0, y: 40, rotate: 0 }} animate={seen ? { opacity: 1, y: 0, rotate: (k % 3) - 1 } : {}} transition={{ delay: 0.1 + k * 0.08 }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

export { Search, X, Ruler, Truck };
