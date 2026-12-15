"use client";

import { createContext, useContext } from "react";
import type { Slide } from "@/content/coinup";

export type Mode = "present" | "read";
export const ModeCtx = createContext<Mode>("read");
export const useMode = () => useContext(ModeCtx);
export const usePresent = () => useContext(ModeCtx) === "present";

/** Label + title, then a body that fills the slide. */
export function Frame({ s, children, right }: { s: Slide; children: React.ReactNode; right?: React.ReactNode }) {
  const p = usePresent();
  return (
    <div className={`@container flex w-full flex-col ${p ? "h-full px-24 pb-14 pt-14" : "mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24"}`}>
      {(s.label || s.title) && (
        <div className={`flex ${p ? "items-end justify-between" : "flex-col items-start md:flex-row md:items-end md:justify-between"} gap-6 ${p ? "mb-8 shrink-0" : "mb-10"}`}>
          <div>
            {s.label && <div className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent">{s.label}</div>}
            {s.title && <h2 className={`max-w-4xl font-semibold tracking-tight ${p ? "text-[56px] leading-[1.02]" : "text-[32px] leading-[1.05] md:text-[46px]"}`}>{s.title}</h2>}
          </div>
          {right}
        </div>
      )}
      <div className={p ? "min-h-0 flex-1" : ""}>{children}</div>
    </div>
  );
}

export const Chip = ({ children, tone = "mute", className = "" }: { children: React.ReactNode; tone?: "mute" | "good" | "bad" | "amber"; className?: string }) => {
  const c = { mute: "bg-card text-mute", good: "bg-good/15 text-[#127a44]", bad: "bg-bad/15 text-[#b8302a]", amber: "bg-amber/15 text-accent" }[tone];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] ${c} ${className}`}>{children}</span>;
};
