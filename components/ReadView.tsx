"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { useDeck } from "./deckdata";
import { ModeCtx, SlideView } from "./slides";

function Band({ c }: { c: string }) {
  const m = useDeck().bands[c];
  if (!m) return null;
  return (
    <div className="relative overflow-hidden border-y border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-end gap-6 px-5 py-16 md:px-8 md:py-24">
        <motion.span initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.6 }}
          className="text-[90px] font-semibold leading-[0.8] tracking-tight band-n text-amber md:text-[160px]">{m.n}</motion.span>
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
  const deck = useDeck();
  const { slides, chapters, bands: CHAPTER, dark: DARK, grid: GRID, home, className } = deck;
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
    <ModeCtx.Provider value="read"><div className={className}>
      <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 md:px-8">
          <div className="flex shrink-0 items-center gap-2 text-[15px] font-semibold">
            <Link href={home} className="hover:opacity-70">Heramb Bhavsar</Link>
            {deck.name && <><span className="text-dim">/</span><a href={`#${slides[0].id}`} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:opacity-70" style={{ color: deck.nameColor }}>{deck.name}</a></>}
          </div>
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
              <section id={s.id} data-ch={s.chapter} className={`scroll-mt-16 overflow-x-clip ${DARK.has(s.id) ? `tone-dark ${s.id === "end" ? "" : "py-6 md:py-10"}` : ""} ${GRID.has(s.id) ? "grid-bg" : ""} ${s.kind === "decks" ? "no-paper" : ""}`}>
                <SlideView s={s} />
              </section>
            </div>
          );
        })}
      </main>
    </div></ModeCtx.Provider>
  );
}
