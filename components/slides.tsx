"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, X, ArrowRight, AlertCircle, CornerDownLeft, Play } from "lucide-react";
import type { Slide, Decision } from "@/content/coinup";
import { project } from "@/content/coinup";
import { Prototype } from "./Prototype";
import { Lightning } from "./Lightning";

export type Mode = "present" | "read";
export const ModeCtx = createContext<Mode>("read");
const useMode = () => useContext(ModeCtx);

// ── Frame: label + title, then a body that fills the slide ────
function Frame({ s, children, wide }: { s: Slide; children: React.ReactNode; wide?: boolean }) {
  const mode = useMode();
  const p = mode === "present";
  return (
    <div className={`@container flex w-full flex-col ${p ? "h-full px-24 pb-16 pt-16" : "mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28"}`}>
      {(s.label || s.title) && (
        <div className={p ? "mb-10 shrink-0" : "mb-10"}>
          {s.label && <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-amber">{s.label}</div>}
          {s.title && <h2 className={`max-w-4xl font-semibold tracking-tight ${p ? "text-[60px] leading-[1.02]" : "text-[34px] leading-[1.05] md:text-[48px]"}`}>{s.title}</h2>}
        </div>
      )}
      <div className={`${p ? "min-h-0 flex-1" : ""} ${wide ? "" : ""}`}>{children}</div>
    </div>
  );
}

const Muted = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-[17px] leading-relaxed text-mute ${className}`}>{children}</p>
);

// ── Renderers ──────────────────────────────────────────────
export function SlideView({ s }: { s: Slide }) {
  switch (s.kind) {
    case "cover": return <Cover s={s} />;
    case "statement": return <Statement s={s} />;
    case "process": return <Process s={s} />;
    case "problems": return <Problems s={s} />;
    case "stats": return <Stats s={s} />;
    case "people": return <People s={s} />;
    case "journey": return <Journey s={s} />;
    case "matrix": return <Matrix s={s} />;
    case "evolution": return <Evolution s={s} />;
    case "decision": return <DecisionView s={s} d={s.d} />;
    case "prototype": return <ProtoSlide s={s} />;
    case "edges": return <Edges s={s} />;
    case "tech": return <Frame s={s}><div className="flex h-full flex-col gap-6"><Muted className="max-w-4xl shrink-0">{s.text}</Muted><div className="min-h-0 flex-1"><Lightning /></div></div></Frame>;
    case "features": return <Features s={s} />;
    case "cards": return <Cards s={s} />;
    case "end": return <End s={s} />;
  }
}

type Of<K extends Slide["kind"]> = Extract<Slide, { kind: K }>;

function ProtoSlide({ s }: { s: Of<"prototype"> }) {
  const p = useMode() === "present";
  const head = (
    <div>
      <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-amber">{s.label}</div>
      <h2 className={`font-semibold tracking-tight ${p ? "text-[52px] leading-[1.02]" : "text-[34px] leading-[1.05] md:text-[48px]"}`}>{s.title}</h2>
      <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-mute">{s.text}</p>
    </div>
  );
  return (
    <div className={`@container w-full ${p ? "h-full px-24 py-10" : "mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28"}`}>
      <Prototype header={head} />
    </div>
  );
}

function Cover({ s }: { s: Of<"cover"> }) {
  const p = useMode() === "present";
  const [play, setPlay] = useState(false);
  const v = useRef<HTMLVideoElement>(null);
  return (
    <div className={`grain @container relative flex w-full ${p ? "h-full items-center px-24" : "mx-auto max-w-6xl px-5 pb-16 pt-28 md:px-8"}`}>
      <div className={`grid w-full items-center gap-12 ${p ? "grid-cols-[1.05fr_1fr]" : "md:grid-cols-[1.05fr_1fr]"}`}>
        <div>
          <div className="mb-6 flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.2em] text-amber">
            <span className="size-2 rounded-full bg-amber" /> {project.title} · Case study
          </div>
          <h1 className={`font-semibold tracking-tight ${p ? "text-[76px] leading-[0.98]" : "text-[40px] leading-[1.02] md:text-[64px]"}`}>{s.headline}</h1>
          <p className={`mt-6 max-w-xl text-mute ${p ? "text-[21px] leading-relaxed" : "text-[18px] leading-relaxed"}`}>{s.intro}</p>
          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5">
            {s.meta.map((m) => (
              <div key={m.label} className="border-t border-line pt-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{m.label}</dt>
                <dd className="mt-1 text-[16px]">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-card ring-1 ring-line">
          <video
            ref={v}
            src={project.film.src}
            poster={project.film.poster}
            muted loop playsInline autoPlay={p} preload="metadata"
            className="h-full w-full object-cover"
            onPlay={() => setPlay(true)}
          />
          {!play && !p && (
            <button onClick={() => v.current?.play()} className="absolute inset-0 grid place-items-center bg-black/30">
              <span className="flex items-center gap-2 rounded-full bg-amber px-5 py-3 font-semibold text-black"><Play size={16} fill="black" /> Play film</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Statement({ s }: { s: Of<"statement"> }) {
  const p = useMode() === "present";
  return (
    <div className={`@container flex w-full flex-col justify-center ${p ? "h-full px-24" : "mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36"}`}>
      {s.label && <div className="mb-6 font-mono text-[13px] uppercase tracking-[0.2em] text-amber">{s.label}</div>}
      <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        className={`max-w-5xl font-semibold tracking-tight ${p ? "text-[92px] leading-[0.98]" : "text-[40px] leading-[1.02] md:text-[72px]"}`}>
        {s.text}
      </motion.p>
      {s.sub && <p className={`mt-10 max-w-3xl text-mute ${p ? "text-[24px] leading-relaxed" : "text-[19px] leading-relaxed"}`}>{s.sub}</p>}
    </div>
  );
}

function Process({ s }: { s: Of<"process"> }) {
  const [i, setI] = useState(0);
  const total = s.stages.reduce((a, b) => a + b.days, 0);
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col gap-8">
        <div className="flex gap-1.5">
          {s.stages.map((st, n) => (
            <button key={st.name} onClick={() => setI(n)} style={{ flex: st.days }}
              className={`group rounded-2xl p-4 text-left transition ${n === i ? "bg-amber text-black" : "bg-card hover:bg-line"}`}>
              <div className={`font-mono text-[12px] ${n === i ? "text-black/70" : "text-dim"}`}>{st.days} {st.days === 1 ? "day" : "days"}</div>
              <div className="mt-16 text-[19px] font-medium leading-tight">{st.name}</div>
            </button>
          ))}
        </div>
        <div className="flex items-end justify-between font-mono text-[12px] text-dim"><span>Day 1</span><span>Day {total}</span></div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-3xl">
            <div className="text-[13px] font-mono uppercase tracking-[0.18em] text-amber">Stage {i + 1} of {s.stages.length}</div>
            <div className="mt-2 text-[40px] font-semibold">{s.stages[i].name}</div>
            <p className="mt-3 text-[22px] leading-relaxed text-mute">{s.stages[i].text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

function Problems({ s }: { s: Of<"problems"> }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col gap-6">
        <Muted className="max-w-3xl">{s.intro}</Muted>
        <div className="grid flex-1 grid-cols-1 gap-3 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {s.items.map((it, n) => {
            const on = open === n;
            return (
              <button key={it.title} onClick={() => setOpen(on ? null : n)} aria-expanded={on}
                className={`relative flex min-h-[150px] flex-col overflow-hidden rounded-2xl p-5 text-left transition ${on ? "bg-amber text-black" : "bg-card hover:bg-line"}`}>
                <div className={`font-mono text-[12px] ${on ? "text-black/60" : "text-dim"}`}>0{n + 1}</div>
                <div className="mt-2 text-[19px] font-semibold leading-tight">{it.title}</div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={on ? "a" : "q"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[15px] leading-snug">
                    {on ? <><span className="font-semibold">Design answer: </span>{it.answer}</> : <span className="text-mute">{it.text}</span>}
                  </motion.div>
                </AnimatePresence>
                {!on && <ArrowRight size={16} className="absolute bottom-4 right-4 text-dim" />}
              </button>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let f = 0; const t0 = performance.now();
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 900); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) f = requestAnimationFrame(step); };
    f = requestAnimationFrame(step);
    return () => cancelAnimationFrame(f);
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

function Stats({ s }: { s: Of<"stats"> }) {
  const p = useMode() === "present";
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col">
        <div className="grid flex-1 gap-4 @3xl:grid-cols-3">
          {s.items.map((it, n) => (
            <div key={it.label} className={`flex flex-col rounded-3xl p-7 ${n === 2 ? "bg-amber text-black" : "bg-card"}`}>
              <div className={`font-semibold tracking-tight ${p ? "text-[120px] leading-none" : "text-[80px] leading-none"}`}><Count to={it.value} />%</div>
              <div className="mt-5 text-[20px] font-semibold">{it.label}</div>
              <p className={`mt-2 text-[16px] leading-snug ${n === 2 ? "text-black/75" : "text-mute"}`}>{it.text}</p>
              <div className={`mt-auto pt-5 font-mono text-[11px] ${n === 2 ? "text-black/60" : "text-dim"}`}>{it.source}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-[13px] text-dim">{s.caveat}</div>
      </div>
    </Frame>
  );
}

function People({ s }: { s: Of<"people"> }) {
  return (
    <Frame s={s}>
      <div className="grid h-full gap-6 @3xl:grid-cols-[1fr_1.3fr]">
        <div className="rounded-3xl bg-card p-7">
          <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-good">They want</div>
          <ul className="mt-5 space-y-5">
            {s.motivation.map((m) => <li key={m} className="flex gap-3 text-[19px] leading-snug"><Check className="mt-1 shrink-0 text-good" size={18} />{m}</li>)}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-bad">What hurts</div>
          {s.pains.map((pn, n) => (
            <motion.div key={pn.title} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: n * 0.12 }}
              className="flex flex-1 items-center gap-5 rounded-2xl border border-line p-5">
              <span className="text-[40px] font-semibold text-dim">{n + 1}</span>
              <div><div className="text-[20px] font-semibold">{pn.title}</div><div className="mt-1 text-[16px] text-mute">{pn.text}</div></div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function Journey({ s }: { s: Of<"journey"> }) {
  const [i, setI] = useState(1);
  const W = 1000, H = 220, pad = 70;
  const pts = s.stages.map((st, n) => ({ x: pad + (n * (W - pad * 2)) / (s.stages.length - 1), y: 30 + (1 - st.mood) * (H - 60) }));
  const d = pts.map((pt, n) => {
    if (n === 0) return `M ${pt.x} ${pt.y}`;
    const pr = pts[n - 1]; const cx = (pr.x + pt.x) / 2;
    return `C ${cx} ${pr.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }).join(" ");
  const st = s.stages[i];
  const face = (m: number) => (m < 0.3 ? "☹" : m < 0.6 ? "😐" : "☺");
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col gap-4">
        <div className="relative rounded-3xl bg-card px-2 pt-4">
          <svg viewBox={`0 0 ${W} ${H + 40}`} className="w-full">
            <text x={18} y={36} fontSize={13} fill="#5f5c56">confident</text>
            <text x={18} y={H - 14} fontSize={13} fill="#5f5c56">anxious</text>
            <motion.path d={d} fill="none" stroke="#f7a00b" strokeWidth={4} strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
            {pts.map((pt, n) => (
              <g key={n} onClick={() => setI(n)} className="cursor-pointer">
                <line x1={pt.x} x2={pt.x} y1={pt.y} y2={H + 10} stroke={n === i ? "#f7a00b" : "#262626"} strokeDasharray="4 5" />
                <circle cx={pt.x} cy={pt.y} r={n === i ? 22 : 17} fill={n === i ? "#f7a00b" : "#1f1f1f"} stroke="#f7a00b" strokeWidth={2} />
                <text x={pt.x} y={pt.y + 7} textAnchor="middle" fontSize={20} fill={n === i ? "#000" : "#f7a00b"}>{face(s.stages[n].mood)}</text>
                <text x={pt.x} y={H + 32} textAnchor="middle" fontSize={15} fontWeight={n === i ? 600 : 400} fill={n === i ? "#f4f1ea" : "#9a968e"}>{s.stages[n].name}</text>
              </g>
            ))}
          </svg>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid flex-1 gap-3 @3xl:grid-cols-3">
            {[["They’re doing", st.does, "text-mute"], ["Pain point", st.pain, "text-bad"], ["Design answer", st.fix, "text-good"]].map(([a, b, c]) => (
              <div key={a} className="rounded-2xl border border-line p-5">
                <div className={`font-mono text-[12px] uppercase tracking-[0.18em] ${c}`}>{a}</div>
                <div className="mt-2 text-[19px] leading-snug">{b}</div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

function Matrix({ s }: { s: Of<"matrix"> }) {
  const [r, setR] = useState<number | null>(null);
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col gap-3">
        <div className="grid grid-cols-1 gap-3 @3xl:grid-cols-3">
          {s.cols.map((c, n) => (
            <div key={c.title} className="px-1">
              <div className="flex items-center gap-3"><span className="size-3 rounded-full bg-amber" style={{ opacity: 1 - n * 0.28 }} /><span className="text-[22px] font-semibold">{c.title}</span></div>
              <div className="mt-1 text-[15px] text-mute">{c.text}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-3 pt-3">
          {s.rows.map((row, n) => (
            <button key={n} onMouseEnter={() => setR(n)} onMouseLeave={() => setR(null)} onFocus={() => setR(n)} onBlur={() => setR(null)} onClick={() => setR(n)}
              className={`grid flex-1 grid-cols-1 items-stretch gap-3 text-left transition @3xl:grid-cols-3 ${r !== null && r !== n ? "opacity-30" : ""}`}>
              {row.map((cell, k) => (
                <div key={k} className={`relative flex items-center rounded-2xl p-5 text-[19px] ${k === 0 ? "bg-card" : k === 1 ? "bg-bad/10 text-[#ffb4ad]" : "bg-good/10 text-[#a6efc4]"}`}>
                  {cell}
                  {k < 2 && <ArrowRight size={16} className="absolute -right-3 hidden text-dim @3xl:block" />}
                </div>
              ))}
            </button>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function Evolution({ s }: { s: Of<"evolution"> }) {
  const [i, setI] = useState(0);
  const t = s.tabs[i];
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          {s.tabs.map((tb, n) => (
            <button key={tb.name} onClick={() => setI(n)} className={`rounded-full px-5 py-2.5 text-[16px] transition ${n === i ? "bg-amber text-black" : "bg-card text-mute hover:text-ink"}`}>
              {n + 1}. {tb.name}
            </button>
          ))}
          <p className="ml-0 mt-2 w-full max-w-3xl text-[16px] text-mute @4xl:ml-4 @4xl:mt-0 @4xl:w-auto @4xl:flex-1">{t.text}</p>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl bg-paper p-4">
          <AnimatePresence mode="wait">
            <motion.img key={t.image} src={t.image} alt={t.name} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
              className="mx-auto h-full w-full object-contain" />
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

function DecisionView({ s, d }: { s: Slide; d: Decision }) {
  const [pick, setPick] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const chosen = d.options.findIndex((o) => o.chosen);
  const show = reveal ? chosen : pick;
  return (
    <Frame s={s}>
      <div className="grid h-full gap-8 @4xl:grid-cols-[1.35fr_1fr]">
        <div className="flex min-h-0 flex-col gap-3">
          <div className="text-[21px] leading-snug text-mute">{d.question}</div>
          <div className="flex flex-col gap-2.5">
            {d.options.map((o, n) => {
              const isShow = show === n;
              const good = o.chosen && (reveal || pick === n);
              const bad = !o.chosen && isShow;
              return (
                <button key={o.label} onClick={() => setPick(n)} aria-pressed={pick === n}
                  className={`rounded-2xl border p-4 text-left transition ${good ? "border-amber bg-amber/10" : bad ? "border-bad/50 bg-bad/5" : isShow ? "border-ink/40" : "border-line hover:border-dim"}`}>
                  <div className="flex items-center gap-3">
                    <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${good ? "bg-amber text-black" : bad ? "bg-bad text-black" : "bg-line"}`}>
                      {good ? <Check size={14} /> : bad ? <X size={14} /> : String.fromCharCode(65 + n)}
                    </span>
                    <span className="text-[19px] font-medium">{o.label}</span>
                    {good && <span className="ml-auto rounded-full bg-amber px-2.5 py-0.5 font-mono text-[11px] uppercase text-black">My choice</span>}
                  </div>
                  <div className="mt-1 pl-9 text-[15px] text-mute">{o.text}</div>
                  <AnimatePresence>
                    {isShow && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                        <div className={`mt-2 pl-9 text-[15px] leading-snug ${o.chosen ? "text-sun" : "text-[#ffb4ad]"}`}>{o.verdict}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
          {!reveal ? (
            <button onClick={() => setReveal(true)} className="mt-1 flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-black">
              Reveal my choice <CornerDownLeft size={15} />
            </button>
          ) : (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid gap-3 @2xl:grid-cols-[1.4fr_1fr]">
              <div className="rounded-2xl bg-card p-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber">Why</div>
                <ul className="mt-2 space-y-1.5">{d.why.map((w) => <li key={w} className="flex gap-2 text-[15px] leading-snug"><span className="text-amber">→</span>{w}</li>)}</ul>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex-1 rounded-2xl border border-line p-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Trade-off</div>
                  <div className="mt-1.5 text-[14px] leading-snug text-mute">{d.tradeoff}</div>
                </div>
                <div className="rounded-2xl border border-line p-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Evidence</div>
                  <div className="mt-1.5 text-[14px] leading-snug text-mute">{d.evidence}</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
        <div className="relative hidden min-h-0 items-center justify-center overflow-hidden rounded-3xl bg-paper p-6 @4xl:flex">
          <motion.img src={d.image} alt="" className="max-h-full max-w-full object-contain" animate={{ scale: reveal ? 1.04 : 1 }} transition={{ duration: 0.5 }} />
        </div>
        <img src={d.image} alt="" className="w-full rounded-3xl bg-paper object-contain p-4 @4xl:hidden" />
      </div>
    </Frame>
  );
}

function Edges({ s }: { s: Of<"edges"> }) {
  const [i, setI] = useState(0);
  const it = s.items[i];
  return (
    <Frame s={s}>
      <div className="grid h-full gap-8 @4xl:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-2">
          <Muted className="mb-3">{s.text}</Muted>
          {s.items.map((e, n) => (
            <button key={e.name} onClick={() => setI(n)} className={`flex items-center gap-3 rounded-2xl px-5 py-3.5 text-left text-[18px] transition ${n === i ? "bg-bad/15 text-ink ring-1 ring-bad/50" : "bg-card text-mute hover:text-ink"}`}>
              <AlertCircle size={18} className={n === i ? "text-bad" : "text-dim"} />{e.name}
              <span className="ml-auto font-mono text-[12px] text-dim">→ {e.back}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-4">
            <div className="rounded-2xl border border-line p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">When it happens</div>
              <div className="mt-1.5 text-[18px]">{it.when}</div>
            </div>
            <div className="rounded-[28px] bg-[#1b1b1b] p-6 ring-1 ring-white/10">
              <div className="grid size-11 place-items-center rounded-full bg-bad/20 text-bad"><AlertCircle size={22} /></div>
              <div className="mt-3 text-[22px] font-semibold">{it.name}</div>
              <div className="mt-2 text-[16px] leading-relaxed text-white/70">{it.message}</div>
              <div className="mt-5 rounded-xl bg-amber py-3 text-center text-[15px] font-semibold text-black">{it.action}</div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-good/10 p-4 text-[16px] text-[#a6efc4]">
              <CornerDownLeft size={18} /> Returns the user to: <span className="font-semibold">{it.back}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

function Features({ s }: { s: Of<"features"> }) {
  const [i, setI] = useState(0);
  return (
    <Frame s={s}>
      <div className="grid h-full gap-8 @4xl:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-1.5">
          {s.items.map((f, n) => (
            <button key={f.name} onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)}
              className={`rounded-2xl px-5 py-3 text-left transition ${n === i ? "bg-card" : "hover:bg-card/50"}`}>
              <div className={`text-[19px] font-medium ${n === i ? "text-amber" : ""}`}>{f.name}</div>
              {n === i && <div className="mt-1 text-[15px] text-mute">{f.text}</div>}
            </button>
          ))}
        </div>
        <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl bg-paper p-8">
          <AnimatePresence mode="wait">
            <motion.img key={s.items[i].image + i} src={s.items[i].image} alt={s.items[i].name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="max-h-full max-w-full rounded-xl object-contain" />
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

function Cards({ s }: { s: Of<"cards"> }) {
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col">
        <div className={`grid flex-1 gap-3 @2xl:grid-cols-2 ${s.items.length > 4 ? "@5xl:grid-cols-3" : ""}`}>
          {s.items.map((c, n) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: n * 0.06 }}
              className="flex flex-col rounded-2xl bg-card p-6">
              <div className="font-mono text-[12px] text-amber">0{n + 1}</div>
              <div className="mt-auto text-[23px] font-semibold leading-tight">{c.title}</div>
              <div className="mt-2 text-[17px] leading-snug text-mute">{c.text}</div>
            </motion.div>
          ))}
        </div>
        {s.foot && <div className="mt-4 text-[14px] text-dim">{s.foot}</div>}
      </div>
    </Frame>
  );
}

function End({ s }: { s: Of<"end"> }) {
  const p = useMode() === "present";
  return (
    <div className={`grain @container flex w-full flex-col justify-center ${p ? "h-full px-24" : "mx-auto max-w-6xl px-5 py-28 md:px-8"}`}>
      <div className={`font-semibold tracking-tight ${p ? "text-[120px] leading-none" : "text-[56px] leading-none md:text-[96px]"}`}>{s.title}</div>
      <p className="mt-6 max-w-2xl text-[22px] text-mute">{s.text}</p>
      <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 text-[17px]">
        <a className="underline decoration-amber underline-offset-4" href="mailto:herambbhavsar7@gmail.com">herambbhavsar7@gmail.com</a>
        <a className="underline decoration-amber underline-offset-4" href="https://www.linkedin.com/in/heramb-bhavsar" target="_blank">LinkedIn</a>
        <a className="underline decoration-amber underline-offset-4" href={project.behance} target="_blank">Behance case study</a>
      </div>
    </div>
  );
}
