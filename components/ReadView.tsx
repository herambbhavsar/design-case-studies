"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { slides, chapters } from "@/content/coinup";
import { ModeCtx, SlideView } from "./slides";

export function ReadView() {
  const [ch, setCh] = useState(chapters[0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setCh((e.target as HTMLElement).dataset.ch!); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("[data-ch]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <ModeCtx.Provider value="read">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 md:px-8">
          <Link href="/" className="text-[15px] font-semibold">HB<span className="text-amber">.</span></Link>
          <nav className="no-scrollbar flex flex-1 gap-1 overflow-x-auto">
            {chapters.map((c) => (
              <a key={c} href={`#${slides.find((s) => s.chapter === c)!.id}`} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition ${ch === c ? "bg-amber text-black" : "text-mute hover:text-ink"}`}>{c}</a>
            ))}
          </nav>
          <Link href="/present" className="hidden rounded-full border border-line px-4 py-1.5 text-[13px] hover:border-amber md:block">Present ▸</Link>
        </div>
      </header>
      <main>
        {slides.map((s) => (
          <section key={s.id} id={s.id} data-ch={s.chapter} className="scroll-mt-16 border-b border-line/60">
            <SlideView s={s} />
          </section>
        ))}
      </main>
    </ModeCtx.Provider>
  );
}
