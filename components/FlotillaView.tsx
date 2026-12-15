"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X, AlertTriangle, ChevronLeft, ChevronRight, Maximize2, Lock, Clock, Eye, Mic, ListChecks, ShieldCheck } from "lucide-react";
import * as D from "@/content/flotilla";

// ── Shared bits ───────────────────────────────────────────────
function useSeen<T extends Element>(amount = 0.3) {
  const ref = useRef<T>(null);
  return [ref, useInView(ref, { amount, once: true })] as const;
}

function Head({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{label}</div>
      <h2 className="text-[32px] font-semibold leading-[1.05] tracking-tight md:text-[46px]">{title}</h2>
      {intro && <p className="mt-4 text-[17px] leading-relaxed text-mute md:text-[18px]">{intro}</p>}
    </div>
  );
}

const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24 ${className}`}>{children}</div>
);

const CHAPTERS = [
  { id: "research", n: "01", t: "Desk research", sub: "Part A · Who is Flotilla for, and where do they get stuck?" },
  { id: "audit", n: "02", t: "Audit of the live app", sub: "Part A · 16 screens, Nielsen’s 10 heuristics, Android v1.6.4" },
  { id: "redesign", n: "03", t: "Redesign", sub: "Part A · Onboarding and joining a first space" },
  { id: "compare", n: "04", t: "Live vs redesign", sub: "Part A · Every audited screen, side by side" },
  { id: "protocol", n: "05", t: "Research protocol", sub: "Part B · How the redesign gets validated with real organizers" },
  { id: "decks", n: "06", t: "The three decks", sub: "Research · UI/UX · Protocol" },
];

function Band({ c }: { c: (typeof CHAPTERS)[number] }) {
  return (
    <div id={c.id} data-ch={c.id} className="relative scroll-mt-14 overflow-hidden border-y border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-end gap-6 px-5 py-16 md:px-8 md:py-24">
        <motion.span initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.6 }}
          className="text-[90px] font-semibold leading-[0.8] tracking-tight text-amber md:text-[160px]">{c.n}</motion.span>
        <div className="pb-2">
          <div className="text-[34px] font-semibold leading-none tracking-tight md:text-[56px]">{c.t}</div>
          <div className="mt-3 text-[16px] text-mute md:text-[19px]">{c.sub}</div>
        </div>
      </div>
      <motion.div className="absolute bottom-0 left-0 h-[2px] bg-amber" initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
    </div>
  );
}

/** Full-screen image viewer, shared by every zoomable picture. */
type LB = { srcs: string[]; i: number } | null;
let openLB: (v: LB) => void = () => {};
function Lightbox() {
  const [v, setV] = useState<LB>(null);
  openLB = setV;
  useEffect(() => {
    if (!v) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setV(null);
      if (e.key === "ArrowRight") setV((x) => x && { ...x, i: Math.min(x.srcs.length - 1, x.i + 1) });
      if (e.key === "ArrowLeft") setV((x) => x && { ...x, i: Math.max(0, x.i - 1) });
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [v]);
  return (
    <AnimatePresence>
      {v && (
        <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 md:p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setV(null)}>
          <img src={v.srcs[v.i]} alt="" className="max-h-full max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
          <button aria-label="Close" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X size={20} /></button>
          {v.srcs.length > 1 && (
            <>
              <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); setV({ ...v, i: Math.max(0, v.i - 1) }); }} className="absolute left-3 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronLeft /></button>
              <button aria-label="Next" onClick={(e) => { e.stopPropagation(); setV({ ...v, i: Math.min(v.srcs.length - 1, v.i + 1) }); }} className="absolute right-3 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronRight /></button>
              <div className="absolute bottom-4 font-mono text-[13px] text-white/70">{v.i + 1} / {v.srcs.length}</div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Zoom({ src, alt, className = "", bg = "#fff" }: { src: string; alt: string; className?: string; bg?: string }) {
  return (
    <button type="button" onClick={() => openLB({ srcs: [src], i: 0 })} className={`group relative block w-full overflow-hidden rounded-2xl border border-line ${className}`} style={{ background: bg }}>
      <img src={src} alt={alt} className="w-full transition-transform duration-500 group-hover:scale-[1.015]" />
      <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100"><Maximize2 size={15} /></span>
    </button>
  );
}

const Phone = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={`h-full w-auto rounded-[22px] object-contain shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)] ${className}`} />
);

function Score({ items }: { items: { v: string; of?: string; t: string }[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {items.map((s, i) => (
        <motion.div key={s.t} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.08 }} className="rounded-2xl bg-card p-5">
          <div className="text-[44px] font-semibold leading-none tracking-tight">{s.v}<span className="text-[18px] text-dim">{s.of ? ` ${s.of}` : ""}</span></div>
          <div className="mt-2 text-[14px] text-mute">{s.t}</div>
        </motion.div>
      ))}
    </div>
  );
}

// ── Cover + context ───────────────────────────────────────────
function Cover() {
  return (
    <section id="top" data-ch="top" className="tone-dark no-paper overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[1fr_1.05fr] md:px-8 md:pb-28 md:pt-24">
        <div>
          <div className="font-mono text-[13px] uppercase tracking-[0.2em] text-accent">Case study · Summer of Bitcoin 2026</div>
          <h1 className="mt-5 text-[64px] font-semibold leading-[0.9] tracking-tight md:text-[104px]">{D.flotilla.title}</h1>
          <p className="mt-6 max-w-lg text-[22px] font-medium leading-snug md:text-[26px]">{D.flotilla.line}</p>
          <div className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6">
            {D.flotilla.meta.map((m) => (
              <div key={m.label}><div className="text-[12px] uppercase tracking-[0.14em] text-dim">{m.label}</div><div className="mt-1 text-[15px]">{m.value}</div></div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="overflow-hidden rounded-[28px] shadow-[0_40px_90px_-30px_rgba(86,70,214,.6)]">
          <img src={D.flotilla.cover} alt="Flotilla redesign screens" className="aspect-[4/3] w-full object-cover" />
        </motion.div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 px-5 pb-20 md:grid-cols-2 md:px-8">
        {D.flotilla.parts.map((p) => (
          <div key={p.k} className="flex gap-5 rounded-3xl bg-card p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-amber text-[20px] font-semibold text-white">{p.k}</span>
            <div><div className="text-[20px] font-semibold">Part {p.k} · {p.t}</div><p className="mt-1.5 text-[15px] leading-relaxed text-mute">{p.d}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Gap() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section data-ch="top">
      <Wrap>
        <Head label="The gap" title="The brand promises ownership. The first five minutes ask for a protocol." intro="Flotilla is a community app like Discord, except the organizer owns the space, the data and the rules. It runs on Nostr relays, and that's exactly where newcomers get stuck." />
        <div ref={ref} className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-between rounded-3xl bg-amber p-8 text-white">
            <div className="font-mono text-[12px] uppercase tracking-[0.18em] opacity-80">What the website promises</div>
            <div className="mt-10 text-[40px] font-semibold leading-[1.02] tracking-tight md:text-[52px]">{D.gap.promise}</div>
          </div>
          <div className="rounded-3xl bg-card p-8">
            <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-dim">What a newcomer meets</div>
            <ol className="mt-5 space-y-4">
              {D.gap.meets.map((m, i) => (
                <motion.li key={m} initial={{ opacity: 0, x: 20 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.15 }} className="flex gap-4 text-[17px] leading-snug">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-bad/15 font-mono text-[12px] text-[#b8302a]">{i + 1}</span>{m}
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

// ── 01 · Research ─────────────────────────────────────────────
function Method() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Wrap>
      <Head label="Method" title="Five days of desk research before drawing a screen" intro="No user access yet, so every finding here is a hypothesis to test later. That's what Part B is for." />
      <div ref={ref} className="relative grid gap-3 md:grid-cols-5">
        <motion.span className="absolute left-0 top-[22px] hidden h-px origin-left bg-amber md:block" style={{ width: "100%" }} initial={{ scaleX: 0 }} animate={seen ? { scaleX: 1 } : {}} transition={{ duration: 1 }} />
        {D.method.map((m, i) => (
          <motion.div key={m.t} initial={{ opacity: 0, y: 20 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.12 }} className="relative">
            <span className="relative z-10 grid size-11 place-items-center rounded-full bg-amber font-mono text-[13px] text-white">{i + 1}</span>
            <div className="mt-4 text-[18px] font-semibold leading-tight">{m.t}</div>
            <div className="mt-1 font-mono text-[12px] text-accent">{m.d}</div>
            <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{m.x}</p>
          </motion.div>
        ))}
      </div>
    </Wrap>
  );
}

function Sources() {
  const [i, setI] = useState(0);
  const s = D.sources[i];
  return (
    <section className="tone-dark py-6 md:py-10">
      <Wrap>
        <Head label="Community research" title="Where people actually talk about Flotilla" intro="Almost nowhere outside Nostr. That silence is itself the finding." />
        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-2">
            {D.sources.map((x, k) => (
              <button key={x.name} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className={`rounded-2xl px-5 py-4 text-left transition ${k === i ? "bg-amber text-white" : "bg-card hover:bg-paper"}`}>
                <div className="text-[17px] font-semibold">{x.name}</div>
                <div className={`text-[13.5px] ${k === i ? "text-white/75" : "text-dim"}`}>{x.what}</div>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }} className="flex flex-col justify-between rounded-3xl bg-card p-8">
              <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">What I found · {s.name}</div>
              <p className="mt-6 text-[24px] font-medium leading-snug md:text-[28px]">{s.found}</p>
              <div className="mt-8 font-mono text-[12px] text-dim">{i + 1} / {D.sources.length}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Wrap>
    </section>
  );
}

function Swot() {
  const q = [
    { k: "s", t: "Strengths", tone: "bg-good/12" },
    { k: "w", t: "Weaknesses", tone: "bg-bad/10" },
    { k: "o", t: "Opportunities", tone: "bg-amber/10" },
    { k: "t", t: "Threats", tone: "bg-paper" },
  ] as const;
  return (
    <Wrap>
      <Head label="Product analysis" title="Strong values, a high wall" />
      <div className="grid gap-3 md:grid-cols-2">
        {q.map((x) => (
          <div key={x.k} className={`rounded-3xl p-7 ${x.tone}`}>
            <div className="text-[20px] font-semibold">{x.t}</div>
            <ul className="mt-4 space-y-2.5">{D.swot[x.k].map((l) => <li key={l} className="flex gap-3 text-[15.5px] leading-snug text-mute"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink/40" />{l}</li>)}</ul>
          </div>
        ))}
      </div>
    </Wrap>
  );
}

function Audiences() {
  return (
    <section className="grid-bg">
      <Wrap>
        <Head label="Who walks through the door" title="Four audiences, one front door" intro="Each arrives with different needs and breaks at a different point. The meetup organizer is the primary target: the largest group not yet inside the ecosystem, with the problem Flotilla solves but not the knowledge it assumes." />
        <div className="grid gap-3 md:grid-cols-4">
          {D.audiences.map((a) => (
            <div key={a.name} className={`flex flex-col rounded-3xl p-6 ${a.primary ? "bg-amber text-white" : "bg-card"}`}>
              <div className={`font-mono text-[11.5px] uppercase tracking-[0.16em] ${a.primary ? "text-white/80" : "text-accent"}`}>{a.priority}</div>
              <div className="mt-4 text-[20px] font-semibold leading-tight">{a.name}</div>
              <p className={`mt-2 text-[14.5px] leading-relaxed ${a.primary ? "text-white/85" : "text-mute"}`}>{a.line}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1fr_1.1fr]">
          {D.personas.map((p) => (
            <div key={p.name} className="rounded-3xl bg-card p-7">
              <div className="text-[28px] font-semibold tracking-tight">{p.name}</div>
              <div className="text-[14px] text-accent">{p.role}</div>
              <ul className="mt-4 space-y-1.5">{p.facts.map((f) => <li key={f} className="text-[14.5px] text-mute">· {f}</li>)}</ul>
              <div className="mt-5 text-[12px] uppercase tracking-[0.14em] text-dim">Needs from Flotilla</div>
              <ul className="mt-2 space-y-1.5">{p.needs.map((f) => <li key={f} className="flex gap-2 text-[14.5px]"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{f}</li>)}</ul>
            </div>
          ))}
          <Zoom src={D.page("rs-18")} alt="Persona slide: Vijay and Aditi" className="self-start" />
        </div>
      </Wrap>
    </section>
  );
}

function Hypotheses() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Wrap>
      <Head label="Insight synthesis" title="Six hypotheses to test, not conclusions" intro="Desk research can only point. Each of these becomes a question in the protocol." />
      <div className="grid gap-3 md:grid-cols-3">
        {D.hypotheses.map((h, i) => (
          <motion.button key={h.h} type="button" onClick={() => setOpen(open === i ? null : i)} onMouseEnter={() => setOpen(i)} layout
            className={`note-paper rounded-2xl p-6 text-left shadow-[0_18px_30px_-20px_rgba(0,0,0,.4)] ${open === i ? "bg-amber text-white" : "note-light bg-[#e9e5ff] text-ink"}`}
            style={{ rotate: `${[-1.2, 0.8, -0.4, 1, -0.8, 0.5][i]}deg` }}>
            <div className={`font-mono text-[12px] ${open === i ? "text-white/80" : "text-accent"}`}>H{i + 1}</div>
            <div className="mt-2 text-[19px] font-semibold leading-tight">{h.h}</div>
            <motion.p initial={false} animate={{ opacity: open === i ? 1 : 0.0, height: open === i ? "auto" : 0 }} className="overflow-hidden pt-2 text-[14.5px] leading-relaxed text-white/90">{h.t}</motion.p>
          </motion.button>
        ))}
      </div>
      <p className="mt-8 max-w-3xl rounded-2xl border border-line bg-white p-5 text-[15px] leading-relaxed text-mute">
        <b className="text-ink">Limitation.</b> Every pilot organizer found Flotilla through Nostr, so interviews will say what Nostr-native builders think, not whether Flotilla works for the wider organizer market.
      </p>
    </Wrap>
  );
}

// ── 02 · Audit ────────────────────────────────────────────────
const SEV = {
  critical: { c: "bg-bad", t: "Critical", txt: "text-[#b8302a]", soft: "bg-bad/12" },
  major: { c: "bg-[#f0a43a]", t: "Major", txt: "text-[#9a5b00]", soft: "bg-[#f0a43a]/15" },
  good: { c: "bg-good", t: "Good", txt: "text-[#127a44]", soft: "bg-good/15" },
} as const;

function AuditExplorer() {
  const [flow, setFlow] = useState<"A" | "B">("A");
  const [i, setI] = useState(0);
  const list = flow === "A" ? D.flowA : D.flowB;
  const s = list[i];
  const sev = SEV[s.sev];
  return (
    <section className="tone-dark py-6 md:py-10">
      <Wrap>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Head label="Screen by screen" title="Where the live app loses people" intro="Pick a flow, then a screen. Real screenshots from Android v1.6.4." />
          <div className="mb-10 inline-flex shrink-0 rounded-full bg-card p-1">
            {(["A", "B"] as const).map((f) => (
              <button key={f} onClick={() => { setFlow(f); setI(0); }} className={`rounded-full px-5 py-2.5 text-[14.5px] transition ${flow === f ? "bg-amber text-white" : "text-mute hover:text-ink"}`}>
                Flow {f} · {f === "A" ? "Onboarding" : "Join a space"}
              </button>
            ))}
          </div>
        </div>
        {/* Drop-off map */}
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-8 md:px-0">
          {list.map((x, k) => (
            <button key={x.k} onClick={() => setI(k)} className={`group relative min-w-[92px] rounded-2xl p-2 text-left transition ${k === i ? "bg-card ring-2 ring-amber" : "hover:bg-card"}`}>
              <div className="relative overflow-hidden rounded-xl">
                <img src={D.live(x.k)} alt="" className="aspect-[9/16] w-full object-cover object-top" />
                <span className={`absolute left-1.5 top-1.5 size-2.5 rounded-full ${SEV[x.sev].c}`} />
              </div>
              <div className="mt-2 font-mono text-[11px] text-dim">{x.n}</div>
              <div className="text-[12.5px] leading-tight">{x.name}</div>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={flow + i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="mt-8 grid gap-8 rounded-3xl bg-card p-6 md:grid-cols-[260px_1fr] md:p-8">
            <div className="mx-auto h-[460px]"><Phone src={D.live(s.k)} alt={`Live app: ${s.name}`} /></div>
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-[13px] font-medium ${sev.soft} ${sev.txt}`}>{sev.t}</span>
                {s.tags.map((t) => <span key={t} className="rounded-full bg-paper px-3 py-1 text-[13px] text-mute">{t}</span>)}
              </div>
              <div className="mt-4 font-mono text-[13px] text-dim">Flow {flow} · {s.n}</div>
              <h3 className="text-[30px] font-semibold tracking-tight md:text-[36px]">{s.name}</h3>
              <div className="mt-5 text-[12px] uppercase tracking-[0.14em] text-dim">{s.sev === "good" ? "What works, and what’s missing" : "What fails"}</div>
              <p className="mt-2 text-[17px] leading-relaxed">{s.fails}</p>
              <div className="mt-6 rounded-2xl bg-amber/12 p-5">
                <div className="text-[12px] uppercase tracking-[0.14em] text-accent">Recommendation</div>
                <p className="mt-2 text-[16px] leading-relaxed">{s.rec}</p>
              </div>
              <div className="mt-auto flex gap-2 pt-6">
                <button disabled={i === 0} onClick={() => setI(i - 1)} className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30"><ArrowLeft size={18} /></button>
                <button disabled={i === list.length - 1} onClick={() => setI(i + 1)} className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30"><ArrowRight size={18} /></button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Wrap>
    </section>
  );
}

function AuditSummary() {
  return (
    <>
      <Wrap>
        <Head label="Audit scorecard" title="Both flows front-load the protocol before delivering value" intro="Screen-by-screen audit of Flow A (onboarding, 8 screens) and Flow B (home to joining a space, 8 screens) against Nielsen's 10 heuristics." />
        <Score items={D.auditScore} />
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {D.diagnosis.map((d) => (
            <div key={d.t} className="rounded-3xl border border-line bg-white p-6"><div className="text-[19px] font-semibold">{d.t}</div><p className="mt-2 text-[15px] leading-relaxed text-mute">{d.d}</p></div>
          ))}
        </div>
      </Wrap>
    </>
  );
}

function Dropoff() {
  return (
    <Wrap className="!pt-0">
      <div className="rounded-3xl bg-card p-7 md:p-9">
        <div className="flex items-center gap-3"><AlertTriangle size={20} className="text-[#9a5b00]" /><div className="text-[20px] font-semibold">Where people are likely to leave</div></div>
        <p className="mt-1 text-[14px] text-dim">Predictions from the audit, not measured data. The protocol in Part B is how they get tested.</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">{D.dropoff.map((d) => <li key={d} className="rounded-2xl bg-paper p-5 text-[15.5px] leading-relaxed">{d}</li>)}</ul>
      </div>
    </Wrap>
  );
}

// ── 03 · Redesign ─────────────────────────────────────────────
function Problems() {
  return (
    <Wrap>
      <Head label="The problem" title="Six moments where new users lose confidence" />
      <div className="grid gap-3 md:grid-cols-3">
        {D.problems.map((p, i) => (
          <motion.div key={p.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-3xl bg-card p-6">
            <div className="font-mono text-[12px] text-accent">0{i + 1}</div>
            <div className="mt-3 text-[21px] font-semibold">{p.t}</div>
            <p className="mt-2 text-[15.5px] leading-relaxed text-mute">{p.d}</p>
          </motion.div>
        ))}
      </div>
    </Wrap>
  );
}

function Journey() {
  const [i, setI] = useState(1);
  const W = 1000, H = 160, pts = D.journey.map((j, k) => [80 + k * 210, H - 30 - (j.mood - 1) * 50] as const);
  const d = pts.map((p, k) => (k ? `L${p[0]},${p[1]}` : `M${p[0]},${p[1]}`)).join(" ");
  const s = D.journey[i];
  return (
    <section className="grid-bg">
      <Wrap>
        <Head label="User journey" title="Confidence drops while people learn about keys and fill in their profile" intro="For each stage: what the user does, what hurts and what the redesign does about it." />
        <div className="rounded-3xl bg-white p-4 md:p-8">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
            <motion.path d={d} fill="none" stroke="var(--color-amber)" strokeWidth={3} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
            {pts.map((p, k) => (
              <g key={k} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className="cursor-pointer">
                <circle cx={p[0]} cy={p[1]} r={k === i ? 14 : 9} fill={k === i ? "var(--color-amber)" : "#fff"} stroke="var(--color-amber)" strokeWidth={3} />
              </g>
            ))}
          </svg>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {D.journey.map((j, k) => (
              <button key={j.stage} onClick={() => setI(k)} className={`rounded-xl px-2 py-2 text-center text-[13px] leading-tight md:text-[14.5px] ${k === i ? "bg-amber text-white" : "text-mute hover:bg-paper"}`}>{j.stage}</button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl bg-bad/10 p-5"><div className="text-[12px] uppercase tracking-[0.14em] text-[#b8302a]">Pain point</div><p className="mt-2 text-[18px]">{s.pain}</p></div>
              <div className="rounded-2xl bg-good/12 p-5"><div className="text-[12px] uppercase tracking-[0.14em] text-[#127a44]">Redesign</div><p className="mt-2 text-[18px]">{s.fix}</p></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Wrap>
    </section>
  );
}

function Process() {
  return (
    <Wrap>
      <Head label="Interface & flow" title="Flows first, then paper, then pixels" intro="Every decision point from Welcome to Inside Space was mapped, including what happens when keys aren't downloaded, a username is invalid or an invite link fails. Then fifteen screens on paper before opening a design tool." />
      <div className="grid gap-4">
        <Zoom src={D.page("rd-10")} alt="User flow from Welcome to Inside Space with failure branches" />
        <div className="grid gap-4 md:grid-cols-2">
          <Zoom src={D.page("rd-11")} alt="Paper wireframes" />
          <Zoom src={D.page("rd-12")} alt="High-fidelity screens from start to end" />
        </div>
      </div>
    </Wrap>
  );
}

function Rules() {
  const [i, setI] = useState(0);
  const r = D.rules[i];
  return (
    <section className="tone-dark py-6 md:py-10">
      <Wrap>
        <Head label="Principles" title="Five rules for every screen" intro="Each one comes from an audit finding, not from taste. Pick a rule to see where it shows up." />
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-2">
            {D.rules.map((x, k) => (
              <button key={x.t} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className={`flex gap-4 rounded-2xl p-5 text-left transition ${k === i ? "bg-card" : "hover:bg-card/60"}`}>
                <span className={`font-mono text-[13px] ${k === i ? "text-accent" : "text-dim"}`}>0{k + 1}</span>
                <div>
                  <div className={`text-[20px] font-semibold ${k === i ? "" : "text-mute"}`}>{x.t}</div>
                  <motion.p initial={false} animate={{ height: k === i ? "auto" : 0, opacity: k === i ? 1 : 0 }} className="overflow-hidden pt-1 text-[15.5px] leading-relaxed text-mute">{x.d}</motion.p>
                </div>
              </button>
            ))}
          </div>
          <div className="mx-auto h-[520px]">
            <AnimatePresence mode="wait">
              <motion.img key={r.screen} src={D.redesign(r.screen)} alt={`Redesign: ${r.t}`} initial={{ opacity: 0, y: 20, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -10 }} className="h-full w-auto object-contain" />
            </AnimatePresence>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

function Features() {
  return (
    <Wrap>
      <Head label="What changed" title="The small patterns that do the work" />
      <div className="grid gap-3 md:grid-cols-4">
        {D.features.map((f) => (
          <div key={f.t} className="rounded-3xl bg-card p-6"><div className="text-[18px] font-semibold leading-tight">{f.t}</div><p className="mt-2 text-[14.5px] leading-relaxed text-mute">{f.d}</p></div>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-3xl"><Zoom src={D.page("rd-21")} alt="Unique features slide from the UI/UX deck" /></div>
    </Wrap>
  );
}

function Edges() {
  const [i, setI] = useState(0);
  const e = D.edges[i];
  return (
    <section className="grid-bg">
      <Wrap>
        <Head label="Edge cases" title="Every failure has a way back" intro="Nobody should get stuck halfway: each failure says what happened, then offers a retry and a way out." />
        <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-2">
            {D.edges.map((x, k) => (
              <button key={x.name} onClick={() => setI(k)} className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left transition ${k === i ? "bg-ink text-white" : "bg-white hover:bg-paper"}`}>
                <AlertTriangle size={17} className={k === i ? "text-[#ff8b80]" : "text-bad"} /><span className="text-[16.5px]">{x.name}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="rounded-3xl bg-white p-7 shadow-[0_30px_60px_-35px_rgba(0,0,0,.35)]">
                <div className="flex items-center gap-2 text-[#b8302a]"><AlertTriangle size={18} /><span className="text-[17px] font-semibold">{e.name}</span></div>
                <p className="mt-3 text-[17px] leading-relaxed text-mute">{e.msg}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full bg-amber px-5 py-2.5 text-[15px] font-medium text-white">{e.act}</span>
                  <span className="rounded-full border border-line px-5 py-2.5 text-[15px]">{e.back}</span>
                </div>
              </motion.div>
            </AnimatePresence>
            <Zoom src={D.page("rd-23")} alt="Edge cases and how they're managed" />
          </div>
        </div>
      </Wrap>
    </section>
  );
}

// ── 04 · Compare ──────────────────────────────────────────────
const STATUS = {
  solved: { t: "Fully solved", c: "bg-good/15 text-[#127a44]" },
  mostly: { t: "Mostly solved", c: "bg-good/10 text-[#127a44]" },
  improved: { t: "Improved", c: "bg-amber/15 text-accent" },
  partial: { t: "Partly solved", c: "bg-[#f0a43a]/18 text-[#9a5b00]" },
} as const;

function BeforeAfter({ a, b }: { a: string; b: string }) {
  const [x, setX] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const move = (cx: number) => { const r = ref.current!.getBoundingClientRect(); setX(Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100))); };
  return (
    <div ref={ref} className="relative mx-auto aspect-[9/17] h-[520px] max-w-full touch-none select-none overflow-hidden rounded-[26px] bg-black"
      onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); move(e.clientX); }} onPointerMove={(e) => e.buttons && move(e.clientX)}>
      <img src={b} alt="Redesign" className="absolute inset-0 size-full object-contain" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
        <img src={a} alt="Live app" className="absolute inset-0 size-full bg-black object-contain" draggable={false} />
      </div>
      <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${x}%` }}>
        <span className="absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg"><ChevronLeft size={14} /><ChevronRight size={14} className="-ml-1.5" /></span>
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[12px] text-white">Live app</span>
      <span className="absolute right-3 top-3 rounded-full bg-amber px-3 py-1 text-[12px] text-white">Redesign</span>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Compare live app and redesign" className="absolute inset-x-0 bottom-0 opacity-0" />
    </div>
  );
}

function Compare() {
  const [i, setI] = useState(1);
  const c = D.compare[i];
  const st = STATUS[c.status];
  return (
    <>
      <Wrap>
        <Head label="Comparative analysis" title="Did the redesign fix what the audit found?" intro="I checked the redesign against the 15 issues from my own audit, screen by screen. It's a self-review, so the remaining gaps are listed as plainly as the wins." />
        <Score items={D.compareScore} />
      </Wrap>
      <section className="tone-dark py-6 md:py-10">
        <Wrap>
          <Head label="Drag to compare" title="Live app vs redesign" />
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-3">
            {D.compare.map((x, k) => (
              <button key={k} onClick={() => setI(k)} className={`shrink-0 rounded-full px-4 py-2 text-[13.5px] transition ${k === i ? "bg-amber text-white" : "bg-card text-mute hover:text-ink"}`}>
                {x.flow}{x.n.slice(1)} · {x.name}
              </button>
            ))}
          </div>
          <div className="mt-6 grid items-start gap-8 md:grid-cols-[auto_1fr]">
            <BeforeAfter key={i} a={D.live(c.live)} b={D.redesign(c.next)} />
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col">
                <div className="flex items-center gap-3"><span className={`rounded-full px-3 py-1 text-[13px] font-medium ${st.c}`}>{st.t}</span><span className="font-mono text-[13px] text-dim">Flow {c.flow} · {c.n}</span></div>
                <h3 className="mt-3 text-[32px] font-semibold tracking-tight md:text-[40px]">{c.name}</h3>
                <div className="mt-6 grid gap-3">
                  <div className="rounded-2xl bg-card p-5"><div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#ff8b80]"><X size={14} /> Live app</div><p className="mt-2 text-[16.5px] leading-relaxed">{c.was}</p></div>
                  <div className="rounded-2xl bg-card p-5"><div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#6ee0a0]"><Check size={14} /> Redesign</div><p className="mt-2 text-[16.5px] leading-relaxed">{c.now}</p></div>
                  {c.verdict && <p className="rounded-2xl border border-line p-5 text-[16px] leading-relaxed text-mute"><b className="text-ink">Verdict.</b> {c.verdict}</p>}
                </div>
                <div className="mt-6 flex gap-2">
                  <button disabled={i === 0} onClick={() => setI(i - 1)} className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30"><ArrowLeft size={18} /></button>
                  <button disabled={i === D.compare.length - 1} onClick={() => setI(i + 1)} className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30"><ArrowRight size={18} /></button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Wrap>
      </section>
      <Wrap>
        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
          <div><Head label="Honest gaps" title="What still needs work" /></div>
          <ul className="space-y-3">{D.stillOpen.map((s, k) => <li key={s} className="flex gap-4 rounded-2xl bg-card p-5 text-[16.5px]"><span className="font-mono text-[13px] text-accent">0{k + 1}</span>{s}</li>)}</ul>
        </div>
      </Wrap>
    </>
  );
}

// ── 05 · Protocol ─────────────────────────────────────────────
function Protocol() {
  const [b, setB] = useState(2);
  const blk = D.blocks[b];
  const total = D.session.reduce((a, x) => a + x.m, 0);
  return (
    <>
      <Wrap>
        <Head label="Why a protocol" title="Before redesigning further, find out who it's really for" intro="A research protocol fixes how every interview and usability test runs before the first session: everyone gets the same experience, facilitator bias is kept out, and the founder signs it off before anything runs." />
        <div className="grid gap-3 md:grid-cols-2">
          {D.answers.map((a, k) => (
            <div key={a.t} className={`rounded-3xl p-7 ${k ? "bg-ink text-white" : "bg-amber text-white"}`}><div className="text-[24px] font-semibold">{a.t}</div><p className="mt-2 text-[16px] leading-relaxed text-white/85">{a.d}</p></div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_1fr_0.9fr]">
          <div className="rounded-3xl bg-good/10 p-6"><div className="text-[18px] font-semibold">Who takes part</div><ul className="mt-3 space-y-2">{D.criteria.in.map((x) => <li key={x} className="flex gap-2 text-[15px]"><Check size={16} className="mt-0.5 shrink-0 text-[#127a44]" />{x}</li>)}</ul></div>
          <div className="rounded-3xl bg-bad/8 p-6"><div className="text-[18px] font-semibold">Who doesn&apos;t</div><ul className="mt-3 space-y-2">{D.criteria.out.map((x) => <li key={x} className="flex gap-2 text-[15px]"><X size={16} className="mt-0.5 shrink-0 text-[#b8302a]" />{x}</li>)}</ul></div>
          <div className="rounded-3xl bg-card p-6"><div className="text-[18px] font-semibold">Who to talk to first</div><ol className="mt-3 space-y-3">{D.criteria.priority.map((x, k) => <li key={x.t}><div className="font-mono text-[12px] text-accent">{k + 1} · {x.t}</div><div className="text-[15px]">{x.d}</div></li>)}</ol><p className="mt-4 text-[13.5px] text-dim">The best experts are often the least visible.</p></div>
        </div>
      </Wrap>

      <section className="tone-dark py-6 md:py-10">
        <Wrap>
          <Head label="Session structure" title="One hour, the same for every participant" />
          <div className="flex h-16 overflow-hidden rounded-2xl">
            {D.session.map((s, k) => (
              <motion.div key={s.t} initial={{ flexGrow: 0 }} whileInView={{ flexGrow: s.m }} viewport={{ once: true }} transition={{ duration: 0.8, delay: k * 0.1 }} style={{ flexBasis: 0 }}
                className={`flex items-center justify-center overflow-hidden whitespace-nowrap px-2 text-[13px] font-medium ${["bg-paper", "bg-amber text-white", "bg-[#a99cff] text-ink", "bg-paper"][k]}`}>{s.m} min</motion.div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-4">{D.session.map((s) => <div key={s.t}><div className="text-[16px] font-semibold">{s.t}</div><div className="text-[14px] text-mute">{s.d}</div></div>)}</div>
          <p className="mt-3 font-mono text-[12px] text-dim">{total} minutes in total · interview and test together take 50</p>

          <div className="mt-16"><Head label="Part A · Interview" title="Six blocks. Block 3 is never cut." intro="Questions are a guide, not a script. If a session runs over, time comes out of blocks 4 or 6." /></div>
          <div className="grid gap-6 md:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col gap-2">
              {D.blocks.map((x, k) => (
                <button key={x.t} onClick={() => setB(k)} className={`flex items-center justify-between rounded-2xl px-5 py-4 text-left transition ${k === b ? "bg-amber text-white" : "bg-card hover:bg-paper"}`}>
                  <span className="text-[16.5px] font-medium">{x.n} · {x.t}{x.core && <span className={`ml-2 rounded-full px-2 py-0.5 text-[11px] ${k === b ? "bg-white/20" : "bg-amber/15 text-accent"}`}>core</span>}</span>
                  <span className={`font-mono text-[12px] ${k === b ? "text-white/80" : "text-dim"}`}>{x.m} min</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={b} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl bg-card p-7">
                <div className="font-mono text-[12px] text-accent">Block {blk.n} of 6 · {blk.m} min</div>
                <h3 className="mt-2 text-[30px] font-semibold tracking-tight">{blk.t}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-mute">{blk.goal}</p>
                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl bg-paper p-5"><div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-accent"><Mic size={14} /> Listen for</div><ul className="mt-3 space-y-2">{blk.listen.map((l) => <li key={l} className="text-[15px] leading-snug">· {l}</li>)}</ul></div>
                  <div className="rounded-2xl bg-bad/10 p-5"><div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#ff8b80]"><AlertTriangle size={14} /> Flag if</div><ul className="mt-3 space-y-2">{blk.flag.map((l) => <li key={l} className="text-[15px] leading-snug">· {l}</li>)}</ul></div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Wrap>
      </section>

      <Wrap>
        <Head label="Part B · Usability test" title="Six tasks on the live app, observed in silence" intro="Each task has its success and failure defined before any session, plus the hypothesis it tests. Tap a card to flip it." />
        <div className="grid gap-3 md:grid-cols-3">{D.tasks.map((t, k) => <TaskCard key={t.t} t={t} k={k} />)}</div>
        <div className="mt-12 grid gap-3 md:grid-cols-4">
          {D.rulesF.map((r) => (
            <div key={r.t} className="rounded-2xl bg-ink p-5 text-white"><div className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#a99cff]">{r.t}</div><p className="mt-2 text-[14.5px] leading-relaxed text-white/85">{r.d}</p></div>
          ))}
        </div>
        <p className="mt-4 text-[15px] text-mute">If a participant asks for help: <b className="text-ink">&ldquo;What would you do if I wasn&apos;t here?&rdquo;</b></p>
      </Wrap>

      <section className="grid-bg">
        <Wrap>
          <Head label="After every session" title="Within 30 minutes, before memory fades" />
          <div className="grid gap-3 md:grid-cols-5">
            {D.after.map((a, k) => (
              <motion.div key={a.t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.08 }} className="rounded-2xl bg-white p-5">
                <div className="grid size-9 place-items-center rounded-full bg-amber font-mono text-[13px] text-white">{k + 1}</div>
                <div className="mt-3 text-[16.5px] font-semibold leading-tight">{a.t}</div>
                <div className="mt-1 text-[14px] text-mute">{a.d}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-4">
            {D.ethics.map((e) => <div key={e.t} className="rounded-2xl border border-line bg-white p-5"><div className="flex items-center gap-2 text-[16px] font-semibold"><ShieldCheck size={17} className="text-accent" />{e.t}</div><p className="mt-1.5 text-[14.5px] text-mute">{e.d}</p></div>)}
          </div>
        </Wrap>
      </section>

      <Wrap>
        <Head label="Scope" title="What this research will and won't answer" />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-3xl bg-good/10 p-7"><div className="text-[20px] font-semibold">Will answer</div><ul className="mt-3 space-y-2">{D.willWont.will.map((x) => <li key={x} className="flex gap-2 text-[15.5px]"><Check size={17} className="mt-0.5 shrink-0 text-[#127a44]" />{x}</li>)}</ul></div>
          <div className="rounded-3xl bg-paper p-7"><div className="text-[20px] font-semibold">Won&apos;t answer</div><ul className="mt-3 space-y-2">{D.willWont.wont.map((x) => <li key={x} className="flex gap-2 text-[15.5px]"><X size={17} className="mt-0.5 shrink-0 text-dim" />{x}</li>)}</ul></div>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">{D.willWont.limits.map((l) => <div key={l.t} className="rounded-2xl border border-line bg-white p-5"><div className="text-[16px] font-semibold">{l.t}</div><p className="mt-1 text-[14.5px] text-mute">{l.d}</p></div>)}</div>
      </Wrap>
    </>
  );
}

function TaskCard({ t, k }: { t: (typeof D.tasks)[number]; k: number }) {
  const [flip, setFlip] = useState(false);
  return (
    <button type="button" onClick={() => setFlip(!flip)} className="relative h-[250px] text-left [perspective:1200px]" aria-pressed={flip}>
      <motion.div className="relative size-full [transform-style:preserve-3d]" animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.5 }}>
        <div className="absolute inset-0 flex flex-col rounded-3xl bg-card p-6 [backface-visibility:hidden]">
          <div className="flex items-center justify-between font-mono text-[12px] text-accent"><span>Task {k + 1} · {t.c}</span><ListChecks size={16} /></div>
          <div className="mt-4 text-[24px] font-semibold leading-tight">{t.t}</div>
          <div className="mt-auto flex items-start gap-2 rounded-2xl bg-good/12 p-3 text-[14px]"><Clock size={15} className="mt-0.5 shrink-0 text-[#127a44]" />{t.ok}</div>
        </div>
        <div className="absolute inset-0 flex flex-col gap-3 rounded-3xl bg-ink p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div><div className="text-[11.5px] uppercase tracking-[0.14em] text-[#ff8b80]">Failure looks like</div><p className="mt-1 text-[14.5px] leading-snug text-white/90">{t.fail}</p></div>
          <div className="mt-auto rounded-2xl bg-white/10 p-3"><div className="flex items-center gap-1.5 text-[11.5px] uppercase tracking-[0.14em] text-[#a99cff]"><Eye size={13} /> Hypothesis tested</div><p className="mt-1 text-[14.5px] leading-snug">{t.hyp}</p></div>
        </div>
      </motion.div>
    </button>
  );
}

// ── 06 · Decks ────────────────────────────────────────────────
function Decks() {
  return (
    <section className="tone-dark no-paper py-6 md:py-10">
      <Wrap>
        <Head label="The work behind this page" title="Three decks, every slide" intro="Click any slide to read it full size, or open the full PDF." />
        <div className="grid gap-6 md:grid-cols-3">
          {D.decks.map((d, k) => (
            <div key={d.key} className="flex flex-col">
              <div className="relative h-[460px] overflow-hidden rounded-3xl bg-card">
                <div className={`${k % 2 ? "deck-down" : "deck-up"} flex flex-col gap-3 p-3`} style={{ animationDuration: `${d.pages.length * 4}s` }}>
                  {[...d.pages, ...d.pages].map((p, n) => (
                    <button key={n} type="button" onClick={() => openLB({ srcs: d.pages, i: n % d.pages.length })} className="block overflow-hidden rounded-lg transition hover:ring-2 hover:ring-amber">
                      <img src={p} alt="" loading="lazy" className="w-full" />
                    </button>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[var(--color-bg)] to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div><div className="text-[20px] font-semibold">{d.t}</div><div className="text-[14px] text-mute">{d.sub} · {d.pages.length} slides</div></div>
                <a href={d.pdf} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line px-4 py-2 text-[14px] hover:bg-card">PDF <ArrowUpRight size={15} /></a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {D.docs.map((d) => <a key={d.t} href={d.pdf} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 text-[15px] hover:bg-paper">{d.t} <ArrowUpRight size={15} /></a>)}
        </div>
      </Wrap>
    </section>
  );
}

function End() {
  return (
    <>
      <Wrap>
        <Head label="What comes next" title="The redesign is a direction. The sessions make it evidence." intro="None of the redesign has been tested with real users yet. The ten-week plan runs the protocol first, then turns confirmed friction into design fixes." />
        <div className="grid gap-3 md:grid-cols-4">
          {D.next.map((n, k) => (
            <div key={n.t} className="relative rounded-3xl bg-card p-6"><div className="font-mono text-[12px] text-accent">{n.t}</div><p className="mt-2 text-[16px] leading-relaxed">{n.d}</p>{k < 3 && <ArrowRight size={18} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-dim md:block" />}</div>
          ))}
        </div>
      </Wrap>
      <footer className="tone-dark no-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-8">
          <div><div className="text-[40px] font-semibold tracking-tight md:text-[56px]">Thank you.</div><p className="mt-2 text-[16px] text-mute">Heramb Bhavsar · herambbhavsar7@gmail.com</p></div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-[16px] font-medium text-white"><ArrowLeft size={18} /> All projects</Link>
        </div>
      </footer>
    </>
  );
}

// ── Page ──────────────────────────────────────────────────────
export function FlotillaView() {
  const [ch, setCh] = useState("top");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCh((e.target as HTMLElement).dataset.ch!)), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("[data-ch]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const tag = (id: string) => ({ "data-ch": id });
  return (
    <div className="flo">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 md:px-8">
          <Link href="/" className="shrink-0 text-[15px] font-semibold"><span className="text-dim">←</span> Heramb Bhavsar<span className="text-amber">.</span></Link>
          <nav className="no-scrollbar flex flex-1 justify-end gap-1 overflow-x-auto">
            {CHAPTERS.map((c) => (
              <a key={c.id} href={`#${c.id}`} onClick={go(c.id)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition ${ch === c.id ? "bg-amber text-white" : "text-mute hover:text-ink"}`}>{c.n} {c.t}</a>
            ))}
          </nav>
        </div>
        <motion.div className="h-[2px] origin-left bg-amber" style={{ scaleX: progress }} />
      </header>
      <main>
        <Cover />
        <Gap />
        <Band c={CHAPTERS[0]} />
        <div {...tag("research")}><Method /><Sources /><Swot /><Audiences /><Hypotheses /></div>
        <Band c={CHAPTERS[1]} />
        <div {...tag("audit")}><AuditSummary /><AuditExplorer /><Dropoff /></div>
        <Band c={CHAPTERS[2]} />
        <div {...tag("redesign")}><Problems /><Journey /><Process /><Rules /><Features /><Edges /></div>
        <Band c={CHAPTERS[3]} />
        <div {...tag("compare")}><Compare /></div>
        <Band c={CHAPTERS[4]} />
        <div {...tag("protocol")}><Protocol /></div>
        <Band c={CHAPTERS[5]} />
        <div {...tag("decks")}><Decks /></div>
        <End />
      </main>
      <Lightbox />
    </div>
  );
}
