"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { slides, totalSecs } from "@/content/coinup";
import { CHANNEL, Thumb } from "./Deck";

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function Presenter() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0);
  const [run, setRun] = useState(false);
  const chan = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const c = new BroadcastChannel(CHANNEL);
    c.onmessage = (e) => { if (typeof e.data?.i === "number") setI(e.data.i); };
    c.postMessage({ ask: true });
    chan.current = c;
    return () => c.close();
  }, []);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [run]);

  const go = (n: number) => {
    const k = Math.max(0, Math.min(slides.length - 1, n));
    setI(k);
    chan.current?.postMessage({ i: k });
    if (!run) setRun(true);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(i + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(i - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const s = slides[i];
  const planned = slides.slice(0, i).reduce((a, x) => a + x.secs, 0);
  const drift = t - planned;

  return (
    <div className="grid min-h-screen grid-cols-[1.2fr_1fr] gap-6 bg-black p-6 text-ink">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="font-mono text-[44px] tabular-nums">{mmss(t)}</div>
          <div className="text-[13px] text-mute">
            planned {mmss(totalSecs)} total<br />
            <span className={drift > 30 ? "text-bad" : drift < -30 ? "text-good" : "text-mute"}>{drift >= 0 ? "+" : "−"}{mmss(Math.abs(drift))} vs plan</span>
          </div>
          <div className="ml-auto flex gap-2">
            <button onClick={() => setRun((r) => !r)} className="rounded-full bg-card p-3" aria-label={run ? "Pause timer" : "Start timer"}>{run ? <Pause size={16} /> : <Play size={16} />}</button>
            <button onClick={() => { setT(0); setRun(false); }} className="rounded-full bg-card p-3" aria-label="Reset timer"><RotateCcw size={16} /></button>
          </div>
        </div>
        <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-amber">Now · {i + 1}/{slides.length} · {s.chapter}</div>
        <div className="ring-2 ring-amber rounded-lg"><Thumb i={i} /></div>
        <div className="flex items-center gap-3">
          <button onClick={() => go(i - 1)} className="flex items-center gap-1 rounded-full bg-card px-5 py-3"><ChevronLeft size={16} /> Back</button>
          <button onClick={() => go(i + 1)} className="flex flex-1 items-center justify-center gap-1 rounded-full bg-amber px-5 py-3 font-semibold text-black">Next <ChevronRight size={16} /></button>
        </div>
        {i + 1 < slides.length && (
          <div className="flex items-center gap-4">
            <div className="w-56 shrink-0 opacity-70"><Thumb i={i + 1} /></div>
            <div className="text-[14px] text-mute">Next: <span className="text-ink">{slides[i + 1].title ?? slides[i + 1].label}</span></div>
          </div>
        )}
      </div>
      <div className="overflow-y-auto">
        <div className="text-[26px] font-semibold leading-tight">{s.title ?? s.label ?? "Cover"}</div>
        <div className="mt-1 text-[13px] text-dim">Spend about {s.secs}s here</div>
        <ul className="mt-5 space-y-4">{s.notes.map((n) => <li key={n} className="text-[19px] leading-snug">• {n}</li>)}</ul>
        {s.ask?.length ? (
          <div className="mt-8">
            <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-mute">They may ask</div>
            {s.ask.map((q) => <div key={q.q} className="mt-3 rounded-xl bg-card p-4"><div className="text-[16px] font-medium">{q.q}</div><div className="mt-1.5 text-[15px] leading-snug text-mute">{q.a}</div></div>)}
          </div>
        ) : null}
      </div>
    </div>
  );
}
