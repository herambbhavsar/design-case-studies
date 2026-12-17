"use client";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { X } from "lucide-react";

type Block = { t: string; rq: string; qs: { q: string; c: string }[]; connect: string };

/** The interview guide opened inside the page: each block's questions, then what it tests and where it led. */
export function GuideViewer({ title, blocks, onClose }: { title: string; blocks: Block[]; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = o; };
  }, [onClose]);
  const n = blocks.reduce((a, b) => a + b.qs.length, 0);
  return createPortal(
    <motion.div className="fixed inset-0 z-[200] flex flex-col bg-[#111]/92 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}>
      <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-3 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0"><div className="truncate text-[16px] font-semibold">{title}</div><div className="font-mono text-[12px] text-white/55">{blocks.length} blocks · {n} questions · Esc to close</div></div>
        <button onClick={onClose} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 hover:border-white/60"><X size={20} /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-10" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto max-w-[760px] rounded-2xl bg-[#FAF8F4] px-6 py-8 text-[#1B1A18] md:px-10">
          <p className="text-[15px] leading-relaxed text-black/65">Every question asks about something that already happened, never about an idea. Participants were not told what we might build until the very end.</p>
          {blocks.map((b) => (
            <section key={b.t} className="mt-8 border-t border-black/10 pt-6">
              <div className="flex items-baseline justify-between gap-4"><h3 className="text-[20px] font-bold">{b.t}</h3><span className="shrink-0 font-mono text-[12px] text-[#C29102]">{b.rq}</span></div>
              <ol className="mt-3 divide-y divide-black/10">
                {b.qs.map((x, i) => (
                  <li key={x.q} className="flex gap-4 py-3">
                    <span className="w-5 shrink-0 font-mono text-[12px] leading-[22px] text-black/40">{String(i + 1).padStart(2, "0")}</span>
                    <div className="min-w-0"><div className="text-[15px] leading-snug">{x.q}</div>
                      <div className="mt-1.5 border-l-2 border-[#FAE01A] pl-3 text-[13.5px] leading-relaxed text-black/65"><span className="font-semibold text-[#1B1A18]">Design connect · </span>{x.c}</div></div>
                  </li>))}
              </ol>
              <div className="mt-1 border-t border-black/10 pt-3 text-[13.5px] italic leading-relaxed text-black/55">{b.connect}</div>
            </section>
          ))}
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}
