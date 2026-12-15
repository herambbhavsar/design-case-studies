"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { slides, chapters } from "@/content/coinup";
import { ModeCtx, SlideView } from "./slides";

/** Chapter bands shown between sections: number, name, what happened. */
const CHAPTER: Record<string, { n: string; title: string; sub: string }> = {
  Discover: { n: "01", title: "Discover", sub: "Week 1 · Competitive benchmark of three wallets" },
  Research: { n: "02", title: "Research", sub: "Week 2 · Community research, personas, hypotheses" },
  Define: { n: "03", title: "Define", sub: "Week 3 · Framing the problem" },
  Design: { n: "04", title: "Develop & deliver", sub: "Week 3 · From task flow to UI" },
  Build: { n: "05", title: "Build", sub: "Working prototype and the technology under it" },
  Reflect: { n: "06", title: "Reflect", sub: "What I learned and what comes next" },
};

/** Sections on dark grey: the ones built around dark UI screens, spaced out for rhythm. */
/** Sections that explain through diagrams get the drafting grid. */
const GRID = new Set(["arc", "tradeoff", "scores", "journey", "matrix", "flow", "evolution", "edges", "tech"]);
const DARK = new Set(["deck-w1", "deck-w2", "deck-w3", "teardown", "scores", "stats", "decisions", "youtube"]);

function Band({ c }: { c: string }) {
  const m = CHAPTER[c];
  if (!m) return null;
  return (
    <div className="relative overflow-hidden border-y border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-end gap-6 px-5 py-16 md:px-8 md:py-24">
        <motion.span initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.6 }}
          className="text-[90px] font-semibold leading-[0.8] tracking-tight text-amber md:text-[160px]">{m.n}</motion.span>
        <div className="pb-2">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
            className="text-[34px] font-semibold leading-none tracking-tight md:text-[56px]">{m.title}</motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
            className="mt-3 text-[16px] text-mute md:text-[19px]">{m.sub}</motion.div>
        </div>
      </div>
      <motion.div className="absolute bottom-0 left-0 h-[2px] bg-amber" initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
    </div>
  );
}

export function ReadView() {
  const [ch, setCh] = useState(chapters[0]);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setCh((e.target as HTMLElement).dataset.ch!); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("[data-ch]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <ModeCtx.Provider value="read">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 md:px-8">
          <Link href="/" className="shrink-0 text-[15px] font-semibold"><span className="text-dim">←</span> Heramb Bhavsar<span className="text-amber">.</span></Link>
          <nav className="no-scrollbar flex flex-1 justify-end gap-1 overflow-x-auto">
            {chapters.filter((c) => c !== "Intro").map((c) => {
              const id = slides.find((s) => s.chapter === c)!.id;
              return (
                <a key={c} href={`#${id}`} onClick={go(`ch-${c}`)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition ${ch === c ? "bg-amber text-black" : "text-mute hover:text-ink"}`}>
                  {CHAPTER[c]?.n} {CHAPTER[c]?.title ?? c}
                </a>
              );
            })}
          </nav>
        </div>
        <motion.div className="h-[2px] origin-left bg-amber" style={{ scaleX: progress }} />
      </header>
      <main>
        {slides.map((s, i) => {
          const first = i === 0 || slides[i - 1].chapter !== s.chapter;
          return (
            <div key={s.id}>
              {first && <div id={`ch-${s.chapter}`} className="scroll-mt-14"><Band c={s.chapter} /></div>}
              <section id={s.id} data-ch={s.chapter} className={`scroll-mt-16 ${DARK.has(s.id) ? `tone-dark ${s.id.startsWith("deck-") ? "no-paper" : ""} ${s.id === "end" ? "" : "py-6 md:py-10"}` : ""} ${GRID.has(s.id) ? "grid-bg" : ""}`}>
                <SlideView s={s} />
              </section>
            </div>
          );
        })}
      </main>
    </ModeCtx.Provider>
  );
}
