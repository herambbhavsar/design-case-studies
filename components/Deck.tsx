"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, Maximize, StickyNote, MonitorUp, X, Home } from "lucide-react";
import { useDeck } from "./deckdata";
import { ModeCtx, SlideView } from "./slides";

const W = 1600, H = 900;
export const CHANNEL = "coinup-deck";

function useFit(pad = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS(Math.min((el.clientWidth - pad) / W, (el.clientHeight - pad) / H)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [pad]);
  return { ref, s };
}

export function Stage({ i, interactive = true }: { i: number; interactive?: boolean }) {
  const { slides, chapters, home, presenter } = useDeck();
  const { ref, s } = useFit();
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-1/2 top-1/2" style={{ width: W, height: H, transform: `translate(-50%,-50%) scale(${s})`, pointerEvents: interactive ? "auto" : "none" }}>
        <div className="h-full w-full overflow-hidden bg-bg">
          <ModeCtx.Provider value="present">
            <AnimatePresence mode="wait">
              <motion.div key={i} className="h-full w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <SlideView s={slides[i]} />
              </motion.div>
            </AnimatePresence>
          </ModeCtx.Provider>
        </div>
      </div>
    </div>
  );
}

/** One full-screen scroll section holding a scaled slide. */
function Section({ i, onRef }: { i: number; onRef: (el: HTMLElement | null) => void }) {
  const { slides, chapters, home, presenter } = useDeck();
  const { ref, s } = useFit();
  return (
    <section ref={onRef} data-i={i} id={slides[i].id} className="relative h-full w-full shrink-0 snap-start snap-always">
      <div ref={ref} className="relative h-full w-full overflow-hidden">
        <div className="absolute left-1/2 top-1/2" style={{ width: W, height: H, transform: `translate(-50%,-50%) scale(${s})` }}>
          <div className="h-full w-full overflow-hidden bg-bg">
            <ModeCtx.Provider value="present"><SlideView s={slides[i]} /></ModeCtx.Provider>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A still, non-interactive small render of a slide. */
export function Thumb({ i }: { i: number }) {
  const { slides, chapters, home, presenter } = useDeck();
  const { ref, s } = useFit();
  return (
    <div ref={ref} className="relative aspect-video w-full overflow-hidden rounded-lg bg-bg">
      <div className="pointer-events-none absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${s})` }}>
        <ModeCtx.Provider value="present"><SlideView s={slides[i]} /></ModeCtx.Provider>
      </div>
    </div>
  );
}

export function Deck() {
  const { slides, chapters, home, presenter } = useDeck();
  const [i, setI] = useState(0);
  const [grid, setGrid] = useState(false);
  const [notes, setNotes] = useState(false);
  const [help, setHelp] = useState(true);
  const chan = useRef<BroadcastChannel | null>(null);

  const secs = useRef<(HTMLElement | null)[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const go = useCallback((n: number, _from?: "remote", instant?: boolean) => {
    const k = Math.max(0, Math.min(slides.length - 1, n));
    secs.current[k]?.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" });
  }, []);
  // whichever section fills most of the screen is the current slide
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const k = Number((e.target as HTMLElement).dataset.i);
        if (k === iRef.current) return;
        setI(k);
        history.replaceState(null, "", `#${slides[k].id}`);
        chan.current?.postMessage({ i: k });
      });
    }, { root: scroller.current, threshold: 0.6 });
    secs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const id = location.hash.slice(1);
    const n = slides.findIndex((s) => s.id === id);
    if (n > 0) { setI(n); requestAnimationFrame(() => go(n, "remote", true)); }
    const c = new BroadcastChannel(CHANNEL);
    c.onmessage = (e) => { if (typeof e.data?.i === "number") go(e.data.i, "remote"); if (e.data?.ask) c.postMessage({ i: iRef.current }); };
    chan.current = c;
    const t = setTimeout(() => setHelp(false), 6000);
    const onHash = () => { const m = slides.findIndex((x) => x.id === location.hash.slice(1)); if (m >= 0 && m !== iRef.current) go(m); };
    window.addEventListener("hashchange", onHash);
    return () => { c.close(); clearTimeout(t); window.removeEventListener("hashchange", onHash); };
  }, [go]);
  const iRef = useRef(i); iRef.current = i;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown" || (k === " " && t.tagName !== "BUTTON")) { e.preventDefault(); go(iRef.current + 1); }
      else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") { e.preventDefault(); go(iRef.current - 1); }
      else if (k === "Home") go(0);
      else if (k === "End") go(slides.length - 1);
      else if (k === "o" || k === "O" || k === "g") setGrid((g) => !g);
      else if (k === "n" || k === "N") setNotes((v) => !v);
      else if (k === "f" || k === "F") toggleFull();
      else if ((k === "p" || k === "P") && presenter) openPresenter(presenter);
      else if (k === "Escape") { setGrid(false); setNotes(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const s = slides[i];
  const chIdx = chapters.indexOf(s.chapter);

  return (
    <div className="fixed inset-0 flex flex-col bg-black">
      <div className="relative min-h-0 flex-1">
        <div ref={scroller} className="no-scrollbar h-full snap-y snap-mandatory overflow-y-auto overscroll-contain">
          {slides.map((_, n) => <Section key={n} i={n} onRef={(el) => { secs.current[n] = el; }} />)}
        </div>
        <AnimatePresence>
          {help && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-[13px] text-ink backdrop-blur">
              Scroll to move · O overview · N notes · P presenter window · F fullscreen
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bar */}
      <div className="flex h-12 shrink-0 items-center gap-4 border-t border-white/5 bg-[#070707] px-4 text-[13px] text-mute">
        <Link href={home} aria-label="Home" className="hover:text-ink"><Home size={16} /></Link>
        <div className="flex flex-1 items-center gap-1.5 overflow-hidden">
          {chapters.map((c, n) => {
            const first = slides.findIndex((x) => x.chapter === c);
            const count = slides.filter((x) => x.chapter === c).length;
            const pos = n === chIdx ? slides.slice(0, i + 1).filter((x) => x.chapter === c).length : n < chIdx ? count : 0;
            return (
              <button key={c} onClick={() => go(first)} className="group flex min-w-0 flex-1 flex-col gap-1 text-left" style={{ flexGrow: count }}>
                <span className={`truncate text-[11px] ${n === chIdx ? "text-ink" : "group-hover:text-ink"}`}>{c}</span>
                <span className="h-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full bg-amber transition-all" style={{ width: `${(pos / count) * 100}%` }} /></span>
              </button>
            );
          })}
        </div>
        <span className="w-14 text-right font-mono tabular-nums">{i + 1}/{slides.length}</span>
        <button aria-label="Overview" onClick={() => setGrid(true)} className="hover:text-ink"><LayoutGrid size={16} /></button>
        <button aria-label="Notes" onClick={() => setNotes((v) => !v)} className={notes ? "text-amber" : "hover:text-ink"}><StickyNote size={16} /></button>
        {presenter && <button aria-label="Presenter window" onClick={() => openPresenter(presenter)} className="hover:text-ink"><MonitorUp size={16} /></button>}
        <button aria-label="Fullscreen" onClick={toggleFull} className="hover:text-ink"><Maximize size={16} /></button>
      </div>

      {/* Notes drawer */}
      <AnimatePresence>
        {notes && (
          <motion.aside initial={{ x: 420 }} animate={{ x: 0 }} exit={{ x: 420 }} transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="absolute bottom-12 right-0 top-0 w-[400px] overflow-y-auto border-l border-white/10 bg-[#0e0e0e]/95 p-6 backdrop-blur">
            <div className="flex items-center justify-between"><span className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber">Notes · ~{s.secs}s</span><button onClick={() => setNotes(false)} aria-label="Close notes"><X size={16} /></button></div>
            <ul className="mt-4 space-y-3">{s.notes.map((n) => <li key={n} className="text-[15px] leading-snug">• {n}</li>)}</ul>
            {s.ask?.length ? (
              <div className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">They may ask</div>
                {s.ask.map((q) => <div key={q.q} className="mt-3 rounded-xl bg-card p-3"><div className="text-[14px] font-medium">{q.q}</div><div className="mt-1 text-[13px] leading-snug text-mute">{q.a}</div></div>)}
              </div>
            ) : null}
            <p className="mt-6 text-[12px] text-dim">Screen-sharing? Press P to open notes in a separate window and share only this tab.</p>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Overview */}
      <AnimatePresence>
        {grid && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 overflow-y-auto bg-black/95 p-8">
            <div className="mx-auto max-w-[1500px]">
              <div className="mb-6 flex items-center justify-between"><span className="text-[18px] font-semibold">All slides</span><button onClick={() => setGrid(false)} aria-label="Close overview"><X size={20} /></button></div>
              {chapters.map((c) => (
                <div key={c} className="mb-8">
                  <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.18em] text-amber">{c}</div>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-5">
                    {slides.map((x, n) => x.chapter !== c ? null : (
                      <button key={x.id} onClick={() => { setGrid(false); go(n, undefined, true); }} className={`text-left ${n === i ? "ring-2 ring-amber" : "ring-1 ring-white/10 hover:ring-white/30"} rounded-lg`}>
                        <Thumb i={n} />
                        <div className="px-1 py-2 text-[12px] text-mute">{n + 1}. {x.title ?? x.label ?? (x.kind === "cover" ? "Cover" : "")}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function toggleFull() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}
function openPresenter(href = "/presenter") {
  window.open(href, "coinup-presenter", "width=1100,height=760");
}
