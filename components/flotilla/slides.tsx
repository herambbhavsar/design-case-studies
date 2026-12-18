"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowLeft, ArrowRight, Check, X, AlertTriangle, ChevronLeft, ChevronRight, ChevronDown, Clock, Eye, Mic, ListChecks, ShieldCheck, RotateCcw, Hand } from "lucide-react";
import type { Slide } from "@/content/coinup";
import * as D from "@/content/flotilla";
import { Frame, usePresent } from "../frame";
import { UserFlow } from "../UserFlow";
import { FLOTILLA_FLOW } from "./flow";
import * as U from "./ui";

type FS = Extract<Slide, { kind: "flotilla" }>;
function useSeen<T extends Element>(amount = 0.3) { const ref = useRef<T>(null); return [ref, useInView(ref, { amount, once: true })] as const; }
const Mono = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`font-mono text-[11px] uppercase tracking-[0.16em] text-dim ${className}`}>{children}</div>;

export function FlotillaSlide({ s }: { s: FS }) {
  switch (s.part) {
    case "cover": return <Cover />;
    case "process": return <Process s={s} />;
    case "gap": return <Gap s={s} />;
    case "frictions": return <Frictions s={s} />;
    case "auditscore": return <AuditScore s={s} />;
    case "audit": return <Audit s={s} />;
    case "flow": return <UserFlow s={s} data={FLOTILLA_FLOW} />;
    case "rules": return <Rules s={s} />;
    case "compare": return <Compare s={s} />;
    case "v2": return <V2 s={s} />;
    case "decisions": return <Decisions s={s} />;
    case "components": return <Components s={s} />;
    case "proto": return <Proto s={s} />;
    case "why": return <Why s={s} />;
    case "session": return <Session s={s} />;
    case "blocks": return <Blocks s={s} />;
    case "tasks": return <Tasks s={s} />;
    case "scope": return <Scope s={s} />;
    default: return null;
  }
}

// ── Cover ─────────────────────────────────────────────────────
const HERO = ["a2", "b5", "b8"];
function Cover() {
  const p = usePresent();
  // Play the fan only once all three screens are decoded, so no phone ever moves with a half-drawn screen.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let on = true;
    Promise.all(HERO.map((k) => { const im = new Image(); im.src = D.clean(k); return (im.decode ? im.decode() : Promise.resolve()).catch(() => {}); }))
      .then(() => on && setReady(true));
    const t = setTimeout(() => on && setReady(true), 2500);
    return () => { on = false; clearTimeout(t); };
  }, []);
  return (
    <div className={`hero-grey relative w-full overflow-hidden ${p ? "h-full" : ""}`}>
      <div className={`@container relative flex w-full ${p ? "h-full items-center px-24" : "mx-auto max-w-6xl px-5 pb-28 pt-12 md:px-8"}`}>
        <div className={`grid w-full items-center gap-12 ${p ? "grid-cols-[1.1fr_1fr]" : "md:grid-cols-[1.1fr_1fr]"}`}>
          <div className="relative z-10 min-w-0">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">
              <span className="size-2 rounded-full bg-amber" /> Flotilla · UX case study
            </motion.div>
            <h1 className={`font-semibold tracking-tight ${p ? "text-[clamp(44px,4.4vw,76px)] leading-[0.98]" : "text-[38px] leading-[1.04] md:text-[clamp(40px,4.6vw,62px)]"}`}>
              {"A community app people can join without learning a protocol".split(" ").map((w, i) => (
                <motion.span key={i} className="inline-block pr-[0.22em]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>{w}</motion.span>
              ))}
            </h1>
            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5">
              {D.flotilla.meta.map((m, i) => (
                <motion.div key={m.label} className="border-t border-line pt-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.1 }}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{m.label}</dt>
                  <dd className="mt-1 text-[17px]">{m.value}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
          {/* phones are sized from this column's width, so the fanned stack never spills onto the headline */}
          <div className={`@container/ph relative flex min-w-0 items-center justify-center ${p ? "h-[min(640px,80vh)]" : "h-[min(440px,118vw)] md:h-[580px]"}`}>
            {HERO.map((k, i) => (
              <motion.div key={k}
                className="absolute overflow-hidden rounded-[30px] bg-[#0b0a10] shadow-[0_40px_100px_-30px_rgba(0,0,0,.7)] ring-[6px] ring-[#0b0a10] will-change-transform"
                initial={{ opacity: 0, y: 60, rotate: 0, x: "0%" }}
                animate={ready ? { opacity: 1, y: i === 1 ? -10 : 20, rotate: (i - 1) * 9, x: `${(i - 1) * 76}%` } : {}}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex: i === 1 ? 2 : 1, height: `min(${p ? 560 : 490}px, 78cqw)`, aspectRatio: "752 / 1664" }}>
                <img src={D.clean(k)} alt="" decoding="sync" draggable={false} className="block size-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      {!p && (
        <button type="button" aria-label="Scroll down" onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" })}
          className="absolute bottom-6 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full text-amber">
          <motion.span className="absolute inset-0 rounded-full ring-2 ring-amber" animate={{ scale: [1, 1.5], opacity: [0.6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><ChevronDown size={28} strokeWidth={2.5} /></motion.span>
        </button>
      )}
    </div>
  );
}

// ── Methodology: design thinking with an iterate loop ─────────
function Process({ s }: { s: FS }) {
  const [i, setI] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const st = D.stages[i];
  const X = (k: number) => 110 + k * 245;
  return (
    <Frame s={s}>
      <div ref={ref} className="flex h-full flex-col gap-6">
        <svg viewBox="0 95 1200 175" className="w-full">
          <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--color-accent)" /></marker></defs>
          {D.stages.map((x, k) => (
            <g key={x.t} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className="cursor-pointer">
              {k < 4 && <motion.line x1={X(k) + 62} y1={170} x2={X(k + 1) - 62} y2={170} stroke="var(--color-line)" strokeWidth={3} initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : {}} transition={{ delay: 0.3 + k * 0.2 }} />}
              <motion.circle cx={X(k)} cy={170} r={58} initial={{ scale: 0 }} animate={seen ? { scale: 1 } : {}} transition={{ delay: k * 0.15, type: "spring", stiffness: 120 }}
                fill={i === k ? "var(--color-amber)" : "var(--color-card)"} stroke={i === k ? "var(--color-accent)" : "var(--color-line)"} strokeWidth={2.5} style={{ transformOrigin: `${X(k)}px 170px` }} />
              <text x={X(k)} y={177} textAnchor="middle" fontSize={20} fontWeight={600} fill={i === k ? "#120e2a" : "var(--color-ink)"}>{x.t}</text>
            </g>
          ))}
        </svg>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid gap-5 @3xl:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">0{i + 1} · {st.t}</div>
              <div className="mt-2 text-[28px] font-semibold leading-tight">{st.q}</div>
              <div className="mt-3 text-[15px] text-mute">Output → <b className="text-ink">{st.out}</b></div>
            </div>
            <div className="flex flex-wrap content-start gap-2">
              {st.methods.map((m, k) => (
                <motion.div key={m} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.06 }} className="min-w-[160px] flex-1 basis-0 rounded-2xl border border-line bg-card p-4 text-[15.5px] font-medium">{m}</motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

// ── The gap ───────────────────────────────────────────────────
function Gap({ s }: { s: FS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s}>
      <div ref={ref} className="grid h-full gap-4 @3xl:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-center rounded-3xl bg-[#17142e] p-6">
          <Mono className="!text-[#b3a8ff]">What the website promises</Mono>
          {/* the real hero, whole, in a browser window */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="mt-4 overflow-hidden rounded-xl bg-[#111] shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] ring-1 ring-white/10">
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#1c1c1f] px-3 py-2">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 flex-1 truncate rounded-md bg-[#2a2a2e] px-3 py-1 text-center font-mono text-[11px] text-white/55">flotilla.social</span>
            </div>
            <img src={D.src("tagline")} alt="Flotilla website hero: Your Community, Your Rules." className="block aspect-[1600/1004] w-full object-contain" />
          </motion.div>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">Ownership, in big friendly type. Nothing here mentions keys, relays or Nostr.</p>
        </div>
        <Meets seen={seen} />
      </div>
    </Frame>
  );
}

/** The four moments, one big real screen at a time, with the problem outlined. */
const MEETS: { k: string; box: [number, number, number, number]; tag: string }[] = [
  { k: "a2", box: [4, 58, 92, 16], tag: "Sign up" },
  { k: "a5", box: [60, 87.5, 35, 6.5], tag: "Save key" },
  { k: "a7", box: [5, 20, 90, 32], tag: "Dashboard" },
  { k: "b4", box: [6, 72, 88, 13], tag: "Join" },
];
function Meets({ seen }: { seen: boolean }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => { if (!auto || !seen) return; const t = setInterval(() => setI((x) => (x + 1) % MEETS.length), 3800); return () => clearInterval(t); }, [auto, seen]);
  const m = MEETS[i];
  return (
    <div className="grid gap-5 rounded-3xl bg-card p-6 @xl:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex min-w-0 flex-col">
        <Mono>What a newcomer meets in the app</Mono>
        <ol className="mt-4 flex flex-1 flex-col gap-2">
          {D.gap.meets.map((t, k) => (
            <li key={t}>
              <button type="button" onClick={() => { setI(k); setAuto(false); }} onMouseEnter={() => { setI(k); setAuto(false); }}
                className={`relative flex w-full items-start gap-3 overflow-hidden rounded-2xl p-3.5 text-left transition ${k === i ? "bg-[#17142e] text-white" : "hover:bg-line/50"}`}>
                <span className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-[12px] ${k === i ? "bg-[#ff5a4e] text-white" : "bg-line text-mute"}`}>{k + 1}</span>
                <span className="min-w-0"><span className={`block font-mono text-[10.5px] uppercase tracking-[0.14em] ${k === i ? "text-white/50" : "text-dim"}`}>{MEETS[k].tag}</span><span className="block text-[15.5px] leading-snug">{t}</span></span>
                {k === i && auto && <motion.span key={"bar" + i} className="absolute bottom-0 left-0 h-[3px] bg-[#ff5a4e]" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 3.8, ease: "linear" }} />}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative mx-auto h-[460px] w-[214px] shrink-0 overflow-hidden rounded-[28px] bg-black p-[7px] shadow-[0_30px_60px_-30px_rgba(20,10,60,.6)] ring-1 ring-black/10">
        <div className="relative h-full w-full overflow-hidden rounded-[22px]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img key={m.k} src={D.live(m.k)} alt={D.gap.meets[i]} className="absolute inset-0 size-full object-cover object-top"
              initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
          </AnimatePresence>
          <motion.span key={"box" + i} className="pointer-events-none absolute rounded-lg ring-[2.5px] ring-[#ff5a4e] shadow-[0_0_0_999px_rgba(0,0,0,.38)]"
            style={{ left: `${m.box[0]}%`, top: `${m.box[1]}%`, width: `${m.box[2]}%`, height: `${m.box[3]}%` }}
            initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, type: "spring", stiffness: 220, damping: 18 }} />
        </div>
      </div>
    </div>
  );
}

/** The six frictions from the think-aloud sessions, each with the redesigned screen that answers it. */
function Frictions({ s }: { s: FS }) {
  const items = (s.items ?? []) as { title: string; answer: string; screen: string }[];
  const [open, setOpen] = useState<Set<number>>(new Set());
  const all = open.size === items.length;
  const flip = (k: number) => setOpen((o) => { const n = new Set(o); n.has(k) ? n.delete(k) : n.add(k); return n; });
  return (
    <Frame s={s} right={<button onClick={() => setOpen(all ? new Set() : new Set(items.map((_, k) => k)))} className="rounded-full border border-line bg-card px-4 py-2 text-[14px] text-mute transition hover:text-ink">{all ? "Hide answers" : "Show all answers"}</button>}>
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 @3xl:grid-cols-[1.4fr_1fr]">
          <p className="rounded-2xl border-l-4 border-amber bg-card px-6 py-5 text-[22px] leading-snug"><span className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">HMW · </span>{String(s.statement)}</p>
          <div className="flex items-start gap-3 rounded-2xl bg-[#17142e] px-5 py-4 text-white">
            <Mic size={18} className="mt-1 shrink-0 text-[#b3a8ff]" />
            <p className="text-[14.5px] leading-relaxed text-white/80">{String(s.source)}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {items.map((it, k) => {
            const m = it.title.match(/^(.*?[:?])\s(.*)$/); const head = m ? m[1].replace(/:$/, "") : it.title; const quote = m ? m[2] : "";
            const on = open.has(k);
            return (
              <motion.button type="button" key={k} onClick={() => flip(k)} aria-pressed={on}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: (k % 3) * 0.08 }}
                className={`group flex min-h-[230px] overflow-hidden rounded-3xl text-left transition ${on ? "bg-card ring-2 ring-amber" : "bg-[#221d3f] text-white hover:-translate-y-1"}`}>
                <div className="flex flex-1 flex-col p-5">
                  <div className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] ${on ? "text-accent" : "text-white/45"}`}>
                    <span>{String(k + 1).padStart(2, "0")} · {on ? "Design answer" : "Heard"}</span>
                    <span className={`grid size-6 place-items-center rounded-full transition ${on ? "rotate-45 bg-amber text-black" : "bg-white/10"}`}>+</span>
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    {on ? (
                      <motion.div key="a" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-auto pt-6">
                        <div className="text-[13px] text-dim">{head.replace(/\?$/, "")}</div>
                        <p className="mt-1 text-[17px] leading-snug text-ink">{it.answer}</p>
                      </motion.div>
                    ) : (
                      <motion.div key="q" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-auto pt-6">
                        <div className="text-[22px] font-semibold leading-tight">{head}</div>
                        {quote && <p className="mt-2 text-[15px] leading-snug text-white/70">“{quote}”</p>}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className={`relative w-[34%] shrink-0 overflow-hidden transition ${on ? "bg-[#ebe8f6]" : "bg-[#17142e]"}`}>
                  <img src={D.clean(it.screen)} alt="" className={`absolute left-1/2 top-5 w-[86%] -translate-x-1/2 rounded-[14px] shadow-[0_18px_40px_-18px_rgba(0,0,0,.6)] transition duration-500 ${on ? "opacity-100" : "opacity-35 grayscale group-hover:opacity-60"}`} />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

// ── Audit: scorecard + severity heat map ─────────────────────
const SEV = {
  critical: { c: "#ff5a4e", t: "Critical", txt: "text-[#b8302a]", soft: "bg-bad/15" },
  major: { c: "#f0a43a", t: "Major", txt: "text-[#9a5b00]", soft: "bg-[#f0a43a]/18" },
  good: { c: "#3ccf7a", t: "Works", txt: "text-[#127a44]", soft: "bg-good/15" },
} as const;

function ScorePop({ pts, score }: { pts: { ok: boolean; t: string; at: string }[]; score: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }}
      className="absolute left-0 right-0 top-full z-40 mt-2 rounded-2xl bg-[#17142e] p-4 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)]">
      <div className="mb-2 flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/50"><span className="text-[#4ade80]">{score} earned</span><span className="text-[#ff7a6e]">{10 - score} lost</span></div>
      <ol className="flex flex-col gap-1.5">
        {pts.map((p, j) => (
          <li key={j} className="flex items-start gap-2.5 text-[13.5px] leading-snug">
            <span className={`mt-[1px] grid size-[18px] shrink-0 place-items-center rounded-full ${p.ok ? "bg-[#22c55e]" : "bg-[#ef4444]"}`}>{p.ok ? <Check size={11} strokeWidth={3} /> : <X size={11} strokeWidth={3} />}</span>
            <span className="flex-1 text-white/85">{p.t}</span><span className="font-mono text-[11px] text-white/40">{p.at}</span>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}
function FindPop({ f }: { f: { k: "critical" | "major" | "good"; t: string; items: { t: string; at: string }[] } }) {
  const right = f.k === "good", mid = f.k === "major";
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }}
      className={`absolute top-full z-40 mt-2 w-[min(320px,80vw)] rounded-2xl bg-[#17142e] p-4 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)] ${right ? "right-0" : mid ? "left-1/2 -translate-x-1/2" : "left-0"}`}>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: SEV[f.k].c }}>{f.items.length} {f.t}</div>
      <ol className="flex flex-col gap-1.5">
        {f.items.map((x) => (
          <li key={x.t} className="flex items-start gap-2.5 text-[13.5px] leading-snug">
            <span className="mt-[6px] size-2 shrink-0 rounded-full" style={{ background: SEV[f.k].c }} />
            <span className="flex-1 text-white/85">{x.t}</span><span className="font-mono text-[11px] text-white/40">{x.at}</span>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}

function AuditScore({ s }: { s: FS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const rows = [{ f: "Flow A · Onboarding", l: D.flowA, score: 4 }, { f: "Flow B · Join a space", l: D.flowB, score: 5 }];
  const [tip, setTip] = useState<string | null>(null);
  const [big, setBig] = useState<(typeof D.flowA)[number] | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const at = (e: { currentTarget: Element }) => { const r = e.currentTarget.getBoundingClientRect(); setPos({ x: r.right, y: r.top + r.height / 2 }); };
  return (
    <Frame s={s}>
      <div ref={ref} className="flex flex-col gap-8">
        <div className="grid gap-6 @3xl:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-5">
            {D.scorePoints.map((r, k) => (
              <div key={r.f} className="relative" onMouseEnter={() => setTip(r.f)} onMouseLeave={() => setTip(null)} onClick={() => setTip(tip === r.f ? null : r.f)}>
                <div className="flex items-baseline justify-between"><span className="text-[16px] font-medium">{r.f}</span><span className="text-[28px] font-semibold tabular-nums">{r.score}<span className="text-[15px] text-dim"> / 10</span></span></div>
                {/* ten slots, one per point */}
                <div className="mt-2 flex cursor-help gap-1">
                  {r.pts.map((pt, j) => <motion.span key={j} className="h-3 flex-1 rounded-full" style={{ background: j < r.score ? "var(--color-amber)" : "var(--color-line)" }} initial={{ opacity: 0, scaleX: 0 }} animate={seen ? { opacity: 1, scaleX: 1 } : {}} transition={{ delay: 0.3 + k * 0.2 + j * 0.05 }} />)}
                </div>
                <div className="mt-1.5 text-[12px] text-dim">Hover for the 10 points</div>
                <AnimatePresence>{tip === r.f && <ScorePop pts={r.pts} score={r.score} />}</AnimatePresence>
              </div>
            ))}
            <div className="mt-2 grid grid-cols-3 gap-2">
              {D.findingLists.map((x) => (
                <div key={x.t} className="relative" onMouseEnter={() => setTip(x.k)} onMouseLeave={() => setTip(null)} onClick={() => setTip(tip === x.k ? null : x.k)}>
                  <div className={`cursor-help rounded-2xl bg-card p-4 ring-1 transition ${tip === x.k ? "ring-current" : "ring-transparent"}`} style={{ color: SEV[x.k].c }}>
                    <div className="text-[34px] font-semibold leading-none">{x.items.length}</div><div className="mt-1 text-[13px] text-mute">{x.t}</div>
                  </div>
                  <AnimatePresence>{tip === x.k && <FindPop f={x} />}</AnimatePresence>
                </div>
              ))}
            </div>
          </div>
          {/* heat map: 16 screens, coloured by worst finding; hover shows a larger preview beside the cursor */}
          {typeof document !== "undefined" && createPortal(<AnimatePresence>{big && (() => {
            const W = 250, H = Math.round(W * 1100 / 494) + 70, vw = window.innerWidth, vh = window.innerHeight;
            const left = pos.x + 24 + W > vw - 12 ? pos.x - 24 - W : pos.x + 24;
            const top = Math.min(Math.max(12, pos.y - H / 2), vh - H - 12);
            return (
              <motion.div key="pop" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.12 }}
                className="pointer-events-none fixed z-[70] rounded-[22px] bg-[#14121f] p-2.5 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,.55)]" style={{ left, top, width: W + 20 }}>
                <img src={D.live(big.k)} alt={big.name} className="block w-full rounded-[16px] ring-[3px]" style={{ ["--tw-ring-color" as string]: SEV[big.sev].c }} />
                <div className="flex items-center gap-2 px-1 pb-0.5 pt-2.5">
                  <span className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-black" style={{ background: SEV[big.sev].c }}>{SEV[big.sev].t}</span>
                  <span className="truncate text-[13.5px] font-semibold">{big.name}</span>
                </div>
              </motion.div>
            );
          })()}</AnimatePresence>, document.body)}
          <div className="@container rounded-3xl bg-card p-5">
            <div className="mb-3 flex items-center justify-between"><Mono>Severity by screen</Mono><div className="flex gap-3 text-[12px] text-mute">{Object.values(SEV).map((v) => <span key={v.t} className="flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: v.c }} />{v.t}</span>)}</div></div>
            {rows.map((r, k) => (
              <div key={r.f} className="mb-3 last:mb-0">
                <div className="mb-1.5 text-[12.5px] text-dim">{r.f}</div>
                <div className="grid grid-cols-4 gap-3 @lg:grid-cols-8">
                  {r.l.map((x, j) => (
                    <motion.button type="button" key={x.k} initial={{ opacity: 0, scale: 0.6 }} animate={seen ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + (k * 8 + j) * 0.04 }}
                      onMouseEnter={(e) => { setPos({ x: e.clientX, y: e.clientY }); setBig(x); }} onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })} onMouseLeave={() => setBig(null)} onFocus={(e) => { at(e); setBig(x); }} onBlur={() => setBig(null)} onClick={(e) => { at(e); setBig(big?.k === x.k ? null : x); }}
                      className="relative aspect-[494/1100] cursor-zoom-in overflow-hidden rounded-lg transition hover:-translate-y-1" aria-label={x.name}>
                      <img src={D.live(x.k)} alt="" className="absolute inset-0 size-full object-cover" />
                      <div className="absolute inset-0 rounded-lg" style={{ boxShadow: `inset 0 0 0 3px ${SEV[x.sev].c}` }} />
                    </motion.button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-3 @3xl:grid-cols-3">
          {D.diagnosis.map((d) => <div key={d.t} className="rounded-2xl border-l-4 border-amber bg-card p-5"><div className="text-[18px] font-semibold">{d.t}</div><p className="mt-1.5 text-[15px] leading-relaxed text-mute">{d.d}</p></div>)}
        </div>
      </div>
    </Frame>
  );
}

function Audit({ s }: { s: FS }) {
  const [flow, setFlow] = useState<"A" | "B">("A");
  const [i, setI] = useState(0);
  const list = flow === "A" ? D.flowA : D.flowB;
  const x = list[i];
  const sev = SEV[x.sev];
  return (
    <Frame s={s} right={
      <div className="flex gap-1 rounded-full border border-line bg-card p-1">
        {(["A", "B"] as const).map((f) => <button key={f} onClick={() => { setFlow(f); setI(0); }} className={`rounded-full px-4 py-1.5 text-[14px] transition ${flow === f ? "bg-amber text-black" : "text-mute hover:text-ink"}`}>Flow {f} · {f === "A" ? "Onboarding" : "Join a space"}</button>)}
      </div>}>
      <div className="grid h-full grid-cols-1 gap-8 @4xl:grid-cols-[300px_minmax(0,1fr)]">
        <div className="relative mx-auto flex h-[520px] w-full max-w-full justify-center @4xl:h-full">
          <AnimatePresence mode="wait">
            <motion.img key={x.k} src={D.live(x.k)} alt={`Live app: ${x.name}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.28 }}
              className="h-full w-auto max-w-full rounded-[26px] object-contain shadow-[0_30px_70px_-25px_rgba(0,0,0,.6)] ring-[6px] ring-[#0b0a10]" />
          </AnimatePresence>
        </div>
        <div className="flex min-h-0 min-w-0 flex-col">
          <div className="mb-10 flex flex-wrap gap-2 border-b border-line pb-8">
            {list.map((y, k) => (
              <button key={y.k} onClick={() => setI(k)} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] transition ${k === i ? "bg-ink text-bg" : "bg-card text-mute hover:text-ink"}`}>
                <span className="size-2 rounded-full" style={{ background: SEV[y.sev].c }} />{y.name}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={flow + i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-3 py-1 text-[13px] font-medium ${sev.soft} ${sev.txt}`}>{sev.t}</span>{x.tags.map((t) => <span key={t} className="rounded-full bg-card px-3 py-1 text-[13px] text-mute">{t}</span>)}</div>
              <div className="mt-3 font-mono text-[13px] text-dim">Flow {flow} · {x.n}</div>
              <h3 className="text-[36px] font-semibold leading-none tracking-tight">{x.name}</h3>
              <div className="mt-6 grid gap-3 @2xl:grid-cols-2">
                <div className="rounded-2xl bg-card p-5"><div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b8302a]"><X size={13} />{x.sev === "good" ? "What works, what's missing" : "What fails"}</div><p className="mt-2 text-[16.5px] leading-relaxed">{x.fails}</p></div>
                <div className="rounded-2xl border-l-4 border-amber bg-card p-5"><div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Assumed solution</div><p className="mt-2 text-[16.5px] leading-relaxed">{x.rec}</p></div>
              </div>
              <div className="mt-3 flex flex-col gap-1.5 rounded-2xl bg-card p-5 @2xl:flex-row @2xl:items-baseline @2xl:gap-5">
                <div className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-dim @2xl:w-[150px]">{x.sev === "good" ? "Principle kept" : "Principle broken"}</div>
                <div className="min-w-0"><div className="text-[17px] font-semibold">{x.rule.p} <span className="ml-1 font-mono text-[12px] font-normal text-dim">{x.rule.src}</span></div><p className="mt-1 text-[15px] leading-relaxed text-mute">{x.rule.why}</p></div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-auto flex items-center gap-2 pt-6">
            <button disabled={i === 0} onClick={() => setI(i - 1)} className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30" aria-label="Previous screen"><ArrowLeft size={18} /></button>
            <button disabled={i === list.length - 1} onClick={() => setI(i + 1)} className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30" aria-label="Next screen"><ArrowRight size={18} /></button>
            <span className="ml-2 font-mono text-[13px] text-dim">{i + 1}/{list.length}</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── Rules, shown on the SoB redesign screens ──────────────────
function Rules({ s }: { s: FS }) {
  const [i, setI] = useState(0);
  const r = D.rules[i];
  return (
    <Frame s={s}>
      <div className="grid h-full items-center gap-10 @4xl:grid-cols-[1.4fr_0.6fr]">
        <div className="@container flex flex-col gap-2">
          {D.rules.map((x, k) => (
            <button key={x.t} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className={`flex gap-4 rounded-2xl p-5 text-left transition ${k === i ? "bg-card ring-1 ring-amber/60" : "hover:bg-card/60"}`}>
              <span className={`font-mono text-[13px] ${k === i ? "text-accent" : "text-dim"}`}>0{k + 1}</span>
              <div>
                <div className={`text-[21px] font-semibold ${k === i ? "" : "text-mute"}`}>{x.t}</div>
                <motion.div initial={false} animate={{ height: k === i ? "auto" : 0, opacity: k === i ? 1 : 0 }} className="overflow-hidden">
                  <p className="pt-1 text-[15.5px] leading-relaxed text-mute">{x.d}</p>
                  <div className="mt-4 grid gap-4 @2xl:grid-cols-2">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Why · from our research</div>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ink/80">{x.why}</p>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Supporting literature</div>
                      <ul className="mt-1.5 flex flex-col gap-1.5">
                        {x.lit.map((l) => <li key={l.who + l.t} className="text-[13.5px] leading-snug text-ink/80"><span className="font-semibold text-ink">{l.who}</span> · {l.t}</li>)}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            </button>
          ))}
        </div>
        <div className="relative mx-auto h-[540px] @4xl:h-full @4xl:max-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.img key={r.screen} src={D.clean(r.screen)} alt={r.t} initial={{ opacity: 0, y: 24, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -12 }}
              className="h-full w-auto rounded-[30px] object-contain shadow-[0_40px_80px_-30px_rgba(86,70,214,.55)] ring-[7px] ring-[#0b0a10]" />
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

// ── Compare: status chart + drag slider + open gaps ──────────
const STATUS = {
  solved: { t: "Fully solved", c: "#3ccf7a", cls: "bg-good/15 text-[#127a44]" },
  mostly: { t: "Mostly solved", c: "#8fdcae", cls: "bg-good/10 text-[#127a44]" },
  improved: { t: "Improved", c: "#a99cff", cls: "bg-amber/20 text-accent" },
  partial: { t: "Partly solved", c: "#f0a43a", cls: "bg-[#f0a43a]/18 text-[#9a5b00]" },
} as const;

function Slider({ a, b }: { a: string; b: string }) {
  const [x, setX] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const move = (cx: number) => { const r = ref.current!.getBoundingClientRect(); setX(Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100))); };
  return (
    <div className="rounded-[34px] bg-[#0b0a10] p-[7px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
      <div ref={ref} className="relative aspect-[9/19.5] h-[540px] max-w-full touch-none select-none overflow-hidden rounded-[28px] bg-black"
        onPointerDown={(e) => { (e.currentTarget as Element).setPointerCapture?.(e.pointerId); move(e.clientX); }} onPointerMove={(e) => e.buttons && move(e.clientX)}>
        <img src={b} alt="Redesign" draggable={false} className="absolute inset-0 size-full object-cover object-top" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}><img src={a} alt="Live app" draggable={false} className="absolute inset-0 size-full object-cover object-top" /></div>
        <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${x}%` }}><span className="absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#141414] shadow-lg"><ChevronLeft size={14} /><ChevronRight size={14} className="-ml-1.5" /></span></div>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-[12px] text-white">Live app</span>
        <span className="absolute bottom-3 right-3 rounded-full bg-[#5b4be8] px-3 py-1 text-[12px] text-white">Redesign</span>
        <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Compare live app and redesign" className="absolute inset-x-0 bottom-0 opacity-0" />
      </div>
    </div>
  );
}

function Compare({ s }: { s: FS }) {
  const [i, setI] = useState(1);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const c = D.compare[i];
  const st = STATUS[c.status];
  const counts = (Object.keys(STATUS) as (keyof typeof STATUS)[]).map((k) => ({ k, n: D.compare.filter((x) => x.status === k).length }));
  return (
    <Frame s={s}>
      <div ref={ref} className="flex flex-col gap-8">
        {/* status of all 16 screens as one bar */}
        <div className="rounded-3xl bg-card p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><Mono>16 screens · status after the redesign</Mono><span className="text-[14px] text-mute"><b className="text-ink">13 / 15</b> audit issues addressed · 5 new patterns</span></div>
          <div className="flex h-10 overflow-hidden rounded-xl">
            {counts.map((x, k) => x.n > 0 && (
              <motion.div key={x.k} initial={{ flexGrow: 0 }} animate={seen ? { flexGrow: x.n } : {}} transition={{ duration: 0.9, delay: k * 0.12 }} style={{ flexBasis: 0, background: STATUS[x.k].c }}
                className="flex items-center justify-center overflow-hidden whitespace-nowrap text-[13px] font-semibold text-[#141414]">{x.n}</motion.div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-[13px] text-mute">{counts.map((x) => <span key={x.k} className="flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: STATUS[x.k].c }} />{STATUS[x.k].t} · {x.n}</span>)}</div>
        </div>
        <div className="grid grid-cols-1 items-start gap-8 @4xl:grid-cols-[auto_minmax(0,1fr)]">
          <div className="mx-auto"><Slider key={i} a={D.live(c.live)} b={D.clean(c.next)} /></div>
          <div className="flex min-w-0 flex-col">
            <div className="mb-10 flex flex-wrap gap-2 border-b border-line pb-8">
              {D.compare.map((x, k) => (
                <button key={k} onClick={() => setI(k)} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] transition ${k === i ? "bg-ink text-bg" : "bg-card text-mute hover:text-ink"}`}>
                  <span className="size-2 rounded-full" style={{ background: STATUS[x.status].c }} />{x.flow}{x.n.slice(1)} {x.name}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="flex flex-col">
                <div className="flex items-center gap-3"><span className={`rounded-full px-3 py-1 text-[13px] font-medium ${st.cls}`}>{st.t}</span><span className="font-mono text-[13px] text-dim">Flow {c.flow} · {c.n}</span></div>
                <h3 className="mt-3 text-[34px] font-semibold leading-none tracking-tight">{c.name}</h3>
                <div className="mt-6 grid gap-3">
                  <div className="rounded-2xl bg-card p-5"><div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b8302a]"><X size={13} /> Live app</div><p className="mt-2 text-[16.5px] leading-relaxed">{c.was}</p></div>
                  <div className="rounded-2xl bg-card p-5"><div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#127a44]"><Check size={13} /> Redesign</div><p className="mt-2 text-[16.5px] leading-relaxed">{c.now}</p></div>
                  {c.verdict && <p className="rounded-2xl border-l-4 border-amber bg-card p-5 text-[16px] leading-relaxed"><b>Verdict.</b> <span className="text-mute">{c.verdict}</span></p>}
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="mt-5 text-[13px] text-dim">Drag the handle across the phone. Self-review against my own 15-issue audit.</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ── v2: the five open gaps, and what changed ─────────────────
function V2({ s }: { s: FS }) {
  return (
    <Frame s={s}>
      <div className="flex flex-col gap-3">
        {D.v2fixes.map((f, k) => (
          <motion.div key={f.gap} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: k * 0.1 }}
            className="grid items-center gap-3 @3xl:grid-cols-[1fr_auto_1.2fr]">
            <div className="rounded-2xl bg-bad/10 p-4 text-[16px]"><span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8302a]">Open gap</span>{f.gap}</div>
            <ArrowRight size={18} className="mx-auto hidden text-dim @3xl:block" />
            <div className="rounded-2xl bg-good/12 p-4 text-[16px]"><span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#127a44]">v2</span>{f.fix}</div>
          </motion.div>
        ))}
        <p className="mt-3 text-[13.5px] text-dim">v2 was designed and built for this case study, after Summer of Bitcoin, on top of the submitted redesign. It has not been tested with users.</p>
      </div>
    </Frame>
  );
}

// ── Design decisions: pinned live phone + spotlight ──────────
function useSpot(root: React.RefObject<HTMLDivElement | null>, spot: string | null, dep: unknown) {
  const [box, setBox] = useState<[number, number, number, number] | null>(null);
  useLayoutEffect(() => {
    const el = root.current; if (!el || !spot) { setBox(null); return; }
    const t = setTimeout(() => {
      const scr = el.querySelector<HTMLElement>("[data-screen]"); const target = el.querySelector<HTMLElement>(`[data-spot="${spot}"]`);
      if (!scr || !target) { setBox(null); return; }
      const a = scr.getBoundingClientRect(), b = target.getBoundingClientRect();
      setBox([((b.left - a.left) / a.width) * 100, ((b.top - a.top) / a.height) * 100, (b.width / a.width) * 100, (b.height / a.height) * 100]);
    }, 380);
    return () => clearTimeout(t);
  }, [root, spot, dep]);
  return box;
}

function LivePhone({ id, spot, n, className = "" }: { id: U.ScreenId; spot: string | null; n?: number; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const box = useSpot(root, spot, id);
  const Scr = U.SCREENS[id];
  return (
    <div ref={root} className={`relative h-full ${className}`}>
      <U.PhoneFrame className="h-full">
        <div data-screen className="relative h-[844px] w-[390px]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={id} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0"><Scr st={{ ...U.START, ...(id === "join" ? { pasted: true } : {}) }} /></motion.div>
          </AnimatePresence>
          <AnimatePresence>
            {box && (
              <motion.div key="spot" className="pointer-events-none absolute rounded-[14px] ring-[3px] ring-[#a99cff]" initial={{ opacity: 0 }} exit={{ opacity: 0 }}
                animate={{ opacity: 1, left: `${box[0] - 1}%`, top: `${box[1] - 0.6}%`, width: `${box[2] + 2}%`, height: `${box[3] + 1.2}%` }} transition={{ type: "spring", stiffness: 160, damping: 22 }}
                style={{ boxShadow: "0 0 0 2000px rgba(12,10,26,.55)" }}>
                {n !== undefined && <span className="absolute -right-3 -top-3 grid size-8 place-items-center rounded-full bg-[#a99cff] text-[14px] font-bold text-[#120e2a] shadow">{n}</span>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </U.PhoneFrame>
    </div>
  );
}

function FeatureCard({ ft, n, total }: { ft: D.Feature; n: number; total: number }) {
  return (
    <div className="flex max-w-[560px] flex-col gap-8">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-amber text-[14px] font-bold text-black">{n}</span><Mono>Decision {n} of {total}</Mono></div>
        <h3 className="mt-1 text-[28px] font-semibold leading-[1.08] tracking-tight md:text-[34px]">{ft.name}</h3>
        <p className="text-[16px] leading-relaxed text-mute md:text-[17px]">{ft.what}</p>
      </div>
      <div className="rounded-2xl border-l-4 border-amber bg-card">
        <div className="px-5 pb-4 pt-4"><div className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Why</div><p className="mt-2 text-[17px] leading-[1.55] md:text-[18px]">{ft.why}</p></div>
        <div className={`grid gap-4 border-t border-line px-5 py-3.5 ${ft.rejected ? "sm:grid-cols-2" : ""}`}>
          <div><Mono>Principle</Mono><div className="mt-1 text-[15px] font-medium">{ft.principle}</div></div>
          {ft.rejected && <div><Mono>Rejected</Mono><div className="mt-1 text-[15px] text-mute line-through decoration-bad decoration-2">{ft.rejected}</div></div>}
        </div>
      </div>
      <div className="flex flex-col gap-2.5"><Mono>Evidence</Mono><div className="flex flex-wrap gap-2">{ft.trace.map((t) => <span key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[13px]"><span className="font-mono text-[11px] font-semibold text-accent">{t.split(" · ")[0]}</span>{t.split(" · ")[1]}</span>)}</div></div>
    </div>
  );
}

function Decisions({ s }: { s: FS }) {
  const present = usePresent();
  const [pos, setPos] = useState<{ s: number; f: number | null }>({ s: 0, f: null });
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (present) return;
    const els = root.current?.querySelectorAll<HTMLElement>("[data-pos]"); if (!els) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const [a, b] = (e.target as HTMLElement).dataset.pos!.split(":"); setPos({ s: +a, f: b === "-" ? null : +b }); }), { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el)); return () => io.disconnect();
  }, [present]);
  const scr = D.decisions[pos.s];
  const spot = pos.f === null ? null : scr.features[pos.f].spot;
  const total = D.decisions.reduce((a, d) => a + d.features.length, 0);
  if (present) {
    const flat = D.decisions.flatMap((d, si) => [{ s: si, f: null as number | null }, ...d.features.map((_, fi) => ({ s: si, f: fi as number | null }))]);
    return <PresentDecisions s={s} flat={flat} />;
  }
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <div className="mb-12">
        <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div>
        <h2 className="max-w-4xl text-[32px] font-semibold leading-[1.05] tracking-tight md:text-[52px]">{s.title}</h2>
        <p className="mt-4 text-[17px] text-mute">{D.decisions.length} screens · {total} decisions · each tied to an audit finding. The phone is the v2 UI, live.</p>
      </div>
      <div ref={root} className="grid gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-20">
        <div className="sticky top-14 z-10 -mx-5 h-[46vh] self-start bg-bg/90 px-5 py-3 backdrop-blur md:top-24 md:mx-0 md:h-[calc(100vh-8rem)] md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
          <div className="flex h-full flex-col items-center gap-3">
            <div className="flex w-full items-center justify-between text-[13px]"><span className="font-mono uppercase tracking-[0.16em] text-dim">Screen {String(pos.s + 1).padStart(2, "0")}/{String(D.decisions.length).padStart(2, "0")}</span><span className="font-semibold">{scr.name}</span></div>
            <div className="min-h-0 w-full flex-1"><LivePhone id={scr.id} spot={spot} n={pos.f === null ? undefined : pos.f + 1} /></div>
            <div className="hidden w-full gap-1 md:flex">{D.decisions.map((d, k) => <span key={d.name} className={`h-1 flex-1 rounded-full transition ${k < pos.s ? "bg-amber/50" : k === pos.s ? "bg-amber" : "bg-line"}`} />)}</div>
          </div>
        </div>
        <div>
          {D.decisions.map((d, si) => (
            <div key={d.name}>
              <div data-pos={`${si}:-`} className="flex min-h-[55vh] flex-col justify-center py-10">
                <div className="font-mono text-[13px] uppercase tracking-[0.18em] text-accent">Screen {String(si + 1).padStart(2, "0")}</div>
                <div className="mt-2 text-[44px] font-semibold leading-none tracking-tight md:text-[68px]">{d.name}</div>
                <p className="mt-5 max-w-xl text-[20px] leading-snug text-mute md:text-[23px]">{d.goal}</p>
                <div className="mt-6 flex flex-wrap gap-2">{d.features.map((f, k) => <span key={f.name} className="rounded-full bg-card px-3 py-1 text-[13px] text-mute ring-1 ring-line">{k + 1}. {f.name}</span>)}</div>
              </div>
              {d.features.map((ft, fi) => (
                <div key={ft.name} data-pos={`${si}:${fi}`} className="flex min-h-[70vh] items-center py-10">
                  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }} className="w-full"><FeatureCard ft={ft} n={fi + 1} total={d.features.length} /></motion.div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PresentDecisions({ s, flat }: { s: FS; flat: { s: number; f: number | null }[] }) {
  const [k, setK] = useState(0);
  const pos = flat[k]; const d = D.decisions[pos.s];
  return (
    <div className="flex h-full flex-col px-24 pb-12 pt-12">
      <div className="mb-6 flex items-end justify-between">
        <div><div className="mb-2 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div><h2 className="text-[48px] font-semibold leading-none tracking-tight">{s.title}</h2></div>
        <div className="flex gap-1.5">{D.decisions.map((x, si) => <button key={x.name} onClick={() => setK(flat.findIndex((p) => p.s === si))} className={`rounded-full px-3 py-1.5 text-[13px] ${si === pos.s ? "bg-amber text-black" : "bg-card text-mute ring-1 ring-line"}`}>{x.name}</button>)}</div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[380px_1fr] gap-20">
        <LivePhone id={d.id} spot={pos.f === null ? null : d.features[pos.f].spot} n={pos.f === null ? undefined : pos.f + 1} />
        <div className="flex min-h-0 flex-col">
          <AnimatePresence mode="wait">
            <motion.div key={k} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }} className="flex-1">
              {pos.f === null ? <div className="flex h-full flex-col justify-center"><div className="font-mono text-[13px] uppercase tracking-[0.18em] text-accent">Screen {pos.s + 1}</div><div className="mt-2 text-[76px] font-semibold leading-none">{d.name}</div><p className="mt-5 text-[26px] text-mute">{d.goal}</p></div>
                : <FeatureCard ft={d.features[pos.f]} n={pos.f + 1} total={d.features.length} />}
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center gap-3">
            <button onClick={() => setK((x) => Math.max(0, x - 1))} className="grid size-11 place-items-center rounded-full bg-card ring-1 ring-line" aria-label="Previous"><ChevronLeft size={18} /></button>
            <button onClick={() => setK((x) => Math.min(flat.length - 1, x + 1))} className="flex h-11 items-center gap-2 rounded-full bg-amber px-5 font-semibold text-black">Next decision <ChevronRight size={18} /></button>
            <span className="font-mono text-[13px] text-dim">{k + 1}/{flat.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Components: the live UI kit ──────────────────────────────
const COMP: { level: string; items: { name: string; uses: string; el: React.ReactNode; w?: string }[] }[] = [
  { level: "Atoms", items: [
    { name: "Primary button", uses: "Every screen's main action", el: <U.Button>Join Coracle Spaces</U.Button> },
    { name: "Disabled button", uses: "Keys, Join, until ready", el: <U.Button kind="disabled">Preview space</U.Button> },
    { name: "Dark button", uses: "Welcome", el: <div className="rounded-2xl bg-[#0E0C1A] p-3"><U.Button kind="dark">Log in</U.Button></div> },
    { name: "Step dots", uses: "Sign-up, steps 1–4", el: <U.StepDots n={2} /> },
    { name: "Tags", uses: "Spaces, badges, states", el: <div className="flex flex-wrap gap-1.5"><U.Tag>Nostr</U.Tag><U.Tag tone="brand">Recommended</U.Tag><U.Tag tone="ok">Public · open to join</U.Tag><U.Tag tone="warn">Not saved</U.Tag></div> },
    { name: "Avatars", uses: "Profile, messages, organizer", el: <div className="flex gap-2"><U.Avatar name="Mohit" color="#5B4BE8" /><U.Avatar name="hodlbod" color="#2F6FD6" /><U.Avatar name="bhoomiv" color="#1E8A54" /><U.Avatar name="saksham" color="#C2662B" /></div> },
    { name: "Toggle", uses: "Space preview", el: <div className="flex gap-3"><U.Toggle on /><U.Toggle on={false} /></div> },
    { name: "Mark", uses: "Welcome, headers", el: <div className="flex gap-3"><U.Mark size={44} light /><span className="rounded-lg bg-[#0B0B0D] p-1.5"><U.Mark size={32} /></span></div> },
  ] },
  { level: "Molecules", items: [
    { name: "Text field · states", uses: "Profile, Join", el: <div className="flex flex-col gap-3"><U.Field label="Nickname" value="Mohit Singh" state="ok" /><U.Field label="Invite link" value="coracle.socal/jion" state="error" helper="This link doesn't point to a space" /></div> },
    { name: "Benefit row", uses: "Create account", el: <U.Benefit icon={<ShieldCheck size={19} />} t="Your community, your rules" d="Organizers own the space, its members and its data." /> },
    { name: "Key rows", uses: "Save your key", el: <div className="flex flex-col gap-2"><U.KeyRow kind="public" value="npub1q8m4…v7w4k" /><U.KeyRow kind="private" value="" /></div> },
    { name: "Checklist row", uses: "You're set up", el: <div className="flex flex-col gap-2"><U.Check3 t="Key saved" d="Encrypted file in Downloads" /><U.Check3 t="Key not saved yet" d="You can't recover this account" state="todo" /></div> },
    { name: "Option card", uses: "Dashboard, Add a Space sheet", el: <U.PathOption icon={<ChevronRight size={19} />} t="Browse public spaces" d="Join an open community in one tap" /> },
    { name: "Clipboard banner", uses: "Join", el: <U.ClipBanner /> },
    { name: "Room row", uses: "Preview, space home", el: <div><U.RoomRow name="General" /><U.RoomRow name="Summer of bitcoin" badge="NEW" active /></div> },
  ] },
  { level: "Organisms", items: [
    { name: "Space card", uses: "My Spaces drawer", el: <div className="-mx-4 divide-y divide-[#EEEEF2] overflow-hidden"><U.SpaceCard s={U.SPACES[0]} open onJoin={() => {}} /><U.SpaceCard s={U.SPACES[3]} /></div> },
    { name: "Organizer", uses: "Space preview", el: <U.Organizer /> },
    { name: "Error card", uses: "Every failure path", el: <U.ErrorCard t="This link doesn't point to a space" d="It may be mistyped or expired. Paste it again, or ask the organizer for a new one." act="Paste again" back="Browse instead" /> },
    { name: "Message", uses: "Rooms", el: <div className="-mx-4"><U.Message who="hodlbod" time="9:12 PM" color="#2F6FD6" text="Welcome everyone. Invite links now open a preview first." /></div> },
    { name: "Banner", uses: "Space home, preview", el: <U.Banner /> },
    { name: "Tab bar", uses: "Dashboard, space home", el: <div className="relative h-[84px] overflow-hidden rounded-xl"><U.TabBar on={0} /></div> },
  ] },
];

function Components({ s }: { s: FS }) {
  const [lvl, setLvl] = useState(0);
  const [hover, setHover] = useState("");
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  return (
    <Frame s={s} right={
      <div className="flex gap-1 rounded-full border border-line bg-card p-1">
        {COMP.map((c, k) => <button key={c.level} onClick={() => setLvl(k)} className={`rounded-full px-4 py-1.5 text-[14px] transition ${k === lvl ? "bg-amber text-black" : "text-mute hover:text-ink"}`}>{c.level}</button>)}
      </div>}>
      <div ref={ref}>
        <div className="mb-5 h-6 text-[15px] text-accent">{hover || "Hover a component to see where it's used. These are live, not pictures."}</div>
        <AnimatePresence mode="wait">
          <motion.div key={lvl} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : {}} exit={{ opacity: 0, y: -10 }} className="columns-1 gap-4 sm:columns-2 @4xl:columns-3">
            {COMP[lvl].items.map((it, k) => (
              <motion.figure key={it.name} initial={{ opacity: 0, y: 20 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.05 * k }}
                onMouseEnter={() => setHover(`${it.name} → ${it.uses}`)} onMouseLeave={() => setHover("")}
                className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#0d0c14] p-4 transition hover:border-[#a99cff]/70">
                <div className="mb-3 flex items-baseline justify-between gap-3"><span className="text-[14px] font-medium text-white">{it.name}</span><span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/40 group-hover:text-[#a99cff]">{COMP[lvl].level.slice(0, -1)}</span></div>
                <div className="rounded-xl bg-[#FBFAFE] p-4 font-sans">{it.el}</div>
              </motion.figure>
            ))}
          </motion.div>
        </AnimatePresence>
        <div className="mt-6 flex flex-wrap gap-2">
          {[["Brand", U.T.brand], ["Ink", U.T.ink], ["Muted", U.T.mute], ["Line", U.T.line], ["Success", U.T.ok], ["Warning", U.T.warn], ["Error", U.T.bad], ["Night", U.T.night]].map(([n, c]) => (
            <span key={n} className="flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-[13px] ring-1 ring-line"><span className="size-4 rounded-full ring-1 ring-black/10" style={{ background: c }} />{n}<code className="font-mono text-[11px] text-dim">{c}</code></span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// ── Prototype: the whole v2 flow, clickable ──────────────────
const NEXT: Partial<Record<U.ScreenId, string>> = { welcome: "create", account: "email", profile: "sticky", keys: "save", ready: "next", home: "paths", add: "joinpath", join: "clip", preview: "join", joined: "joined", room: "intro", spaces: "rail", drawer: "list", explore: "pickspace" };
const nextSpot = (id: U.ScreenId, st: U.ProtoState) => id === "room" ? (["intro", "compose", "back"] as const)[st.intro] : id === "keys" && (st.saved || st.later) ? "continue" : NEXT[id];
const hint = (id: U.ScreenId, st: U.ProtoState) => id === "room" ? ["Tap Write to introduce yourself", "Send the starter intro", "You've posted. Back arrow: the space home"][st.intro] : HINT[id];
const HINT: Record<U.ScreenId, string> = {
  welcome: "Tap Create an account", account: "Sign up with email, or see the advanced key path", profile: "Create Account: the buttons stay above the keyboard",
  keys: "Download the key, or choose “I'll save it later” to see the warning", ready: "Go to the dashboard", home: "Add a space, or Explore spaces",
  add: "Join a space, or browse if you have no link", join: "Paste the link from your clipboard", preview: "Join the space",
  joined: "Go to the room", room: "Back arrow: the space home with its rail", spaces: "Tap rooms or rail icons; the logo opens My Spaces; + adds another space", drawer: "Tap a card to expand it, Open Space, or find more", explore: "Filter by topic, then Preview a space to join",
};
function Proto({ s }: { s: FS }) {
  const [id, setId] = useState<U.ScreenId>("welcome");
  const [st, setSt] = useState<U.ProtoState>({ ...U.START, fresh: true, joined: [], open: -1 });
  const [trail, setTrail] = useState<U.ScreenId[]>(["welcome"]);
  const go: U.Go = (to, opts) => { if (opts) setSt((x) => ({ ...x, ...opts })); if (to !== id) { setId(to); setTrail((t) => [...t, to]); } };
  const Scr = U.SCREENS[id];
  const reset = () => { setId("welcome"); setSt({ ...U.START, fresh: true, joined: [], open: -1 }); setTrail(["welcome"]); };
  return (
    <Frame s={s}>
      <div className="grid h-full items-center gap-10 @4xl:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-col gap-4">
          <p className="max-w-sm text-[17px] leading-relaxed text-mute">{String(s.text ?? "")}</p>
          <div className="flex items-start gap-3 rounded-2xl bg-card p-4"><Hand size={18} className="mt-0.5 shrink-0 text-accent" /><span className="text-[15px]">{hint(id, st)}</span></div>
          <button onClick={reset} className="flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-[14px] text-mute hover:text-ink"><RotateCcw size={14} />Restart</button>
        </div>
        <div className="relative h-[640px]">
          <U.PhoneFrame className="h-full">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}><Scr st={st} go={go} /></motion.div>
            </AnimatePresence>
          </U.PhoneFrame>
          {nextSpot(id, st) && <PulseOn spot={nextSpot(id, st)!} dep={id + JSON.stringify(st)} />}
        </div>
        <div className="flex flex-col gap-2">
          <Mono>Path so far</Mono>
          <ol className="flex flex-col gap-1.5">
            {U.ORDER.map((sid, k) => {
              const done = trail.includes(sid);
              return <li key={sid} className={`flex items-center gap-2 text-[14.5px] ${sid === id ? "font-semibold text-ink" : done ? "text-mute" : "text-dim/60"}`}><span className={`grid size-5 place-items-center rounded-full text-[11px] ${sid === id ? "bg-amber text-black" : done ? "bg-good/20 text-[#127a44]" : "bg-line text-dim"}`}>{done && sid !== id ? <Check size={12} /> : k + 1}</span>{D.screenNames[sid]}</li>;
            })}
          </ol>
          {st.skipped && <div className="mt-2 rounded-xl bg-[#f0a43a]/15 p-3 text-[13px] text-[#9a5b00]">You skipped the key backup. The receipt flags it and keeps a way back.</div>}
        </div>
      </div>
    </Frame>
  );
}

/** A soft pulse over the next thing to tap, found by its data-spot in the live screen. */
function PulseOn({ spot, dep }: { spot: string; dep: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [b, setB] = useState<DOMRect | null>(null);
  useLayoutEffect(() => {
    const t = setTimeout(() => {
      const host = ref.current?.parentElement; const el = host?.querySelector<HTMLElement>(`[data-spot="${spot}"]`);
      if (!host || !el) return setB(null);
      const h = host.getBoundingClientRect(), r = el.getBoundingClientRect();
      setB(new DOMRect(r.left - h.left, r.top - h.top, r.width, r.height));
    }, 320);
    return () => clearTimeout(t);
  }, [spot, dep]);
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {b && <motion.span className="absolute rounded-[16px] ring-2 ring-[#a99cff]" style={{ left: b.x - 4, top: b.y - 4, width: b.width + 8, height: b.height + 8 }} animate={{ opacity: [0.9, 0.2, 0.9], scale: [1, 1.04, 1] }} transition={{ duration: 1.6, repeat: Infinity }} />}
    </div>
  );
}

// ── Protocol ──────────────────────────────────────────────────
function Why({ s }: { s: FS }) {
  return (
    <Frame s={s}>
      <div className="flex flex-col gap-5">
        <div className="grid gap-3 @3xl:grid-cols-2">
          {D.answers.map((a, k) => <div key={a.t} className={`rounded-3xl p-7 ${k ? "bg-[#17142e] text-white" : "bg-amber text-black"}`}><div className="text-[24px] font-semibold">{a.t}</div><p className={`mt-2 text-[16px] leading-relaxed ${k ? "text-white/80" : "text-black/75"}`}>{a.d}</p></div>)}
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1fr_1fr_0.9fr]">
          <div className="rounded-3xl bg-good/10 p-6"><div className="text-[18px] font-semibold">Who takes part</div><ul className="mt-3 space-y-2">{D.criteria.in.map((x) => <li key={x} className="flex gap-2 text-[15px]"><Check size={16} className="mt-0.5 shrink-0 text-[#127a44]" />{x}</li>)}</ul></div>
          <div className="rounded-3xl bg-bad/8 p-6"><div className="text-[18px] font-semibold">Who doesn&apos;t</div><ul className="mt-3 space-y-2">{D.criteria.out.map((x) => <li key={x} className="flex gap-2 text-[15px]"><X size={16} className="mt-0.5 shrink-0 text-[#b8302a]" />{x}</li>)}</ul></div>
          <div className="rounded-3xl bg-card p-6"><div className="text-[18px] font-semibold">Who to talk to first</div>
            <div className="mt-4 flex flex-col gap-2">{D.criteria.priority.map((x, k) => <div key={x.t}><div className="flex items-center justify-between text-[13px]"><span className="font-mono text-accent">{x.t}</span></div><div className="mt-1 h-2 rounded-full bg-line"><div className="h-full rounded-full bg-amber" style={{ width: `${100 - k * 30}%` }} /></div><div className="mt-1 text-[14.5px]">{x.d}</div></div>)}</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function Session({ s }: { s: FS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const total = D.session.reduce((a, x) => a + x.m, 0);
  let acc = 0;
  return (
    <Frame s={s}>
      <div ref={ref} className="flex flex-col gap-8">
        <div className="relative">
          <div className="flex h-20 overflow-hidden rounded-2xl">
            {D.session.map((x, k) => (
              <motion.div key={x.t} initial={{ flexGrow: 0 }} animate={seen ? { flexGrow: x.m } : {}} transition={{ duration: 0.8, delay: k * 0.12 }} style={{ flexBasis: 0 }}
                className={`flex flex-col items-center justify-center overflow-hidden whitespace-nowrap px-2 ${["bg-card", "bg-amber text-black", "bg-[#c4bcff] text-black", "bg-card"][k]}`}>
                <span className="text-[20px] font-semibold">{x.m}′</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[12px] text-dim">{D.session.map((x) => { const a = acc; acc += x.m; return <span key={x.t}>{a}′</span>; })}<span>{total}′</span></div>
        </div>
        <div className="grid gap-3 @3xl:grid-cols-4">{D.session.map((x, k) => <div key={x.t} className="rounded-2xl bg-card p-5"><div className="font-mono text-[12px] text-accent">0{k + 1}</div><div className="mt-1 text-[17px] font-semibold">{x.t}</div><div className="mt-1 text-[14.5px] text-mute">{x.d}</div></div>)}</div>
        <div className="grid gap-3 @3xl:grid-cols-4">{D.ethics.map((e) => <div key={e.t} className="rounded-2xl border border-line p-5"><div className="flex items-center gap-2 text-[16px] font-semibold"><ShieldCheck size={17} className="text-accent" />{e.t}</div><p className="mt-1.5 text-[14.5px] text-mute">{e.d}</p></div>)}</div>
      </div>
    </Frame>
  );
}

function Blocks({ s }: { s: FS }) {
  const [b, setB] = useState(2);
  const blk = D.blocks[b];
  const total = D.blocks.reduce((a, x) => a + x.m, 0);
  return (
    <Frame s={s}>
      <div className="flex flex-col gap-6">
        {/* the 30-minute interview as a proportional bar */}
        <div className="flex h-14 gap-1">
          {D.blocks.map((x, k) => (
            <button key={x.t} onClick={() => setB(k)} style={{ flexGrow: x.m, flexBasis: 0 }} className={`relative flex items-center justify-center overflow-hidden rounded-xl text-[13px] font-medium transition ${k === b ? "bg-amber text-black" : x.core ? "bg-amber/25 text-ink" : "bg-card text-mute hover:text-ink"}`}>
              {x.t} <span className="ml-1 opacity-60">{x.m}′</span>
            </button>
          ))}
        </div>
        <div className="font-mono text-[12px] text-dim">{total} minutes · block 3 is the core and is never cut</div>
        <AnimatePresence mode="wait">
          <motion.div key={b} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid gap-4 @3xl:grid-cols-[0.9fr_1fr_1fr]">
            <div><div className="font-mono text-[12px] text-accent">Block {blk.n} of 6 · {blk.m} min</div><h3 className="mt-2 text-[32px] font-semibold tracking-tight">{blk.t}</h3><p className="mt-2 text-[17px] leading-relaxed text-mute">{blk.goal}</p></div>
            <div className="rounded-2xl bg-card p-5"><div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent"><Mic size={14} /> Listen for</div><ul className="mt-3 space-y-2">{blk.listen.map((l) => <li key={l} className="text-[15px] leading-snug">· {l}</li>)}</ul></div>
            <div className="rounded-2xl bg-bad/10 p-5"><div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b8302a]"><AlertTriangle size={14} /> Flag if</div><ul className="mt-3 space-y-2">{blk.flag.map((l) => <li key={l} className="text-[15px] leading-snug">· {l}</li>)}</ul></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

function Tasks({ s }: { s: FS }) {
  return (
    <Frame s={s}>
      <div className="grid gap-3 @3xl:grid-cols-3">{D.tasks.map((t, k) => <TaskCard key={t.t} t={t} k={k} />)}</div>
      <div className="mt-8 grid gap-3 @3xl:grid-cols-4">{D.rulesF.map((r) => <div key={r.t} className="rounded-2xl bg-[#17142e] p-5 text-white"><div className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#c4bcff]">{r.t}</div><p className="mt-2 text-[14.5px] leading-relaxed text-white/85">{r.d}</p></div>)}</div>
    </Frame>
  );
}
function TaskCard({ t, k }: { t: (typeof D.tasks)[number]; k: number }) {
  const [flip, setFlip] = useState(false);
  return (
    <button type="button" onClick={() => setFlip(!flip)} className="relative h-[230px] text-left [perspective:1200px]" aria-pressed={flip}>
      <motion.div className="relative size-full [transform-style:preserve-3d]" animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.5 }}>
        <div className="absolute inset-0 flex flex-col rounded-3xl bg-card p-6 [backface-visibility:hidden]">
          <div className="flex items-center justify-between font-mono text-[12px] text-accent"><span>Task {k + 1} · {t.c}</span><ListChecks size={16} /></div>
          <div className="mt-4 text-[24px] font-semibold leading-tight">{t.t}</div>
          <div className="mt-auto flex items-start gap-2 rounded-2xl bg-good/12 p-3 text-[14px]"><Clock size={15} className="mt-0.5 shrink-0 text-[#127a44]" />{t.ok}</div>
        </div>
        <div className="absolute inset-0 flex flex-col gap-3 rounded-3xl bg-[#17142e] p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div><div className="text-[11.5px] uppercase tracking-[0.14em] text-[#ff8b80]">Failure looks like</div><p className="mt-1 text-[14.5px] leading-snug text-white/90">{t.fail}</p></div>
          <div className="mt-auto rounded-2xl bg-white/10 p-3"><div className="flex items-center gap-1.5 text-[11.5px] uppercase tracking-[0.14em] text-[#c4bcff]"><Eye size={13} /> Hypothesis tested</div><p className="mt-1 text-[14.5px] leading-snug">{t.hyp}</p></div>
        </div>
      </motion.div>
    </button>
  );
}

function Scope({ s }: { s: FS }) {
  return (
    <Frame s={s}>
      <div className="flex flex-col gap-4">
        <div className="grid gap-3 @3xl:grid-cols-5">
          {D.after.map((a, k) => (
            <motion.div key={a.t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.08 }} className="relative rounded-2xl bg-card p-5">
              <div className="grid size-9 place-items-center rounded-full bg-amber font-mono text-[13px] text-black">{k + 1}</div>
              <div className="mt-3 text-[16.5px] font-semibold leading-tight">{a.t}</div><div className="mt-1 text-[14px] text-mute">{a.d}</div>
            </motion.div>
          ))}
        </div>
        <div className="font-mono text-[12px] text-dim">Within 30 minutes of every session</div>
        <div className="mt-4 grid gap-3 @3xl:grid-cols-2">
          <div className="rounded-3xl bg-good/10 p-7"><div className="text-[20px] font-semibold">Will answer</div><ul className="mt-3 space-y-2">{D.willWont.will.map((x) => <li key={x} className="flex gap-2 text-[15.5px]"><Check size={17} className="mt-0.5 shrink-0 text-[#127a44]" />{x}</li>)}</ul></div>
          <div className="rounded-3xl bg-card p-7"><div className="text-[20px] font-semibold">Won&apos;t answer</div><ul className="mt-3 space-y-2">{D.willWont.wont.map((x) => <li key={x} className="flex gap-2 text-[15.5px]"><X size={17} className="mt-0.5 shrink-0 text-dim" />{x}</li>)}</ul></div>
        </div>
      </div>
    </Frame>
  );
}
