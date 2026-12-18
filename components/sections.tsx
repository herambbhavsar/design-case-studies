"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  BookOpen, ListOrdered, ShieldCheck, Lock, Check, X, Play, Pause, GitBranch, MessageSquare, Newspaper,
  Mic, Globe, Eye, EyeOff, ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Zap, Link2, Droplet, ChevronRight, AlertCircle, Send, Target,
} from "lucide-react";
import type { Slide, Trace } from "@/content/coinup";
import { wallets, TRACE, img } from "@/content/coinup";
import { Frame, Chip, usePresent } from "./frame";
import { StickyNotes } from "./Sticky";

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
  const [pick, setPick] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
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
        {/* Four goals on a cross: two lines split the space, each quadrant opens on hover or tap */}
        <div className="relative grid auto-rows-fr grid-cols-2" onMouseLeave={() => setHover(null)}>
          <motion.span className="pointer-events-none absolute left-1/2 top-0 z-10 h-full w-px origin-top bg-ink/25" initial={{ scaleY: 0 }} animate={seen ? { scaleY: 1 } : {}} transition={{ delay: 0.7, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }} />
          <motion.span className="pointer-events-none absolute left-0 top-1/2 z-10 h-px w-full origin-left bg-ink/25" initial={{ scaleX: 0 }} animate={seen ? { scaleX: 1 } : {}} transition={{ delay: 0.85, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }} />
          <motion.span className="pointer-events-none absolute left-1/2 top-1/2 z-10 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber" initial={{ scale: 0 }} animate={seen ? { scale: 1 } : {}} transition={{ delay: 1.4, type: "spring" }} />
          {s.goals.map((g, i) => {
            const Ic = GOAL_ICON[g.icon as keyof typeof GOAL_ICON] ?? Check;
            const on = (hover ?? pick) === i;
            return (
              <motion.button key={g.t} type="button" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setPick(i)}
                initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ delay: 1 + i * 0.12 }}
                className={`group relative flex flex-col gap-6 p-6 text-left @5xl:p-8 ${i % 2 ? "items-end text-right" : ""}`}>
                <motion.span className="absolute inset-4 rounded-2xl bg-amber/10" initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.92 }} transition={{ duration: 0.3 }} />
                <motion.span className="relative" animate={{ scale: on ? 1.15 : 1, rotate: on ? -6 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
                  <Ic size={32} className={on ? "text-amber" : "text-dim"} />
                </motion.span>
                <div className="relative mt-auto">
                <div className={`text-[22px] font-semibold leading-tight transition-colors ${on ? "text-ink" : "text-mute"}`}>{g.t}</div>
                {/* Text always takes its space, so the grid never jumps; it only fades in */}
                {g.d && (
                  <motion.div initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 6 }} transition={{ duration: 0.25 }} aria-hidden={!on}>
                    <p className="pt-2 text-[14.5px] leading-snug text-mute">{g.d}</p>
                  </motion.div>
                )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

// ── Process arc: 3 weeks on the two diamonds ───────────────
export function Arc({ s }: { s: Of<"arc"> }) {
  const [i, setI] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const w = s.weeks[i];
  return (
    <Frame s={s}>
      <div ref={ref} className="flex h-full flex-col gap-6">
        <div className="relative">
          <svg viewBox="0 0 1200 220" className="w-full">
            {/* fill for the part of the process the selected week covers */}
            {[
              { d: "M20 110 L310 20 L310 200 Z", on: [0] },
              { d: "M310 20 L600 110 L310 200 Z", on: [1] },
              { d: "M600 110 L890 20 L890 200 Z", on: [2] },
              { d: "M890 20 L1180 110 L890 200 Z", on: [2] },
            ].map((h, k) => (
              <motion.path key={k} d={h.d} animate={{ fill: h.on.includes(i) ? "rgba(247,160,11,.16)" : "rgba(255,255,255,1)" }} transition={{ duration: 0.35 }} />
            ))}
            {/* the two diamonds */}
            {["M20 110 L310 20 L600 110 L310 200 Z", "M600 110 L890 20 L1180 110 L890 200 Z"].map((d, k) => (
              <motion.path key={d} d={d} fill="none" stroke={(k === 0 ? i < 2 : i === 2) ? "#f7a00b" : "#d8d3c8"} strokeWidth={2.5} strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : {}} transition={{ duration: 1.1, delay: k * 0.4 }} />
            ))}
            {[310, 890].map((x) => <line key={x} x1={x} y1={24} x2={x} y2={196} stroke="#d8d3c8" strokeWidth={1.5} strokeDasharray="4 6" />)}
            {[
              { t: "Discover", v: "diverge", x: 205, on: i === 0 },
              { t: "Define", v: "converge", x: 415, on: i === 1 },
              { t: "Develop", v: "diverge", x: 785, on: i === 2 },
              { t: "Deliver", v: "converge", x: 995, on: i === 2 },
            ].map((l) => (
              <g key={l.t}>
                <text x={l.x} y={108} textAnchor="middle" fontSize={21} fontWeight={600} fill={l.on ? "#9a5400" : "#8f8b83"}>{l.t}</text>
                <text x={l.x} y={134} textAnchor="middle" fontSize={14} fill={l.on ? "#b0670a" : "#aaa69d"}>{l.v}</text>
              </g>
            ))}
            {[["Problem space", 310], ["Solution space", 890]].map(([t, x]) => (
              <text key={t as string} x={x as number} y={216} textAnchor="middle" fontSize={12.5} letterSpacing={2} fill="#aaa69d">{(t as string).toUpperCase()}</text>
            ))}
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {s.weeks.map((wk, k) => (
            <button key={wk.name} onClick={() => setI(k)} className={`rounded-2xl bg-gradient-to-br p-5 text-left shadow-[0_1px_0_rgba(255,255,255,.6)_inset] transition ${k === i ? "from-[#ffbb3d] via-amber to-[#e08a00] text-black" : "from-white to-[#efebe3] hover:to-[#e6e1d6]"}`}>
              <div className={`font-mono text-[12px] ${k === i ? "text-black/60" : "text-dim"}`}>{wk.name} · {wk.phase}</div>
              <div className="mt-2 text-[28px] font-semibold">{wk.verb}</div>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className="flex flex-wrap gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {w.methods.map((m, k) => (
              <motion.div key={m.t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.08 }}
                className="min-w-[150px] flex-1 basis-0 rounded-2xl border border-line p-4">
                <div className="text-[17px] font-medium">{m.t}</div>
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
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[62%] flex-col justify-end rounded-b-3xl bg-gradient-to-t from-card from-45% via-card/90 to-transparent px-7 pb-7 text-[17px] leading-snug text-ink">
                  <span className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Why this one</span>{w.why}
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
          {/* Phone frame: black bezel, the screenshot changes inside it */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-full max-h-[700px] rounded-[30px] bg-black p-[11px] shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/20" style={{ aspectRatio: "346 / 746" }}>
              <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-black">
                <AnimatePresence initial={false}>
                  <motion.img key={st.image} src={st.image} alt={st.name} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.3 }} className="absolute inset-0 h-full w-full object-contain" />
                </AnimatePresence>
              </div>
            </div>
          </div>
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
          <div className="no-scrollbar -mx-1.5 mt-auto flex gap-3 overflow-x-auto px-1.5 pb-1.5 pt-6">
            {w.steps.map((x, k) => (
              <button key={x.name} onClick={() => { setSi(k); setAuto(false); }} className={`shrink-0 text-left transition ${k === si ? "" : "opacity-45 hover:opacity-80"}`}>
                <img src={x.image} alt="" className={`h-[150px] rounded-md object-cover ${k === si ? "ring-2 ring-offset-[3px] ring-offset-bg" : ""}`} style={{ ["--tw-ring-color" as string]: w.color }} />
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
  const [tip, setTip] = useState<string | null>(null); // "criterion-wallet" whose basis card is open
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
      <div ref={ref} className="flex h-full flex-col justify-center gap-12">
        {s.criteria.map((c, ci) => (
          <div key={c} className="grid items-center gap-6 @3xl:grid-cols-[260px_1fr]">
            <div className="text-[24px] font-medium">{c}</div>
            <div className="flex flex-col">
              {wallets.map((w, k) => (
                <div key={w.key} onMouseEnter={() => setTip(`${ci}-${k}`)} onMouseLeave={() => setTip(null)} onClick={() => setTip(tip === `${ci}-${k}` ? null : `${ci}-${k}`)}
                  className={`relative flex cursor-help items-center gap-3 py-[3px] transition ${focus !== null && focus !== k ? "opacity-20" : ""}`}>
                  <AnimatePresence>
                    {tip === `${ci}-${k}` && w.rationale?.[ci] && (
                      <motion.div key="tip" initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.18 }}
                        className={`pointer-events-none absolute right-12 z-30 w-[360px] rounded-2xl ${ci >= 2 ? "bottom-full mb-2" : "top-full mt-2"}`} style={{ background: "#1d1d1f", boxShadow: "0 24px 60px -12px rgba(0,0,0,0.8)" }}><div className="rounded-2xl p-5 text-left ring-1 ring-white/10">
                        <div className="flex items-center gap-3">
                          <img src={w.icon} alt="" className="size-7 rounded-full" />
                          <div className="min-w-0 flex-1"><div className="text-[14px] font-semibold text-ink">{w.name}</div><div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">{c}</div></div>
                          <div className="font-mono text-[20px] text-ink">{w.scores[ci]}<span className="text-dim">/5</span></div>
                        </div>
                        {/* Five points: one per score point. Green = earned, red = lost. */}
                        <ul className="mt-4 space-y-2">
                          {[...w.rationale[ci].good.map((t) => ({ t, ok: true })), ...w.rationale[ci].bad.map((t) => ({ t, ok: false }))].map((pt, n) => (
                            <li key={pt.t} className={`flex gap-2.5 text-[13.5px] leading-snug ${pt.ok ? "text-ink" : "text-mute"}`}>
                              <span className="w-3 shrink-0 pt-px font-mono text-[11px] text-dim">{n + 1}</span>
                              <span className={`mt-[2px] grid size-4 shrink-0 place-items-center rounded-full text-black ${pt.ok ? "bg-good" : "bg-bad"}`}>{pt.ok ? <Check size={11} strokeWidth={3} /> : <X size={11} strokeWidth={3} />}</span>
                              {pt.t}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 border-t border-white/10 pt-2.5 text-[11.5px] text-dim">{w.rationale[ci].good.length} earned · {w.rationale[ci].bad.length} lost · from my Week 1 UX evaluation</div>
                      </div></motion.div>
                    )}
                  </AnimatePresence>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-paper">
                    <motion.div className="h-full rounded-full" style={{ background: w.color }} initial={{ width: 0 }}
                      animate={{ width: seen ? `${(w.scores[ci] / 5) * 100}%` : 0 }} transition={{ duration: 0.9, delay: ci * 0.15 + k * 0.08 }} />
                  </div>
                  <span className="w-10 font-mono text-[12px] leading-none text-mute">{w.scores[ci]}/5</span>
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
          {/* Coin Up sits ON the spectrum: centred on the line, label in the scale row below */}
          <motion.div className="absolute top-[-12px] flex -translate-x-1/2 flex-col items-center" style={{ left: "calc(2.5rem + (100% - 5rem) * 0.34)" }}
            initial={{ opacity: 0, scale: 0.5 }} animate={seen ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.4 }}>
            <motion.div animate={{ scale: [1, 1.18, 1] }} transition={{ repeat: Infinity, duration: 1.8 }} className="grid size-9 place-items-center rounded-full bg-amber text-black ring-4 ring-bg"><Target size={18} /></motion.div>
            <span className="mt-2 whitespace-nowrap text-[14px] font-semibold text-accent">Coin Up: usable + transparent</span>
          </motion.div>
        </div>
        <div className="mt-6">
          <StickyNotes hint="Click a finding for the recommendation" items={s.takeaways.map((t, k) => ({ tag: `T${k + 1} · Finding`, title: t.t, answerTag: `T${k + 1} · Recommendation`, answer: t.rec }))} />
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
const ICONS: Record<string, typeof GitBranch> = { git: GitBranch, chat: MessageSquare, news: Newspaper, mic: Mic, globe: Globe };
export function Community({ s }: { s: Of<"community"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s}>
      <div ref={ref} className="flex flex-col gap-12">
        {/* Where I listened: the three sources, large enough to read */}
        <div className={`grid gap-5 ${s.sources.length > 3 ? "@3xl:grid-cols-2 @5xl:grid-cols-4" : "@3xl:grid-cols-3"}`}>
          {s.sources.map((src, k) => {
            const Ic = (src.icon && ICONS[src.icon]) || SRC_ICON[k % 3];
            return (
              <motion.div key={src.name} className="overflow-hidden rounded-2xl bg-[#111] shadow-[0_24px_50px_-24px_rgba(0,0,0,.6)] ring-1 ring-white/10"
                initial={{ opacity: 0, y: 40, rotate: 0 }} animate={seen ? { opacity: 1, y: 0, rotate: [-1.2, 0.8, -0.6][k] } : {}} transition={{ delay: k * 0.15, type: "spring", stiffness: 80 }}
                whileHover={{ rotate: 0, y: -6 }}>
                <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5 text-[14px] text-white/80"><Ic size={15} />{src.name}</div>
                <img src={src.image} alt={src.name} className={`aspect-[16/10] w-full ${src.bg ? "object-contain" : "object-cover object-top"}`} style={src.bg ? { background: src.bg } : undefined} />
                {src.caption && <p className="border-t border-white/5 px-4 py-3 text-[13.5px] leading-snug text-white/70">{src.caption}</p>}
              </motion.div>
            );
          })}
        </div>
        {/* What it added up to */}
        {s.found && (
          <div className="grid gap-4 @3xl:grid-cols-3">
            {s.found.map((f, k) => (
              <motion.div key={f.t} initial={{ opacity: 0, y: 20 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 + k * 0.12 }} className="rounded-2xl border-l-4 border-amber bg-card p-5">
                <div className="text-[18px] font-semibold">{f.t}</div><p className="mt-1.5 text-[15px] leading-relaxed text-mute">{f.d}</p>
              </motion.div>
            ))}
          </div>
        )}
        {s.stats && <div className="grid items-center gap-8 @3xl:grid-cols-[auto_1fr]">
          <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={seen ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.5 }} className="@3xl:pr-6">
            <div className="text-[96px] font-semibold leading-none tracking-tight text-amber"><Count to={s.count ?? 30} run={seen} suffix="+" /></div>
            <div className="mt-2 text-[17px] text-mute">{s.countLabel ?? <>public discussions<br />affinity-mapped</>}</div>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-3">
            {s.stats!.map((st, k) => (
              <motion.div key={st.t} className="flex items-center gap-4" initial={{ opacity: 0, x: 30 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.8 + k * 0.15 }}>
                <Ring v={st.v} max={100} color={["#f7a00b", "#ff5a4e", "#00c2f3"][k]} size={84} label={`${st.v}%`} />
                <div className="text-[17px] leading-snug">{st.t}</div>
              </motion.div>
            ))}
          </div>
        </div>}
      </div>
    </Frame>
  );
}

// ── Personas ───────────────────────────────────────────────
export function Personas({ s }: { s: Of<"personas"> }) {
  const [target, setTarget] = useState(s.people.findIndex((p) => p.target));
  const [open, setOpen] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const Label = ({ children }: { children: React.ReactNode }) => <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">{children}</div>;
  return (
    <Frame s={s} right={
      <div className="flex items-center gap-2 rounded-full bg-card p-1 text-[14px]">
        <span className="pl-3 text-dim">Design for</span>
        {s.people.map((p, k) => (
          <button key={p.name} onClick={() => setTarget(k)} className={`rounded-full px-4 py-1.5 transition ${target === k ? "bg-amber text-black" : "text-mute"}`}>{p.name}</button>
        ))}
      </div>
    }>
      <div ref={ref} className={`grid items-stretch gap-6 ${s.people.length === 3 ? "@3xl:grid-cols-3" : "@3xl:grid-cols-2"}`}>
        {s.people.map((p, k) => {
          const on = target === k;
          return (
            <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} animate={seen ? { opacity: on ? 1 : 0.45, y: 0 } : {}} transition={{ delay: seen ? 0 : k * 0.15, duration: 0.35 }}
              className={`relative flex flex-col rounded-3xl bg-card p-6 ring-2 transition-[box-shadow] ${on ? "ring-amber" : "ring-transparent"}`}>
              <div className={`flex gap-6 ${s.people.length === 3 ? "flex-col gap-5" : ""}`}>
                <img src={p.image} alt="" className={`shrink-0 self-start rounded-2xl object-cover ${s.people.length === 3 ? "aspect-[4/3] w-full object-[50%_25%]" : "aspect-[3/4] w-[40%]"}`} />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className={`mb-3 h-7 w-fit rounded-full bg-amber px-3 py-1 text-[12px] font-semibold text-black transition-opacity ${on ? "opacity-100" : "opacity-0"}`} aria-hidden={!on}>{s.targetLabel ?? "Coin Up target user"}</div>
                  <div className="text-[36px] font-semibold leading-none">{p.name}</div>
                  <div className="mt-1 text-[17px] text-accent">{p.role}</div>
                  <div className="mt-4 flex flex-wrap gap-1.5">{p.facts.map((f) => <Chip key={f}>{f}</Chip>)}</div>
                  <div className="mt-5"><Label>{s.levelLabel ?? "Bitcoin expertise"}</Label></div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-amber" initial={{ width: 0 }} animate={{ width: seen ? `${p.level * 100}%` : 0 }} transition={{ delay: 0.5, duration: 1 }} /></div>
                  <div className="mt-5"><Label>Needs from the platform</Label></div>
                  <ul className="mt-2 space-y-1.5">{p.needs.map((n) => <li key={n} className="flex gap-2 text-[15px] leading-snug"><ChevronRight size={16} className="mt-0.5 shrink-0 text-amber" />{n}</li>)}</ul>
                </div>
              </div>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div key="more" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }} className="overflow-hidden">
                    <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 @5xl:grid-cols-3">
                      {p.profile?.map(([l, v]) => <div key={l}><Label>{l}</Label><div className="mt-1 text-[15px] leading-snug">{v}</div></div>)}
                    </div>
                    {p.literacy && <div className="mt-5 rounded-2xl bg-paper p-4"><Label>{s.literacyLabel ?? "Financial literacy"}</Label><div className="mt-1 text-[15px] leading-snug">{p.literacy}</div></div>}
                    {p.behaviours && <div className="mt-5"><Label>Behaviours</Label>
                      <ul className="mt-2 space-y-1.5">{p.behaviours.map((n) => <li key={n} className="flex gap-2 text-[15px] leading-snug"><span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-amber" />{n}</li>)}</ul></div>}
                  </motion.div>
                )}
              </AnimatePresence>
              <button onClick={() => setOpen((o) => !o)} className="mt-auto flex w-fit items-center gap-1.5 self-start pt-5 text-[14px] text-mute hover:text-ink">
                <ChevronRight size={15} className={`transition-transform ${open ? "-rotate-90" : "rotate-90"}`} />{open ? "Hide full profile" : "Full profile"}
              </button>
            </motion.div>
          );
        })}
      </div>
    </Frame>
  );
}

// ── Hypotheses: flip cards ─────────────────────────────────
export function Hypotheses({ s }: { s: Of<"hypotheses"> }) {
  return (
    <Frame s={s}>
      <StickyNotes hint="Click a problem for its hypothesis" items={s.items.map((h) => ({ tag: `${h.id} · Problem`, title: h.problem, answerTag: `${h.id} · If we…`, answer: h.hmw, foot: h.in ? `→ ${h.in}` : undefined, muted: h.id === "H3" }))} />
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
/** The real Coin Up components, cut pixel-for-pixel from the Figma screens. */
const COMP: { level: string; items: { id: string; name: string; uses: string; span?: string }[] }[] = [
  { level: "Atoms", items: [
    { id: "btn-primary", name: "Primary button", uses: "Amount · Review" },
    { id: "btn-disabled", name: "Disabled button", uses: "Amount, until a value is entered" },
    { id: "btn-secondary", name: "Secondary button", uses: "Success" },
    { id: "search", name: "Search / paste field", uses: "Network · Recipient" },
    { id: "pill", name: "Balance pill + Max", uses: "Amount" },
    { id: "chip", name: "Avatar chip", uses: "Header · Review · Success" },
    { id: "net-icons", name: "Network icons", uses: "Home · Network" },
  ] },
  { level: "Molecules", items: [
    { id: "actions", name: "Action buttons", uses: "Home" },
    { id: "guidance", name: "Guidance card", uses: "Network" },
    { id: "learning", name: "Learning card", uses: "Home" },
    { id: "header", name: "Recipient header", uses: "Amount → Success" },
    { id: "note", name: "Note row", uses: "Review" },
    { id: "nav", name: "Bottom navigation", uses: "Home · Network · Recipient" },
  ] },
  { level: "Organisms", items: [
    { id: "balance", name: "Balance card", uses: "Home" },
    { id: "tokens", name: "Balance split by network", uses: "Home" },
    { id: "contacts", name: "Saved addresses", uses: "Recipient" },
    { id: "keypad", name: "Numeric keypad", uses: "Amount" },
    { id: "details", name: "Transaction details", uses: "Review" },
    { id: "swipe", name: "Swipe to approve", uses: "Review" },
    { id: "swipe-done", name: "Swipe, completed", uses: "Review" },
    { id: "sending", name: "Sending status", uses: "Sending" },
    { id: "success", name: "Success state", uses: "Success" },
  ] },
];

export function Components({ s }: { s: Of<"components"> }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  const [lvl, setLvl] = useState(0);
  const [hover, setHover] = useState<string>("");
  const items = COMP[lvl].items;
  return (
    <Frame s={s} right={
      <div className="flex gap-1 rounded-full border border-line bg-card p-1">
        {COMP.map((c, k) => (
          <button key={c.level} onClick={() => setLvl(k)} className={`rounded-full px-4 py-1.5 text-[14px] transition ${k === lvl ? "bg-amber text-black" : "text-mute hover:text-ink"}`}>{c.level}</button>
        ))}
      </div>}>
      <div ref={ref}>
        <div className="mb-5 h-6 text-[15px] text-accent">{hover || "Hover a component to see where it is used"}</div>
        <AnimatePresence mode="wait">
          <motion.div key={lvl} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : {}} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
            className="columns-1 gap-4 sm:columns-2 @4xl:columns-3">
            {items.map((it, k) => (
              <motion.figure key={it.id} initial={{ opacity: 0, y: 20 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.06 * k }}
                onMouseEnter={() => setHover(`${it.name} → ${it.uses}`)} onMouseLeave={() => setHover("")}
                className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] p-5 transition hover:border-amber/70">
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <span className="text-[14px] font-medium text-white">{it.name}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/40 group-hover:text-amber">{COMP[lvl].level.slice(0, -1)}</span>
                </div>
                <img src={img(`comp/${it.id}.jpg`)} alt={it.name} loading="lazy" className={`mx-auto block h-auto rounded-md ${it.id === "net-icons" || it.id === "chip" ? "w-16" : it.id === "pill" ? "w-2/3" : "w-full"}`} />
              </motion.figure>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

