"use client";
/**
 * College design projects: cover, research-habit matrix, one section per project,
 * teamwork, hackathons, presenting, skills. Minimal: thin lines, no boxes.
 */
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Maximize2 } from "lucide-react";

/** Figma mark, single colour (follows the button text). */
const Figma = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size * 1.5} viewBox="0 0 38 57" aria-hidden><path fill="currentColor" d="M19 0H9.5a9.5 9.5 0 0 0 0 19H19z"/><path fill="currentColor" d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19z"/><path fill="currentColor" d="M19 19H9.5a9.5 9.5 0 0 0 0 19H19z"/><circle fill="currentColor" cx="28.5" cy="28.5" r="9.5"/><path fill="currentColor" d="M9.5 38H19v9.5A9.5 9.5 0 1 1 9.5 38z"/></svg>
);
import Link from "next/link";
import type { Slide } from "@/content/coinup";
import * as D from "@/content/college";
import { ImageViewer } from "../ImageViewer";
import { M } from "@/content/mad";
import { Frame, usePresent } from "../frame";

type CS = Extract<Slide, { kind: "col" }>;
const OCHRE = "#C29102";
const Eyebrow = ({ children, color = OCHRE }: { children: React.ReactNode; color?: string }) => <div className="font-mono text-[11.5px] uppercase tracking-[0.18em]" style={{ color }}>{children}</div>;
function useSeen<T extends Element>(amount = 0.25) { const ref = useRef<T>(null); return [ref, useInView(ref, { amount, once: true })] as const; }

export function ColSlide({ s }: { s: CS }) {
  switch (s.part) {
    case "cover": return <Cover />;
    case "habit": return <Habit s={s} />;
    case "project": return <Project p={D.projects.find((x) => x.id === s.p)!} />;
    case "field": return <Field s={s} />;
    case "team": return <Team s={s} />;
    case "hack": return <Hack s={s} />;
    case "stage": return <Stage s={s} />;
    case "skills": return <Skills s={s} />;
    default: return null;
  }
}

// ── Cover ─────────────────────────────────────────────────────
function Cover() {
  const p = usePresent();
  return (
    <div className={`relative w-full overflow-hidden ${p ? "h-full" : ""}`}>
      <div className={`mx-auto flex max-w-6xl flex-col px-5 md:px-8 ${p ? "h-full justify-center" : "pb-24 pt-16 md:pt-28"}`}>
        <Eyebrow>B.Des · IIITDM Jabalpur · college design projects</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-[40px] font-semibold leading-[1.02] tracking-tight md:text-[clamp(44px,5.4vw,76px)]">
          {"Six projects. Every one started by talking to people.".split(" ").map((w, i) => (
            <motion.span key={i} className="inline-block pr-[0.22em]" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>{w}</motion.span>
          ))}
        </h1>
        <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-mute">A keyboard, onion farms, hostel footwear, a wall-design app, a money advisor and hospital signs: six different briefs, the same habit of user study and research first, done in teams and presented at every jury.</p>
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 border-y border-line py-10 sm:grid-cols-2 @3xl:grid-cols-6 md:grid-cols-6">
          {D.projects.map((x, k) => (
            <motion.a key={x.id} href={`#${x.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(x.id)?.scrollIntoView({ behavior: "smooth" }); }}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + k * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className={`group block ${k < 3 || D.projects.length % 3 === 0 ? "@3xl:col-span-2 md:col-span-2" : "@3xl:col-span-3 md:col-span-3"}`}>
              <div className="overflow-hidden rounded-2xl"><img src={D.C(x.thumb ?? x.board)} alt={x.title} className={`${k < 3 || D.projects.length % 3 === 0 ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[16/8]"} w-full object-cover transition duration-500 group-hover:scale-105`} /></div>
              <div className="mt-3 h-[3px] w-full rounded-full" style={{ background: x.color }} />
              <div className="mt-2 font-mono text-[12px] text-dim">{x.n}</div>
              <div className="text-[18px] font-semibold leading-snug">{x.title}</div>
            </motion.a>
          ))}
        </div>
      </div>
      {!p && (
        <button type="button" aria-label="Scroll down" onClick={() => document.getElementById("habit")?.scrollIntoView({ behavior: "smooth" })} className="mx-auto mb-6 grid size-11 place-items-center rounded-full text-ink">
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><ChevronDown size={26} /></motion.span>
        </button>
      )}
    </div>
  );
}

// ── Research habit matrix ─────────────────────────────────────
function Habit({ s }: { s: CS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [on, setOn] = useState<number | null>(null);
  return (
    <Frame s={s}>
      <div ref={ref} className="overflow-x-auto [scrollbar-width:none]">
        <table className="w-full min-w-[640px] text-[14px]">
          <thead>
            <tr className="border-b border-[#1B1A18]">
              <th className="py-2.5 pr-3 text-left font-medium text-mute">Method</th>
              {D.projects.map((p) => (
                <th key={p.id} className="px-2 py-2.5 text-center font-semibold">
                  <span className="mx-auto mb-1.5 block h-[3px] w-10 rounded-full" style={{ background: p.color }} />{p.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {D.methods.map((m, r) => (
              <tr key={m} className={`border-b border-line transition-colors ${on === r ? "bg-[#FBF8D9]" : ""}`} onMouseEnter={() => setOn(r)} onMouseLeave={() => setOn(null)}>
                <td className="py-3.5 pl-1 pr-3">{m}</td>
                {D.projects.map((p, c) => {
                  const v = D.used[p.id][r];
                  return (
                    <td key={p.id} className="px-2 py-3.5 text-center">
                      <motion.span initial={{ scale: 0 }} animate={seen ? { scale: 1 } : {}} transition={{ delay: 0.15 + r * 0.04 + c * 0.03 }}
                        className={`inline-block size-3 rounded-full ${v ? "" : "border border-[#D6CFC3]"}`} style={v ? { background: p.color === "#F4EC6B" ? "#C29102" : p.color } : undefined} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-10 border-l-2 border-[#F4EC6B] pl-4 text-[18px] font-medium leading-snug">Personas, empathy maps and secondary research came back in all six. The briefs changed; the method didn't.</p>
    </Frame>
  );
}

// ── One project ───────────────────────────────────────────────
function Project({ p }: { p: D.Project }) {
  const pr = usePresent();
  const [ref, seen] = useSeen<HTMLDivElement>(0.2);
  const [zoom, setZoom] = useState(false);
  const accentText = p.color === "#F4EC6B" ? "#C29102" : p.color;
  return (
    <div ref={ref} className="relative w-full" style={{ background: `linear-gradient(180deg, ${p.tint} 0%, transparent 70%)` }}>
      <div className={`mx-auto max-w-6xl px-5 md:px-8 ${pr ? "py-10" : "py-24 md:py-32"}`}>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="text-[56px] font-semibold leading-none tabular-nums md:text-[80px]" style={{ color: accentText }}>{p.n}</span>
          <Eyebrow color={accentText}>{p.course}</Eyebrow>
        </div>
        <h2 className="mt-4 max-w-4xl text-[32px] font-semibold leading-[1.05] tracking-tight md:text-[48px]">{p.title}</h2>
        <div className="mt-12 grid gap-12 @4xl:grid-cols-[1.15fr_0.85fr] md:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-3">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="overflow-hidden rounded-2xl">
              <button onClick={() => setZoom(true)} aria-label="Open the board full size" className="group/z relative block w-full cursor-zoom-in">
                <img src={D.C(p.board)} alt={`${p.title}: project board`} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover/z:scale-[1.02]" />
                <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-black/55 text-white opacity-0 transition group-hover/z:opacity-100"><Maximize2 size={17} /></span>
              </button>
            </motion.div>
            {zoom && <ImageViewer src={D.C(p.board)} alt={`${p.title}: project board`} onClose={() => setZoom(false)} />}
            <div className="text-[12.5px] text-dim">{p.cap ?? "Our board at the jury: empathize, research, define, ideate."}</div>
          </div>
          <div className="flex flex-col gap-5">
            <div>
              <Eyebrow color={accentText}>Problem · for {p.for.charAt(0).toLowerCase() + p.for.slice(1)}</Eyebrow>
              <p className="mt-2 text-[16.5px] font-medium leading-[1.55]">{p.problem}</p>
            </div>
            <div className="grid grid-cols-3 divide-x divide-line border-y border-line py-3.5">
              {p.stats.map((x) => (
                <div key={x.t} className="px-3 first:pl-0 last:pr-0">
                  <div className="whitespace-nowrap text-[21px] font-semibold leading-none tracking-tight">{x.v}</div>
                  <div className="mt-2 text-[12.5px] leading-snug text-mute">{x.t}</div>
                </div>
              ))}
            </div>
            <div className="text-[13.5px] text-mute">Team · {[...p.team].sort((a, b) => Number(b === "Heramb Bhavsar") - Number(a === "Heramb Bhavsar")).join(" · ")}</div>
            <div className="flex flex-wrap gap-3">
              {p.figma && (
                <a href={p.figma} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold" style={{ background: p.color, color: p.ink }}>
                  <Figma size={12} /> Open in Figma <ArrowUpRight size={16} />
                </a>
              )}
              {p.link && (p.link.href.startsWith("http") ? (
                <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#1B1A18]/25 px-4 py-2 text-[14px] font-semibold hover:bg-black/5">
                  {p.link.t} <ArrowUpRight size={16} />
                </a>
              ) : (
                <Link href={p.link.href} className="inline-flex items-center gap-2 rounded-full border border-[#1B1A18]/25 px-4 py-2 text-[14px] font-semibold hover:bg-black/5">
                  {p.link.t} <ArrowRight size={16} />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <Wall images={p.slides.map((k) => k.startsWith("bpd:") ? M("bpd/" + k.slice(4) + ".webp") : D.C(k))} />
        {/* process: a thin line with five steps */}
        <ol className="mt-16 grid grid-cols-2 gap-y-10 @3xl:grid-cols-5 md:grid-cols-5">
          {p.steps.map((st, k) => (
            <motion.li key={st.t} initial={{ opacity: 0, y: 8 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.08 }} className="relative border-t border-line pr-4 pt-4">
              <span className="absolute -top-[5px] left-0 size-2.5 rounded-full" style={{ background: accentText }} />
              <div className="text-[15px] font-semibold">{st.t}</div>
              <div className="mt-1.5 text-[14px] leading-relaxed text-mute">{st.d}</div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** The project's Figma slides as a tilted, slowly drifting wall. Edges fade to whatever is behind. */
function Wall({ images }: { images: string[] }) {
  const COLS = 12, n = images.length;
  // Each column gets its own shuffled order, checked against its neighbour so the
  // same slide never sits beside itself, and starts at a different point in its loop.
  const cols = useMemo(() => {
    let seed = n * 9301 + 49297;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const out: string[][] = [];
    for (let c = 0; c < COLS; c++) {
      let best: number[] = [], bestHits = 1e9;
      for (let t = 0; t < 40; t++) {
        const o = Array.from({ length: n }, (_, i) => i).sort(() => rnd() - 0.5);
        const prev = out[c - 1]?.map((x) => images.indexOf(x));
        let hits = 0;
        if (prev) for (let i = 0; i < n; i++) for (const d of [-1, 0, 1]) if (prev[(i + d + n) % n] === o[i]) hits++;
        if (out[c - 1] && out[c - 1].map((x) => images.indexOf(x))[n - 1] === o[0]) hits++;
        if (hits < bestHits) { best = o; bestHits = hits; }
        if (!hits) break;
      }
      out.push(best.map((i) => images[i]));
    }
    return out;
  }, [images.join("|")]);
  const fade = "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent), linear-gradient(180deg, transparent, #000 18%, #000 78%, transparent)";
  return (
    <div className="pointer-events-none relative -mx-5 mt-16 h-[52vh] min-h-[360px] overflow-hidden [contain:paint] md:-mx-8"
      style={{ maskImage: fade, WebkitMaskImage: fade, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}>
      <div className="absolute inset-0" style={{ perspective: "4000px" }}>
        <div className="absolute left-1/2 top-1/2 flex gap-2"
          style={{ width: "2900px", transform: "translate(-50%, -50%) rotateX(48deg) rotateZ(-32deg)", transformStyle: "preserve-3d" }}>
          {cols.map((col, c) => (
            <div key={c} className="relative h-[2400px] flex-1 overflow-hidden">
              <div className={`${c % 2 ? "deck-down" : "deck-up"} flex flex-col gap-2`} style={{ animationDuration: `${n * 8}s`, animationDelay: `-${((c * 0.37) % 1) * n * 8}s` }}>
                {[...col, ...col].map((src, i) => (
                  <img key={i} src={src} alt="" decoding="async" draggable={false} className="aspect-[16/10] w-full rounded-[4px] object-cover object-top shadow-[0_10px_24px_-10px_rgba(0,0,0,0.4)] ring-1 ring-black/5" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Photo grid used by team / hack / stage ────────────────────
function Photos({ items, cols = 3, tall }: { items: { k: string; t: string }[]; cols?: number; tall?: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  const [open, setOpen] = useState<{ k: string; t: string } | null>(null);
  return (
    <div ref={ref} className={`grid gap-x-6 gap-y-12 grid-cols-2 ${cols === 3 ? "@3xl:grid-cols-3 md:grid-cols-3" : "@3xl:grid-cols-2 md:grid-cols-2"}`}>
      {items.map((x, k) => (
        <motion.figure key={x.k} initial={{ opacity: 0, y: 24 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: k * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="group">
          <button onClick={() => setOpen(x)} aria-label={`Open: ${x.t}`} className="block w-full cursor-zoom-in overflow-hidden rounded-2xl"><img src={D.C(x.k)} alt={x.t} className={`w-full object-cover transition duration-500 group-hover:scale-[1.04] ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`} /></button>
          <figcaption className="mt-3 border-t border-line pt-2.5 text-[14px] leading-snug text-mute">{x.t}</figcaption>
        </motion.figure>
      ))}
      {open && <ImageViewer src={D.C(open.k)} alt={open.t} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Team({ s }: { s: CS }) {
  return (
    <Frame s={s}>
      <p className="-mt-2 mb-14 max-w-2xl text-[18px] leading-relaxed text-mute">Every board here was made by a team of three. We split the fieldwork, then sat together to map what we found, so the problem statement belonged to all of us.</p>
      <Photos items={D.team} />
    </Frame>
  );
}
function Field({ s }: { s: CS }) {
  return (
    <Frame s={s}>
      <p className="-mt-2 mb-14 max-w-2xl text-[18px] leading-relaxed text-mute">For a hospital navigation kit in Visual Ergonomics, we printed our sign boards at full size and tested them with real readers: short interviews, response-sheet surveys and three usability tests for legibility, comprehension and wayfinding.</p>
      <Photos items={D.field} />
    </Frame>
  );
}
function Hack({ s }: { s: CS }) {
  return <Frame s={s}><Photos items={D.hack} /></Frame>;
}
function Stage({ s }: { s: CS }) {
  return (
    <Frame s={s}>
      <p className="-mt-2 mb-14 max-w-2xl text-[18px] leading-relaxed text-mute">Each project ended in front of people: juries, class reviews, events. Explaining the why behind a design out loud is part of the work.</p>
      <Photos items={D.stage} />
    </Frame>
  );
}

function Skills({ s }: { s: CS }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Frame s={s}>
      <div ref={ref} className="grid gap-x-10 gap-y-12 @3xl:grid-cols-4 md:grid-cols-4">
        {D.skills.map((x, k) => (
          <motion.div key={x.t} initial={{ opacity: 0, y: 12 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: k * 0.1 }} className="border-t-2 pt-4" style={{ borderColor: D.projects[k].color === "#F4EC6B" ? "#E8D63A" : D.projects[k].color }}>
            <Check size={18} style={{ color: D.projects[k].color === "#F4EC6B" ? OCHRE : D.projects[k].color }} />
            <div className="mt-3 text-[19px] font-semibold leading-tight">{x.t}</div>
            <div className="mt-2 text-[14.5px] leading-relaxed text-mute">{x.d}</div>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

export { AnimatePresence };
