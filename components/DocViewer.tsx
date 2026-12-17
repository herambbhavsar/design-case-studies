"use client";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { X } from "lucide-react";

/**
 * A document opened inside the page: every page as an image, scrolled top to bottom.
 * Used in place of opening a PDF in a new tab, which the artifact sandbox blocks.
 */
export function DocViewer({ title, pages, onClose, a4 = true }: { title: string; pages: string[]; onClose: () => void; a4?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = o; };
  }, [onClose]);
  return createPortal(
    <motion.div className="fixed inset-0 z-[200] flex flex-col bg-[#111]/92 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}>
      <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-3 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0"><div className="truncate text-[16px] font-semibold">{title}</div><div className="font-mono text-[12px] text-white/55">{pages.length} pages · Esc to close</div></div>
        <button onClick={onClose} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 hover:border-white/60"><X size={20} /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-10" onClick={(e) => e.stopPropagation()}>
        <div className={`mx-auto flex flex-col gap-4 ${a4 ? "max-w-[760px]" : "max-w-[1100px]"}`}>
          {pages.map((src, i) => <img key={i} src={src} alt={`${title}, page ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} className="w-full rounded-md bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)]" />)}
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}
