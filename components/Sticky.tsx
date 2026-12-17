"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * Sticky notes, in the style of Heramb's multidisciplinary site: square, slightly
 * rotated, paper grain. The base note is dark grey. Clicking it pastes a light
 * chrome-yellow note over it, slightly lower, with the answer; click again to peel it off.
 */
const TILT = [-2.2, 1.6, -1.1, 2.0, -1.6, 1.2];

export type NoteItem = { tag: string; title: string; answerTag?: string; answer?: string; foot?: string; muted?: boolean; below?: string };

export function StickyNotes({ items, cols = 3, hint = "Click a note" }: { items: NoteItem[]; cols?: 2 | 3 | 4; hint?: string }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (k: number) => setOpen((o) => { const n = new Set(o); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const grid = { 2: "@2xl:grid-cols-2", 3: "@2xl:grid-cols-2 @5xl:grid-cols-3", 4: "@2xl:grid-cols-2 @5xl:grid-cols-4" }[cols];
  const anyAnswer = items.some((i) => i.answer);
  return (
    <div>
      {anyAnswer && (
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-dim">{hint}</span>
          <button onClick={() => setOpen(open.size ? new Set() : new Set(items.map((_, k) => k)))} className="rounded-full border border-line bg-card px-4 py-1.5 text-[13px] text-mute transition hover:text-ink">
            {open.size ? "Peel all off" : "Stick all"}
          </button>
        </div>
      )}
      <div className={`grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 ${grid}`}>
        {items.map((it, k) => (
          <Note key={it.title} it={it} k={k} on={open.has(k)} toggle={() => it.answer && toggle(k)} />
        ))}
      </div>
    </div>
  );
}

function Note({ it, k, on, toggle }: { it: NoteItem; k: number; on: boolean; toggle: () => void }) {
  const r = TILT[k % TILT.length];
  return (
    <div className={`relative mx-auto w-full max-w-[280px] ${it.answer ? "pb-[14%]" : ""}`}>
      <motion.button type="button" onClick={toggle} aria-pressed={on} aria-label={it.answer ? `${it.title}. ${on ? "Hide" : "Show"} ${it.answerTag ?? "answer"}` : it.title}
        initial={{ opacity: 0, y: 24, rotate: r }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: (k % 3) * 0.08 }}
        whileHover={{ rotate: 0, y: -4 }}
        className={`note-paper flex aspect-square w-full flex-col justify-between p-5 text-left shadow-[0_22px_34px_-20px_rgba(0,0,0,0.55)] ${it.answer ? "cursor-pointer" : "cursor-default"} ${it.muted ? "bg-[var(--note-m,#3a3a3a)] text-white/70" : "bg-[var(--note-b,#2b2b2b)] text-white"}`}
        style={{ rotate: r }}>
        <span className="font-mono text-[12px] tracking-[0.06em] text-white/55">{it.tag}</span>
        <span className="text-[19px] font-medium leading-[1.15] tracking-[-0.01em]">{it.title}</span>
      </motion.button>
      <AnimatePresence>
        {on && it.answer && (
          <motion.button type="button" onClick={toggle} aria-label={`Hide ${it.answerTag ?? "answer"}`}
            className="note-paper note-light absolute left-[9%] top-[16%] flex aspect-square w-full flex-col justify-between p-5 text-left text-[#1d1a10] shadow-[0_26px_40px_-18px_rgba(0,0,0,0.55)]"
            style={{ background: "var(--note-a, #ffc867)", transformOrigin: "50% 0%" }}
            initial={{ opacity: 0, y: -34, scale: 1.08, rotate: r + 7 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: -r * 0.8 }}
            exit={{ opacity: 0, y: -26, rotate: r + 10, scale: 1.04, transition: { duration: 0.22 } }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}>
            <span className="font-mono text-[12px] tracking-[0.06em] text-black/55">{it.answerTag ?? "Answer"}</span>
            <span className="text-[17px] font-medium leading-[1.2]">{it.answer}</span>
            {it.foot && <span className="text-[12.5px] text-black/60">{it.foot}</span>}
          </motion.button>
        )}
      </AnimatePresence>
      {it.below && <p className="mt-5 max-w-[32ch] text-[14px] leading-[1.5] text-mute">{it.below}</p>}
    </div>
  );
}
