"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, AlertCircle, ChevronDown, CornerDownLeft } from "lucide-react";
import type { Slide } from "@/content/coinup";
import { project, img } from "@/content/coinup";
import { Frame, ModeCtx, usePresent } from "./frame";
import { Prototype } from "./Prototype";
import { Lightning } from "./Lightning";
import { Decisions } from "./decisions";
import { Decks } from "./Decks";
import { StickyNotes } from "./Sticky";
import { UserFlow } from "./UserFlow";
import { Fit } from "./Fit";
import { ShowcaseVideo } from "./ShowcaseVideo";
import { FlotillaSlide } from "./flotilla/slides";
import { MadSlide } from "./mad/slides";
import { ColSlide } from "./college/slides";
import { Brief, Arc, Wallets, Teardown, Scores, Tradeoff, Community, Personas, Hypotheses, Flow, Screens, Components } from "./sections";

export { ModeCtx };
export type { Mode } from "./frame";

type Of<K extends Slide["kind"]> = Extract<Slide, { kind: K }>;

export function SlideView({ s }: { s: Slide }) {
  switch (s.kind) {
    case "cover": return <Cover s={s} />;
    case "brief": return <Brief s={s} />;
    case "arc": return <Arc s={s} />;
    case "wallets": return <Wallets s={s} />;
    case "teardown": return <Teardown s={s} />;
    case "scores": return <Scores s={s} />;
    case "tradeoff": return <Tradeoff s={s} />;
    case "community": return <Community s={s} />;
    case "personas": return <Personas s={s} />;
    case "hypotheses": return <Hypotheses s={s} />;
    case "stats": return <Stats s={s} />;
    case "problems": return <Problems s={s} />;
    case "journey": return <Journey s={s} />;
    case "matrix": return <Matrix s={s} />;
    case "flow": return <UserFlow s={s} />;
    case "evolution": return <Evolution s={s} />;
    case "decisions": return <Decisions s={s} />;
    case "fit": return <Fit s={s} />;
    case "film": return (
      <div className="tone-dark no-paper w-full">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-amber">Watch first · 45 sec</div>
              <h2 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-tight md:text-[56px]">The whole project, in 45 seconds</h2>
            </div>
            <p className="max-w-sm text-[16px] leading-relaxed text-white/60">The quick version before we go step by step. Click the film to pause or play, and turn the sound on.</p>
          </div>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-[0_40px_100px_-30px_rgba(247,147,26,0.25)]">
            <ShowcaseVideo src={project.film.src} srcMobile={project.film.srcMobile} poster={project.film.poster} title="Coin Up" />
          </div>
        </div>
      </div>
    );
    case "screens": return <Screens s={s} />;
    case "components": return <Components s={s} />;
    case "decks": return <Decks s={s} />;
    case "edges": return <Edges s={s} />;
    case "prototype": return <ProtoSlide s={s} />;
    case "tech": return <Frame s={s}><div className="flex h-full flex-col gap-5"><p className="shrink-0 text-[18px] text-mute">{s.text}</p><div className="min-h-0 flex-1"><Lightning /></div></div></Frame>;
    case "cards": return <Cards s={s} />;
    case "end": return <End s={s} />;
    case "flotilla": return <FlotillaSlide s={s} />;
    case "mad": return <MadSlide s={s} />;
    case "col": return <ColSlide s={s} />;
  }
}

function Cover({ s }: { s: Of<"cover"> }) {
  const p = usePresent();
  return (
    <div className={`grain relative w-full overflow-hidden ${p ? "h-full" : ""}`}>
    <div className={`@container relative flex w-full ${p ? "h-full items-center px-24" : "mx-auto max-w-6xl px-5 pb-28 pt-12 md:px-8"}`}>
      <div className={`grid w-full items-center gap-12 ${p ? "grid-cols-[1.15fr_1fr]" : "md:grid-cols-[1.15fr_1fr]"}`}>
        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">
            <span className="size-2 rounded-full bg-amber" /> {project.title} · UX case study
          </motion.div>
          <h1 className={`font-semibold tracking-tight ${p ? "text-[78px] leading-[0.98]" : "text-[40px] leading-[1.02] md:text-[64px]"}`}>
            {s.headline.split(" ").map((w, i) => (
              <motion.span key={i} className="inline-block pr-[0.22em]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>{w}</motion.span>
            ))}
          </h1>
          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5">
            {s.meta.map((m, i) => (
              <motion.div key={m.label} className="border-t border-line pt-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.1 }}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{m.label}</dt>
                <dd className="mt-1 text-[17px]">{m.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
        <div className={`relative flex items-center justify-center ${p ? "h-[640px]" : "h-[420px] md:h-[560px]"}`}>
          {["w3/network.jpg", "w3/home.jpg", "w3/success.jpg"].map((src, i) => (
            <motion.img key={src} src={img(src)} alt=""
              className={`absolute rounded-[30px] shadow-[0_40px_100px_-30px_rgba(247,160,11,.45)] ring-1 ring-white/10 ${p ? "h-[560px]" : "h-[360px] md:h-[480px]"}`}
              initial={{ opacity: 0, y: 60, rotate: 0, x: 0 }}
              animate={{ opacity: 1, y: i === 1 ? -10 : 20, rotate: (i - 1) * 9, x: `${(i - 1) * 78}%` }}
              transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 70 }}
              style={{ zIndex: i === 1 ? 2 : 1 }} />
          ))}
        </div>
      </div>
    </div>
    {!p && (
      <button type="button" aria-label="Scroll down" onClick={() => document.getElementById("film")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-6 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full text-amber">
        <motion.span className="absolute inset-0 rounded-full ring-2 ring-amber" animate={{ scale: [1, 1.5], opacity: [0.6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} />
        <motion.span animate={{ y: [0, 5, 0], opacity: [1, 0.35, 1] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={28} strokeWidth={2.5} />
        </motion.span>
      </button>
    )}
    </div>
  );
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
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
  const p = usePresent();
  return (
    <Frame s={s}>
      {/* Subgrid: number, title, text and source sit on shared rows across all three cards */}
      <div className="grid h-full gap-x-4 @3xl:grid-cols-3">
        {s.items.map((it, n) => (
          <motion.div key={it.label} initial={{ opacity: 0, y: 30 }} viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: n * 0.15 }}
            className={`row-span-4 mb-4 grid grid-rows-subgrid rounded-3xl p-8 @3xl:mb-0 ${n === 2 ? "bg-amber text-black" : "bg-card"}`}>
            <div className={`font-semibold tracking-tight ${p ? "text-[150px] leading-none" : "text-[90px] leading-none"}`}><Count to={it.value} />%</div>
            <div className="pt-6 text-[24px] font-semibold leading-tight">{it.label}</div>
            {it.detail ? <p className={`pt-3 text-[15px] leading-relaxed ${n === 2 ? "text-black/75" : "text-mute"}`}>{it.detail}</p> : <div />}
            <div className={`mt-6 self-start border-t pt-4 ${n === 2 ? "border-black/15" : "border-line"}`}>
              <div className={`font-mono text-[10.5px] uppercase tracking-[0.18em] ${n === 2 ? "text-black/55" : "text-dim"}`}>Source{it.type ? ` · ${it.type}` : ""}</div>
              <div className={`mt-1 text-[14px] font-medium ${n === 2 ? "text-black/85" : "text-ink"}`}>{it.source}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-5 text-[13px] text-dim">{s.note ?? "Secondary research, as cited in the Week 3 deck · used to frame the problem, not as my own findings."}</p>
    </Frame>
  );
}

function Problems({ s }: { s: Of<"problems"> }) {
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col gap-6">
        <motion.p initial={{ opacity: 0 }} viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1 }} className="max-w-5xl rounded-2xl border-l-4 border-amber bg-card px-6 py-4 text-[24px] leading-snug">
          <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-amber">HMW · </span>{s.statement}
        </motion.p>
        {s.source && <p className="-mt-2 flex max-w-5xl items-start gap-2 text-[15px] leading-relaxed text-mute"><span className="mt-[7px] size-2 shrink-0 rounded-full bg-amber" />{s.source}</p>}
        <StickyNotes hint="Click a friction point for the design answer" items={s.items.map((it, n) => ({ tag: `0${n + 1} · Friction`, title: it.title, answerTag: `0${n + 1} · Design answer`, answer: it.answer }))} />
      </div>
    </Frame>
  );
}

/** Line-drawn face, like the ones on the Week 3 journey slide: mood 0 = upset, 1 = happy. */
function Face({ m, on }: { m: number; on: boolean }) {
  const curve = (m - 0.45) * 9; // mouth: frown below the middle, smile above
  return (
    <g>
      <circle r={13} fill={on ? "var(--note-a, #ffc867)" : "#f6ecdd"} stroke="#4b3527" strokeWidth={1.6} />
      <circle cx={-4.5} cy={-3} r={1.4} fill="#4b3527" /><circle cx={4.5} cy={-3} r={1.4} fill="#4b3527" />
      <path d={`M -5.5 ${5 - curve / 3} Q 0 ${5 + curve} 5.5 ${5 - curve / 3}`} fill="none" stroke="#4b3527" strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

function Journey({ s }: { s: Of<"journey"> }) {
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const n = s.stages.length;
  const W = 1000, H = 120, pad = W / n / 2;
  const pts = s.stages.map((st, k) => ({ x: pad + (k * (W - pad * 2)) / (n - 1), y: 18 + (1 - st.mood) * (H - 36) }));
  const d = pts.map((pt, k) => { if (!k) return `M ${pt.x} ${pt.y}`; const pr = pts[k - 1]; const cx = (pr.x + pt.x) / 2; return `C ${cx} ${pr.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`; }).join(" ");
  const ROWS: { k: "name" | "pain" | "fix" | "feel" | "act" | "touch"; t: string }[] = [
    { k: "name", t: "Stage" }, { k: "pain", t: "Pain points" }, { k: "fix", t: "Solution" }, { k: "feel", t: "Feelings" }, { k: "act", t: "Interaction" }, { k: "touch", t: "Touchpoint" },
  ];
  const col = (k: number) => ({ opacity: vis ? 1 : 0, y: vis ? 0 : 12, transition: { delay: 0.15 + k * 0.12 } });
  return (
    <Frame s={s}>
      <div ref={box} className="relative pt-[52px] md:pt-[88px]">
        {/* the slide's big ghost word, peeking above the table */}
        <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-0 select-none overflow-hidden whitespace-nowrap text-[84px] font-medium leading-[0.9] tracking-tight text-ink/[0.08] md:text-[150px]">User Journey</div>
        <div className="no-scrollbar relative overflow-x-auto">
          <div className="min-w-[920px] overflow-hidden rounded-[22px] border border-[#6b5545]/60 bg-[#f1f1f6]">
            {ROWS.map((r, ri) => (
              <div key={r.k} className={`grid grid-cols-[44px_repeat(5,1fr)] ${ri ? "border-t border-[#6b5545]/45" : ""}`} style={{ gridTemplateColumns: `44px repeat(${n}, 1fr)` }}>
                {/* the orange rail with rotated row labels */}
                <div className="relative flex items-center justify-center bg-gradient-to-r from-[var(--j-a,#f7a00b)] to-[var(--note-a,#ffc867)]">
                  <span className="whitespace-nowrap text-[12px] font-semibold text-[#2b1d10] [writing-mode:vertical-rl] rotate-180">{r.t}</span>
                </div>
                {r.k === "feel" ? (
                  <div className="relative col-span-full col-start-2 h-[150px]" style={{ gridColumn: `2 / span ${n}` }}>
                    <motion.svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[120px] w-full"
                      initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: vis ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }} transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }}>
                      <path d={d} fill="none" stroke="#5a3d2b" strokeWidth={1.8} vectorEffect="non-scaling-stroke" />
                    </motion.svg>
                    {pts.map((pt, k) => (
                      <motion.div key={k} className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: `${(pt.x / W) * 100}%`, top: pt.y - 14 }}
                        initial={{ scale: 0 }} animate={{ scale: vis ? 1 : 0 }} transition={{ delay: 0.7 + k * 0.2, type: "spring", stiffness: 260, damping: 16 }}>
                        <svg width={30} height={30} viewBox="-15 -15 30 30"><Face m={s.stages[k].mood} on={hover === k} /></svg>
                        <span className="mt-1 whitespace-nowrap text-[11.5px] font-medium text-[#5a3d2b]">{s.stages[k].feel}</span>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  s.stages.map((st, k) => (
                    <motion.div key={k} onMouseEnter={() => setHover(k)} onMouseLeave={() => setHover(null)} animate={col(k)}
                      className={`px-5 py-4 transition-colors ${hover === k ? "bg-[color-mix(in_srgb,var(--note-a,#ffc867)_25%,transparent)]" : ""} ${r.k === "name" ? "text-[16px] font-semibold leading-snug" : "text-[14.5px] leading-snug text-[#2a2a2a]"}`}>
                      {r.k === "touch" ? (
                        <div className="flex flex-wrap gap-1.5">{(st.touch ?? "").split(" · ").map((t) => <span key={t} className="rounded-full bg-[#141414] px-2.5 py-1 text-[11.5px] text-white">{t}</span>)}</div>
                      ) : (st[r.k] as string)}
                    </motion.div>
                  ))
                )}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-[13px] text-dim">{s.note ?? "From the Week 3 deck · hover a stage to follow it down the rows."}</p>
      </div>
    </Frame>
  );
}

function Matrix({ s }: { s: Of<"matrix"> }) {
  const [r, setR] = useState<number | null>(null);
  const tone = ["bg-card", "bg-bad/10 text-[#b8302a]", "bg-good/10 text-[#127a44]"];
  return (
    <Frame s={s}>
      <div className="flex h-full flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          {s.cols.map((c, n) => <div key={c} className="flex items-center gap-3 px-1 text-[16px] font-semibold @3xl:text-[17px]"><span className="size-3 shrink-0 rounded-full" style={{ background: ["#f7a00b", "#ff5a4e", "#3ccf7a"][n] }} />{c}</div>)}
        </div>
        <div className="flex flex-1 flex-col gap-3">
          {s.rows.map((row, n) => (
            <motion.button key={n} onMouseEnter={() => setR(n)} onMouseLeave={() => setR(null)} onClick={() => setR(n)}
              initial={{ opacity: 0, x: -30 }} viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: n * 0.15 }}
              className={`grid flex-1 grid-cols-3 gap-3 text-left transition ${r !== null && r !== n ? "opacity-25" : ""}`}>
              {row.map((cell, k) => (
                <div key={k} className={`relative flex items-center rounded-2xl p-4 text-[16px] font-medium @3xl:px-5 @3xl:py-4 @3xl:text-[18px] ${tone[k]}`}>
                  {cell}{k < 2 && <ArrowRight size={18} className="absolute -right-3.5 z-10 text-dim" />}
                </div>
              ))}
            </motion.button>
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
    <Frame s={s} right={
      <div className="flex gap-2">
        {s.tabs.map((tb, n) => <button key={tb.name} onClick={() => setI(n)} className={`rounded-full px-5 py-2.5 text-[15px] transition ${n === i ? "bg-amber text-black" : "bg-card text-mute hover:text-ink"}`}>{tb.name}</button>)}
      </div>
    }>
      <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl bg-paper p-4">
        <AnimatePresence mode="wait">
          <motion.img key={t.image} src={t.image} alt={t.name} initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            className="mx-auto h-full w-full object-contain" />
        </AnimatePresence>
      </div>
    </Frame>
  );
}

function Edges({ s }: { s: Of<"edges"> }) {
  const [i, setI] = useState(0);
  const it = s.items[i];
  return (
    <Frame s={s}>
      <div className="grid h-full gap-10 @4xl:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-2">
          {s.items.map((e, n) => (
            <button key={e.name} onClick={() => setI(n)} className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left text-[20px] transition ${n === i ? "bg-bad/15 text-ink ring-1 ring-bad/50" : "bg-card text-mute hover:text-ink"}`}>
              <AlertCircle size={20} className={n === i ? "text-bad" : "text-dim"} />{e.name}
              <span className="ml-auto font-mono text-[13px] text-dim">→ {e.back}</span>
            </button>
          ))}
        </div>
        <div className="relative mx-auto flex min-h-[330px] w-full max-w-[380px] items-end justify-center overflow-hidden rounded-[32px] bg-[#141414] ring-1 ring-white/10">
          <div className="absolute inset-x-0 top-10 text-center text-[13px] text-white/40">{s.sheet ?? "Coin Up · error sheet"}</div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ y: 260 }} animate={{ y: 0 }} exit={{ y: 260 }} transition={{ type: "spring", damping: 24 }}
              className="w-full rounded-t-[28px] bg-[#1b1b1b] p-6 pb-7 text-white">
              <div className="grid size-10 place-items-center rounded-full bg-bad/20 text-bad"><AlertCircle size={20} /></div>
              <div className="mt-3 text-[20px] font-semibold">{it.name}</div>
              <div className="mt-1.5 text-[15px] leading-relaxed text-white/70">{it.message}</div>
              <div className="mt-5 rounded-full bg-amber py-3 text-center text-[15px] font-semibold text-black">{it.action}</div>
              <div className="mt-3 flex items-center justify-center gap-2 text-[13px] text-[#7fe0a8]"><CornerDownLeft size={14} />returns to {it.back}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

function ProtoSlide({ s }: { s: Of<"prototype"> }) {
  const p = usePresent();
  const head = (
    <div>
      <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div>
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

function Cards({ s }: { s: Of<"cards"> }) {
  return (
    <Frame s={s}>
      <StickyNotes cols={s.items.length > 4 ? 3 : 4} items={s.items.map((c, n) => ({ tag: c.tag ?? String(n + 1).padStart(2, "0"), title: c.title, below: c.text }))} />
      {s.foot && <div className="mt-8 text-[14px] text-dim">{s.foot}</div>}
    </Frame>
  );
}

function End({ s }: { s: Of<"end"> }) {
  const p = usePresent();
  return (
    <div className={`w-full ${s.dark ? "bg-[#1C1C1C] text-white" : "bg-amber text-black"} ${p ? "h-full" : ""}`}>
    <div className={`@container flex w-full flex-col justify-center ${p ? "h-full px-24" : "mx-auto max-w-6xl px-5 py-28 md:px-8"}`}>
      <motion.div initial={{ opacity: 0, y: 30 }} viewport={{ once: true, amount: 0.3 }} whileInView={{ opacity: 1, y: 0 }} className={`font-semibold tracking-tight ${p ? "text-[130px] leading-none" : "text-[56px] leading-none md:text-[96px]"}`}>{s.title}</motion.div>
      <p className={`mt-6 max-w-2xl text-[22px] ${s.dark ? "text-white/65" : "text-black/70"}`}>{s.text}</p>
      <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 text-[17px]">
        <span>herambbhavsar7@gmail.com</span>
        {(s.links ?? [{ t: "LinkedIn", href: "https://www.linkedin.com/in/heramb-bhavsar" }, { t: "Behance", href: project.behance }]).map((l) => (
          <a key={l.t} className={`underline underline-offset-4 ${s.dark ? "decoration-white/40 hover:decoration-white" : "decoration-black/40 hover:decoration-black"}`} href={l.href} target="_blank">{l.t}</a>
        ))}
      </div>
    </div>
    </div>
  );
}
