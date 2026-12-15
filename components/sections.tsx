"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  BookOpen, ListOrdered, ShieldCheck, Lock, Check, X, Play, Pause, GitBranch, MessageSquare, Newspaper,
  Eye, EyeOff, ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Zap, Link2, Droplet, ChevronRight, AlertCircle, Send, Target,
} from "lucide-react";
import type { Slide, Trace } from "@/content/coinup";
import { wallets, TRACE } from "@/content/coinup";
import { Frame, Chip, usePresent } from "./frame";

type Of<K extends Slide["kind"]> = Extract<Slide, { kind: K }>;

/** Replays an entrance each time the element scrolls into view. */
function useSeen<T extends Element>(amount = 0.4) {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { amount, once: true });
  return [ref, seen] as const;
}

// ── Brief ──────────────────────────────────────────────────
const GOAL_ICON = { book: BookOpen, steps: ListOrdered, shield: ShieldCheck, lock: Lock } as const;
export function Brief({ s }: { s: Of<"brief"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s}>
      <div ref={ref} className="grid h-full items-center gap-10 @4xl:grid-cols-[1.2fr_1fr]">
        <div className="relative">
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={seen ? { scale: 1, opacity: 1 } : {}} transition={{ type: "spring", stiffness: 120 }}
            className="mb-8 grid size-24 place-items-center rounded-3xl bg-amber text-black shadow-[0_0_80px_-10px_#f7a00b]">
            <Zap size={48} fill="black" />
          </motion.div>
          <p className="max-w-2xl text-[40px] font-medium leading-[1.12] tracking-tight">
            {s.challenge.split(" ").map((w, i) => (
              <motion.span key={i} className="inline-block pr-[0.25em]" initial={{ opacity: 0, y: 14 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 + i * 0.05 }}>
                {w}
              </motion.span>
            ))}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {s.goals.map((g, i) => {
            const Ic = GOAL_ICON[g.icon as keyof typeof GOAL_ICON] ?? Check;
            return (
              <motion.div key={g.t} initial={{ opacity: 0, y: 24 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9 + i * 0.12 }}
                whileHover={{ y: -6 }} className="flex aspect-[4/3] flex-col justify-between rounded-3xl bg-card p-6">
                <Ic size={34} className="text-amber" />
                <div className="text-[22px] font-semibold leading-tight">{g.t}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

// ── Process arc: 3 weeks on a double diamond ───────────────
export function Arc({ s }: { s: Of<"arc"> }) {
  const [i, setI] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const w = s.weeks[i];
  const total = w.methods.reduce((a, m) => a + (m.d ?? 1), 0);
  return (
    <Frame s={s}>
      <div ref={ref} className="flex h-full flex-col gap-6">
        <div className="relative">
          <svg viewBox="0 0 1200 220" className="w-full">
            {[["M20 110 L220 20 L420 110 L220 200 Z", 0], ["M420 110 L620 20 L820 110 L620 200 Z", 1], ["M820 110 L1000 20 L1180 110 L1000 200 Z", 2]].map(([d, k]) => (
              <motion.path key={k as number} d={d as string} fill={i === k ? "rgba(247,160,11,.14)" : "#ffffff"} stroke={i === k ? "#f7a00b" : "#d8d3c8"} strokeWidth={2.5}
                initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : {}} transition={{ duration: 1, delay: (k as number) * 0.35 }} />
            ))}
            {["Discover · diverge", "Define · converge", "Develop → Deliver"].map((t, k) => (
              <text key={t} x={220 + k * 400 - (k === 2 ? 20 : 0)} y={116} textAnchor="middle" fontSize={20} fill={i === k ? "#9a5400" : "#8f8b83"} fontWeight={600}>{t}</text>
            ))}
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {s.weeks.map((wk, k) => (
            <button key={wk.name} onClick={() => setI(k)} className={`rounded-2xl p-5 text-left transition ${k === i ? "bg-amber text-black" : "bg-card hover:bg-[#efebe3]"}`}>
              <div className={`font-mono text-[12px] ${k === i ? "text-black/60" : "text-dim"}`}>{wk.name} · {wk.phase}</div>
              <div className="mt-2 text-[28px] font-semibold">{wk.verb}</div>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className="flex flex-wrap gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {w.methods.map((m, k) => (
              <motion.div key={m.t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.08 }}
                style={{ flexGrow: m.d ?? 1 }} className="min-w-[150px] basis-0 rounded-2xl border border-line p-4">
                <div className="text-[17px] font-medium">{m.t}</div>
                {m.d && (
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-amber" initial={{ width: 0 }} animate={{ width: `${(m.d / total) * 100 * 2.5}%` }} transition={{ delay: 0.3 + k * 0.08 }} /></div>
                    <span className="font-mono text-[12px] text-dim">{m.d}d</span>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

// ── Score ring ─────────────────────────────────────────────
function Ring({ v, max = 5, color, size = 84, label }: { v: number; max?: number; color: string; size?: number; label: string }) {
  const [ref, seen] = useSeen<SVGSVGElement>();
  const r = size / 2 - 7, c = 2 * Math.PI * r;
  return (
    <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#ece8df" strokeWidth={7} />
      <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeDasharray={c}
        initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: seen ? c * (1 - v / max) : c }} transition={{ duration: 1.1, ease: "easeOut" }}
        transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="54%" textAnchor="middle" fontSize={size * 0.24} fontWeight={700} fill="#141414">{label}</text>
    </svg>
  );
}

// ── Wallets selected ───────────────────────────────────────
export function Wallets({ s }: { s: Of<"wallets"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  return (
    <Frame s={s}>
      <div ref={ref} className="grid h-full gap-5 @3xl:grid-cols-3">
        {wallets.map((w, i) => (
          <motion.div key={w.key} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onClick={() => setHover(hover === i ? null : i)}
            initial={{ opacity: 0, y: 40 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.15, type: "spring", stiffness: 90 }}
            className="relative flex min-h-[420px] cursor-pointer flex-col overflow-hidden rounded-3xl bg-card p-6">
            <div className="flex items-center gap-3">
              <img src={w.icon} alt="" className="size-12 rounded-xl object-cover" />
              <div>
                <div className="text-[22px] font-semibold leading-tight">{w.name}</div>
                <div className="text-[14px]" style={{ color: w.color }}>{w.category}</div>
              </div>
              <div className="ml-auto"><Ring v={parseFloat(w.overall)} color={w.color} size={70} label={w.overall.replace("/5", "")} /></div>
            </div>
            <div className="relative mt-5 min-h-0 flex-1">
              <motion.img src={w.hero} alt="" className="absolute left-1/2 top-0 h-full max-h-[460px] -translate-x-1/2 rounded-2xl object-contain shadow-2xl"
                animate={{ y: hover === i ? -8 : 0, scale: hover === i ? 1.03 : 1 }} />
            </div>
            <AnimatePresence>
              {hover === i && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
                  className="absolute inset-x-4 bottom-4 rounded-2xl bg-black/85 p-4 text-[15px] text-white backdrop-blur">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber">Why this one · </span>{w.why}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

// ── Teardown: cognitive walkthrough per wallet ─────────────
export function Teardown({ s }: { s: Of<"teardown"> }) {
  const [wi, setWi] = useState(0);
  const [si, setSi] = useState(0);
  const [auto, setAuto] = useState(false);
  const w = wallets[wi];
  const st = w.steps[si];
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setSi((x) => (x + 1) % w.steps.length), 2600);
    return () => clearInterval(t);
  }, [auto, w.steps.length]);
  const pickW = (k: number) => { setWi(k); setSi(0); };
  return (
    <Frame s={s} right={
      <div className="flex gap-2">
        {wallets.map((x, k) => (
          <button key={x.key} onClick={() => pickW(k)} className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-[15px] transition ${k === wi ? "bg-ink text-white" : "bg-card text-mute hover:text-ink"}`}>
            <img src={x.icon} alt="" className="size-7 rounded-full object-cover" />{x.name}
          </button>
        ))}
      </div>
    }>
      <div className="grid h-full gap-8 @4xl:grid-cols-[minmax(0,330px)_1fr]">
        <div className="relative mx-auto h-[560px] w-[270px] @4xl:h-full @4xl:w-full">
          <AnimatePresence mode="wait">
            <motion.img key={st.image} src={st.image} alt={st.name} initial={{ opacity: 0, x: 30, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -30, rotate: -2 }}
              transition={{ duration: 0.3 }} className="absolute inset-0 m-auto max-h-full rounded-[28px] object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10" />
          </AnimatePresence>
        </div>
        <div className="flex min-h-0 flex-col">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[14px] text-dim">Step {si + 1}/{w.steps.length}</span>
            <span className="text-[34px] font-semibold">{st.name}</span>
            <button onClick={() => setAuto((a) => !a)} className="ml-auto flex items-center gap-2 rounded-full bg-card px-4 py-2 text-[14px] text-mute hover:text-ink">
              {auto ? <Pause size={14} /> : <Play size={14} />}{auto ? "Pause" : "Auto-play"}
            </button>
          </div>
          <div className="mt-6 flex min-h-[150px] flex-col gap-3">
            <AnimatePresence mode="wait">
              <motion.div key={w.key + si} className="flex flex-col gap-3">
                {st.pins.map((p, k) => (
                  <motion.div key={p.t} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.15 + k * 0.15 }}
                    className={`flex w-fit items-center gap-3 rounded-2xl px-5 py-3.5 text-[21px] ${p.good ? "bg-good/12 text-[#127a44]" : "bg-bad/12 text-[#b8302a]"}`}>
                    <span className={`grid size-7 place-items-center rounded-full ${p.good ? "bg-good text-black" : "bg-bad text-black"}`}>{p.good ? <Check size={16} /> : <X size={16} />}</span>
                    {p.t}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="no-scrollbar mt-auto flex gap-3 overflow-x-auto pb-1 pt-6">
            {w.steps.map((x, k) => (
              <button key={x.name} onClick={() => { setSi(k); setAuto(false); }} className={`shrink-0 text-left transition ${k === si ? "" : "opacity-45 hover:opacity-80"}`}>
                <img src={x.image} alt="" className={`h-[150px] rounded-xl object-cover ${k === si ? "ring-2" : ""}`} style={{ ["--tw-ring-color" as string]: w.color }} />
                <div className="mt-1.5 text-[13px] text-mute">{k + 1}. {x.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── Scorecard ──────────────────────────────────────────────
export function Scores({ s }: { s: Of<"scores"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [focus, setFocus] = useState<number | null>(null);
  return (
    <Frame s={s} right={
      <div className="flex gap-2">
        {wallets.map((w, k) => (
          <button key={w.key} onMouseEnter={() => setFocus(k)} onMouseLeave={() => setFocus(null)} onClick={() => setFocus(focus === k ? null : k)}
            className="flex items-center gap-2 rounded-full bg-card py-1.5 pl-1.5 pr-4 text-[14px]">
            <img src={w.icon} alt="" className="size-6 rounded-full" /><span style={{ color: w.color }}>{w.overall}</span>
          </button>
        ))}
      </div>
    }>
      <div ref={ref} className="flex h-full flex-col justify-center gap-7">
        {s.criteria.map((c, ci) => (
          <div key={c} className="grid items-center gap-6 @3xl:grid-cols-[260px_1fr]">
            <div className="text-[24px] font-medium">{c}</div>
            <div className="flex flex-col gap-2">
              {wallets.map((w, k) => (
                <div key={w.key} className={`flex items-center gap-3 transition ${focus !== null && focus !== k ? "opacity-20" : ""}`}>
                  <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#ece8df]">
                    <motion.div className="h-full rounded-full" style={{ background: w.color }} initial={{ width: 0 }}
                      animate={{ width: seen ? `${(w.scores[ci] / 5) * 100}%` : 0 }} transition={{ duration: 0.9, delay: ci * 0.15 + k * 0.08 }} />
                  </div>
                  <span className="w-10 font-mono text-[15px] text-mute">{w.scores[ci]}/5</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ── Trade-off spectrum ─────────────────────────────────────
export function Tradeoff({ s }: { s: Of<"tradeoff"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [open, setOpen] = useState<number | null>(null);
  const pos = [0.12, 0.5, 0.88];
  return (
    <Frame s={s}>
      <div ref={ref} className="flex h-full flex-col gap-10">
        <div className="relative mt-24 px-10">
          <div className="h-3 rounded-full bg-gradient-to-r from-[#f5b400] via-[#00c2f3] to-[#ff5a1f] opacity-70" />
          <div className="mt-4 flex justify-between font-mono text-[14px] uppercase tracking-[0.16em] text-mute"><span>Usability</span><span>Security & control</span></div>
          {wallets.map((w, k) => (
            <motion.div key={w.key} className="absolute -top-14 flex -translate-x-1/2 flex-col items-center" style={{ left: `calc(2.5rem + (100% - 5rem) * ${pos[k]})` }}
              initial={{ y: -40, opacity: 0 }} animate={seen ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.3 + k * 0.25, type: "spring" }}>
              <img src={w.icon} alt={w.name} className="size-12 rounded-xl ring-2 ring-white" />
              <div className="h-4 w-0.5 bg-white/40" />
            </motion.div>
          ))}
          <motion.div className="absolute -bottom-16 flex -translate-x-1/2 flex-col items-center" style={{ left: "calc(2.5rem + (100% - 5rem) * 0.34)" }}
            initial={{ opacity: 0, scale: 0.5 }} animate={seen ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.4 }}>
            <motion.div animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 1.8 }} className="grid size-9 place-items-center rounded-full bg-amber text-black"><Target size={18} /></motion.div>
            <span className="mt-1 whitespace-nowrap text-[14px] font-semibold text-accent">Coin Up: usable + transparent</span>
          </motion.div>
        </div>
        <div className="mt-auto grid gap-3 @3xl:grid-cols-3">
          {s.takeaways.map((t, k) => (
            <motion.button key={t.t} onClick={() => setOpen(open === k ? null : k)} initial={{ opacity: 0, y: 20 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.6 + k * 0.12 }}
              className={`min-h-[150px] rounded-2xl p-6 text-left transition ${open === k ? "bg-amber text-black" : "bg-card hover:bg-[#efebe3]"}`}>
              <div className={`font-mono text-[12px] ${open === k ? "text-black/60" : "text-dim"}`}>T{k + 1} · {open === k ? "Recommendation" : "Finding"}</div>
              <div className="mt-3 text-[23px] font-semibold leading-tight">{open === k ? t.rec : t.t}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// ── Community research ─────────────────────────────────────
function Count({ to, run, suffix = "" }: { to: number; run: boolean; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let f = 0; const t0 = performance.now();
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 1000); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) f = requestAnimationFrame(step); };
    f = requestAnimationFrame(step);
    return () => cancelAnimationFrame(f);
  }, [run, to]);
  return <>{n}{suffix}</>;
}
const SRC_ICON = [GitBranch, MessageSquare, Newspaper];
export function Community({ s }: { s: Of<"community"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s}>
      <div ref={ref} className="grid h-full items-center gap-10 @4xl:grid-cols-[1fr_auto_1.1fr]">
        <div className="relative h-[380px]">
          {s.sources.map((src, k) => {
            const Ic = SRC_ICON[k];
            return (
              <motion.div key={src.name} className="absolute w-[78%] overflow-hidden rounded-2xl bg-[#111] shadow-2xl ring-1 ring-white/10"
                style={{ top: k * 105, left: `${k * 10}%`, zIndex: k }}
                initial={{ opacity: 0, x: -60, rotate: -6 }} animate={seen ? { opacity: 1, x: 0, rotate: k % 2 ? 2 : -2 } : {}} transition={{ delay: k * 0.2, type: "spring", stiffness: 80 }}
                whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}>
                <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2 text-[13px] text-white/70"><Ic size={14} />{src.name}</div>
                <img src={src.image} alt="" className="h-[150px] w-full object-cover object-top" />
              </motion.div>
            );
          })}
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={seen ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.7 }} className="text-center">
          <div className="text-[120px] font-semibold leading-none tracking-tight text-amber"><Count to={30} run={seen} suffix="+" /></div>
          <div className="mt-2 text-[18px] text-mute">public discussions<br />affinity-mapped</div>
        </motion.div>
        <div className="flex flex-col gap-5">
          {s.stats.map((st, k) => (
            <motion.div key={st.t} className="flex items-center gap-5" initial={{ opacity: 0, x: 30 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1 + k * 0.2 }}>
              <Ring v={st.v} max={100} color={["#f7a00b", "#ff5a4e", "#00c2f3"][k]} size={96} label={`${st.v}%`} />
              <div className="text-[20px] leading-snug">{st.t}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// ── Personas ───────────────────────────────────────────────
export function Personas({ s }: { s: Of<"personas"> }) {
  const [target, setTarget] = useState(s.people.findIndex((p) => p.target));
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s} right={
      <div className="flex items-center gap-2 rounded-full bg-card p-1 text-[14px]">
        <span className="pl-3 text-dim">Design for</span>
        {s.people.map((p, k) => (
          <button key={p.name} onClick={() => setTarget(k)} className={`rounded-full px-4 py-1.5 transition ${target === k ? "bg-amber text-black" : "text-mute"}`}>{p.name}</button>
        ))}
      </div>
    }>
      <div ref={ref} className="grid h-full gap-6 @3xl:grid-cols-2">
        {s.people.map((p, k) => {
          const on = target === k;
          return (
            <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} animate={seen ? { opacity: on ? 1 : 0.4, y: 0, scale: on ? 1 : 0.97 } : {}} transition={{ delay: k * 0.15 }}
              className={`relative flex gap-6 rounded-3xl p-6 ${on ? "bg-card ring-2 ring-amber" : "bg-card/70"}`}>
              <img src={p.image} alt="" className="h-full max-h-[440px] w-[44%] rounded-2xl object-cover" />
              <div className="flex min-w-0 flex-1 flex-col">
                <AnimatePresence>{on && <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="mb-3 w-fit rounded-full bg-amber px-3 py-1 text-[12px] font-semibold text-black">Coin Up target user</motion.div>}</AnimatePresence>
                <div className="text-[36px] font-semibold leading-none">{p.name}</div>
                <div className="mt-1 text-[17px] text-accent">{p.role}</div>
                <div className="mt-4 flex flex-wrap gap-1.5">{p.facts.map((f) => <Chip key={f}>{f}</Chip>)}</div>
                <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">Bitcoin expertise</div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-amber" initial={{ width: 0 }} animate={{ width: seen ? `${p.level * 100}%` : 0 }} transition={{ delay: 0.5, duration: 1 }} /></div>
                <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">Needs</div>
                <ul className="mt-2 space-y-1.5">{p.needs.map((n) => <li key={n} className="flex gap-2 text-[16px] leading-snug"><ChevronRight size={16} className="mt-0.5 shrink-0 text-amber" />{n}</li>)}</ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Frame>
  );
}

// ── Hypotheses: flip cards ─────────────────────────────────
export function Hypotheses({ s }: { s: Of<"hypotheses"> }) {
  const [flip, setFlip] = useState<Set<number>>(new Set());
  const toggle = (k: number) => setFlip((f) => { const n = new Set(f); n.has(k) ? n.delete(k) : n.add(k); return n; });
  return (
    <Frame s={s} right={<button onClick={() => setFlip(flip.size ? new Set() : new Set(s.items.map((_, k) => k)))} className="rounded-full bg-card px-4 py-2 text-[14px] text-mute hover:text-ink">{flip.size ? "Reset" : "Flip all"}</button>}>
      <div className="grid h-full grid-cols-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3" style={{ perspective: 1400 }}>
        {s.items.map((h, k) => {
          const on = flip.has(k);
          const out = h.id === "H3";
          return (
            <button key={h.id} onClick={() => toggle(k)} className="relative min-h-[170px]" style={{ transformStyle: "preserve-3d" }}>
              <motion.div className="absolute inset-0" animate={{ rotateY: on ? 180 : 0 }} transition={{ duration: 0.55 }} style={{ transformStyle: "preserve-3d" }}>
                <div className="absolute inset-0 flex flex-col rounded-2xl bg-card p-6 text-left" style={{ backfaceVisibility: "hidden" }}>
                  <span className="font-mono text-[13px] text-bad">{h.id} · problem</span>
                  <span className="mt-auto text-[26px] font-semibold leading-tight">{h.problem}</span>
                </div>
                <div className={`absolute inset-0 flex flex-col rounded-2xl p-6 text-left ${out ? "bg-line" : "bg-amber text-black"}`} style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <span className={`font-mono text-[13px] ${out ? "text-mute" : "text-black/60"}`}>{h.id} · if we…</span>
                  <span className="mt-2 text-[22px] font-semibold leading-tight">{h.hmw}</span>
                  <span className={`mt-auto flex items-center gap-2 text-[15px] ${out ? "text-mute" : "text-black/75"}`}><ChevronRight size={15} />{h.in}</span>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </Frame>
  );
}

// ── Task flow diagram ──────────────────────────────────────
const NODES = [
  { k: "home", t: "Home", x: 80 }, { k: "net", t: "Network", x: 290 }, { k: "rec", t: "Recipient", x: 500 }, { k: "amt", t: "Amount", x: 710 },
  { k: "rev", t: "Review", x: 920 }, { k: "sta", t: "Status", x: 1130 }, { k: "ok", t: "Success", x: 1330 },
];
const OPTS: Record<string, string[]> = { net: ["Lightning", "On-chain", "Liquid"], rec: ["Scan QR", "Saved", "Paste"], amt: ["USD", "sats", "Max"], rev: ["Note", "Swipe"] };
const FAILS = [
  { t: "Invalid QR", from: 500, to: 500, x: 500 },
  { t: "Amount > balance", from: 710, to: 710, x: 710 },
  { t: "User cancels", from: 920, to: 80, x: 860 },
  { t: "No route", from: 1130, to: 290, x: 1060 },
  { t: "Node offline", from: 1130, to: 80, x: 1230 },
];
export function Flow({ s }: { s: Of<"flow"> }) {
  const [step, setStep] = useState(-1);
  const [fails, setFails] = useState(false);
  const [play, setPlay] = useState(false);
  const [vref, vseen] = useSeen<HTMLDivElement>(0.5);
  useEffect(() => { if (vseen && step < 0) setPlay(true); }, [vseen]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!play) return;
    if (step >= NODES.length - 1) { setPlay(false); return; }
    const t = setTimeout(() => setStep((x) => x + 1), 550);
    return () => clearTimeout(t);
  }, [play, step]);
  const Y = 300;
  return (
    <Frame s={s} right={
      <div className="flex gap-2">
        <button onClick={() => { setStep(-1); setTimeout(() => setPlay(true), 50); }} className="flex items-center gap-2 rounded-full bg-amber px-4 py-2 text-[14px] font-semibold text-black"><Play size={14} />Play happy path</button>
        <button onClick={() => setFails((f) => !f)} className={`rounded-full px-4 py-2 text-[14px] ${fails ? "bg-bad text-black" : "bg-card text-mute hover:text-ink"}`}>Failure paths</button>
      </div>
    }>
      <div ref={vref} className="h-full w-full">
        <svg viewBox="0 0 1410 520" className="h-full w-full">
          <line x1={80} y1={Y} x2={1330} y2={Y} stroke="#e2ddd2" strokeWidth={4} />
          <motion.line x1={80} y1={Y} y2={Y} stroke="#f7a00b" strokeWidth={4} animate={{ x2: step < 0 ? 80 : NODES[step].x }} transition={{ duration: 0.45 }} />
          {fails && FAILS.map((f, i) => {
            const loop = f.from === f.to;
            const d = loop ? `M${f.from - 25} ${Y - 36} C ${f.from - 60} ${Y - 190}, ${f.from + 60} ${Y - 190}, ${f.from + 25} ${Y - 36}`
              : `M${f.from} ${Y - 36} C ${f.from} ${Y - 200}, ${f.to} ${Y - 200}, ${f.to} ${Y - 36}`;
            return (
              <g key={f.t}>
                <motion.path d={d} fill="none" stroke="#ff5a4e" strokeWidth={2.5} strokeDasharray="7 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, delay: i * 0.15 }} markerEnd="url(#arr)" />
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.15 }}>
                  <rect x={f.x - 78} y={loop ? Y - 200 : Y - 182 - (i % 2) * 34} width={156} height={30} rx={15} fill="#fff1ef" stroke="#ff5a4e" />
                  <text x={f.x} y={(loop ? Y - 200 : Y - 182 - (i % 2) * 34) + 20} textAnchor="middle" fontSize={14} fill="#b8302a">{f.t}</text>
                </motion.g>
              </g>
            );
          })}
          <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#ff5a4e" /></marker></defs>
          {NODES.map((n, i) => {
            const on = i <= step;
            return (
              <g key={n.k} onClick={() => setStep(i)} className="cursor-pointer">
                <motion.circle cx={n.x} cy={Y} r={34} animate={{ fill: on ? "#f7a00b" : "#ffffff", scale: i === step ? 1.15 : 1 }} stroke={on ? "#c06a00" : "#cfc9bd"} strokeWidth={2} style={{ transformOrigin: `${n.x}px ${Y}px` }} />
                <text x={n.x} y={Y + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={on ? "#000" : "#8f8b83"}>{i + 1}</text>
                <text x={n.x} y={Y + 64} textAnchor="middle" fontSize={19} fontWeight={600} fill={on ? "#141414" : "#8f8b83"}>{n.t}</text>
                {(OPTS[n.k] ?? []).map((o, j) => (
                  <motion.g key={o} animate={{ opacity: i === step || (step >= 0 && i < step) ? 1 : 0.25 }}>
                    <rect x={n.x - 52} y={Y + 84 + j * 34} width={104} height={26} rx={13} fill="#ffffff" stroke="#e2ddd2" />
                    <text x={n.x} y={Y + 102 + j * 34} textAnchor="middle" fontSize={13} fill="#57544e">{o}</text>
                  </motion.g>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </Frame>
  );
}

// ── Screen-by-screen UI decisions ──────────────────────────
function TraceChip({ t }: { t: Trace }) {
  const x = TRACE[t];
  return (
    <span title={x.long} className="group relative inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[14px]">
      <span className="font-mono text-[11px] text-amber">{t}</span>{x.short}
      <span className="text-[11px] text-dim">· {x.week}</span>
    </span>
  );
}
export function Screens({ s }: { s: Of<"screens"> }) {
  const [i, setI] = useState(0);
  const it = s.items[i];
  return (
    <Frame s={s}>
      <div className="grid h-full gap-10 @4xl:grid-cols-[minmax(0,340px)_1fr]">
        <div className="relative mx-auto h-[600px] w-[280px] @4xl:h-full @4xl:w-full">
          <AnimatePresence mode="wait">
            <motion.img key={it.image} src={it.image} alt={it.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }}
              className="absolute inset-0 m-auto max-h-full rounded-[30px] object-contain shadow-[0_30px_80px_-20px_rgba(247,160,11,.35)] ring-1 ring-white/10" />
          </AnimatePresence>
        </div>
        <div className="flex min-h-0 flex-col">
          <AnimatePresence mode="wait">
            <motion.div key={i} className="flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="font-mono text-[14px] uppercase tracking-[0.18em] text-amber">{String(i + 1).padStart(2, "0")} · {it.principle}</div>
              <div className="mt-2 text-[44px] font-semibold leading-none">{it.name}</div>
              <div className="mt-8 flex flex-col gap-3">
                <div className="flex items-center gap-4">
                  <span className="w-28 shrink-0 font-mono text-[12px] uppercase tracking-[0.16em] text-dim">Rejected</span>
                  <span className="relative text-[24px] text-mute">
                    {it.instead}
                    <motion.span className="absolute left-0 top-1/2 h-[2px] bg-bad" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ delay: 0.35, duration: 0.4 }} />
                  </span>
                </div>
                <motion.div className="flex items-center gap-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75 }}>
                  <span className="w-28 shrink-0 font-mono text-[12px] uppercase tracking-[0.16em] text-dim">Chose</span>
                  <span className="rounded-2xl bg-amber px-5 py-2.5 text-[26px] font-semibold text-black">{it.chose}</span>
                </motion.div>
              </div>
              <motion.div className="mt-8 flex flex-wrap items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                <span className="w-28 shrink-0 font-mono text-[12px] uppercase tracking-[0.16em] text-dim">Evidence</span>
                {it.trace.map((t) => <TraceChip key={t} t={t} />)}
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="no-scrollbar mt-auto flex gap-2.5 overflow-x-auto pt-6">
            {s.items.map((x, k) => (
              <button key={x.name} onClick={() => setI(k)} className={`shrink-0 transition ${k === i ? "" : "opacity-40 hover:opacity-80"}`}>
                <img src={x.image} alt="" className={`h-[120px] rounded-lg ${k === i ? "ring-2 ring-amber" : ""}`} />
                <div className="mt-1 text-center text-[12px] text-mute">{x.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── Component sheet (live atoms → organisms) ───────────────
export function Components({ s }: { s: Of<"components"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [hidden, setHidden] = useState(false);
  const [used, setUsed] = useState<string>("");
  const box = (name: string, uses: string, d: number, children: React.ReactNode, cls = "") => (
    <motion.div onMouseEnter={() => setUsed(`${name} → ${uses}`)} onMouseLeave={() => setUsed("")}
      initial={{ opacity: 0, scale: 0.9 }} animate={seen ? { opacity: 1, scale: 1 } : {}} transition={{ delay: d }}
      className={`group relative flex items-center justify-center rounded-2xl border border-line bg-[#141414] p-4 text-white transition hover:border-amber/60 ${cls}`}>
      {children}
      <span className="absolute left-3 top-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 group-hover:text-amber">{name}</span>
    </motion.div>
  );
  return (
    <Frame s={s} right={<div className="h-8 min-w-[280px] text-right text-[15px] text-accent">{used}</div>}>
      <div ref={ref} className="grid h-full gap-4 @4xl:grid-cols-[1fr_1.2fr_1.3fr]">
        <div className="flex flex-col gap-3">
          <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-mute">Atoms</div>
          {box("Primary button", "Amount, Success", 0.1, <span className="rounded-full bg-amber px-6 py-2.5 text-[15px] font-semibold text-black">Continue</span>, "h-24")}
          {box("Action chip", "Home", 0.18, <div className="flex gap-2">{[ArrowDownLeft, ArrowUpRight, ArrowLeftRight].map((I, k) => <span key={k} className="grid size-11 place-items-center rounded-xl bg-[#1d1d1d]"><I size={17} /></span>)}</div>, "h-24")}
          {box("Network icon", "Home, Network", 0.26, <div className="flex gap-2">{[Zap, Link2, Droplet].map((I, k) => <span key={k} className="grid size-11 place-items-center rounded-full bg-amber text-black"><I size={17} /></span>)}</div>, "h-24")}
          {box("Key", "Amount", 0.34, <div className="grid grid-cols-3 gap-1 text-[18px]">{["1", "2", "3", "4", "5", "6"].map((k) => <span key={k} className="grid size-9 place-items-center rounded-lg bg-[#ece8df]">{k}</span>)}</div>, "flex-1")}
        </div>
        <div className="flex flex-col gap-3">
          <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-mute">Molecules</div>
          {box("Balance card", "Home", 0.45,
            <div className="w-full rounded-2xl bg-gradient-to-br from-sun to-amber p-4 text-black">
              <div className="flex items-center justify-between text-[13px] font-semibold">Heramb Wallet 1
                <button onClick={() => setHidden((h) => !h)} aria-label="Toggle balance">{hidden ? <EyeOff size={16} /> : <Eye size={16} />}</button>
              </div>
              <div className="mt-3 text-[30px] font-bold">{hidden ? "$•••.••" : "$500.00"}</div>
            </div>, "h-40")}
          {box("Guidance card", "Home, Network", 0.53,
            <div className="flex w-full items-center justify-between rounded-2xl bg-black px-4 py-3 ring-1 ring-white/10"><div><div className="text-[14px]">What should I pick?</div><div className="text-[12px] text-amber">Lightning for everyday payments</div></div><BookOpen size={24} /></div>, "h-28")}
          {box("List row", "Network, Recipient", 0.61,
            <div className="w-full">{["Lightning", "Harsh wallet 1"].map((t, k) => <div key={t} className="flex items-center gap-3 border-b border-white/10 py-2.5 text-[14px]"><span className="grid size-8 place-items-center rounded-full bg-white/10">{k ? "HW" : <Zap size={14} />}</span>{t}<ChevronRight size={14} className="ml-auto text-white/40" /></div>)}</div>, "flex-1")}
        </div>
        <div className="flex flex-col gap-3">
          <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-mute">Organisms</div>
          {box("Swipe to approve", "Review", 0.72, <SwipeDemo />, "h-28")}
          {box("Status", "Sending", 0.8,
            <div className="flex items-center gap-4"><motion.div animate={{ x: [0, 6, 0], y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}><Send size={34} className="text-amber" /></motion.div><div><div className="text-[16px]">Finding route</div><div className="text-[12px] text-mute">You can safely close this screen</div></div></div>, "h-28")}
          {box("Error sheet", "All failures", 0.88,
            <div className="w-full rounded-2xl bg-[#1b1b1b] p-4"><div className="flex items-center gap-2 text-[15px] font-semibold"><AlertCircle size={18} className="text-bad" />No route found</div><div className="mt-1 text-[12px] text-white/60">Your money hasn’t left your wallet.</div><div className="mt-3 rounded-lg bg-amber py-2 text-center text-[13px] font-semibold text-black">Try again</div></div>, "flex-1")}
        </div>
      </div>
    </Frame>
  );
}
function SwipeDemo() {
  const [done, setDone] = useState(false);
  return (
    <div className="relative h-12 w-full overflow-hidden rounded-full bg-[#262626]">
      <motion.div className="absolute inset-y-0 left-0 rounded-full bg-amber/90" animate={{ width: done ? "100%" : 48 }} transition={{ duration: 0.5 }} />
      <span className="absolute inset-0 grid place-items-center text-[13px] text-white/50">{done ? "" : "Swipe to approve"}</span>
      <motion.button drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.9} onDragEnd={(_, i) => { if (i.offset.x > 80) setDone(true); }} onClick={() => setDone((d) => !d)}
        aria-label="Swipe demo" className="absolute left-0 top-0 grid size-12 place-items-center rounded-full bg-amber text-black" animate={{ opacity: done ? 0 : 1 }}>
        {done ? <Check size={18} /> : <ChevronRight size={20} />}
      </motion.button>
      {done && <button onClick={() => setDone(false)} className="absolute inset-0 grid place-items-center text-[13px] font-semibold text-black"><span className="flex items-center gap-1"><Check size={14} />Approved · tap to reset</span></button>}
    </div>
  );
}

