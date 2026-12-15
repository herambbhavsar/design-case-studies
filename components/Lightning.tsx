"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Zap, Link2, RotateCcw } from "lucide-react";

const COMPARE = {
  onchain: {
    name: "On-chain",
    icon: Link2,
    rows: [
      ["Speed", "Minutes to an hour: waits for blocks"],
      ["Fees", "Higher, rise when the network is busy"],
      ["How you pay", "To a Bitcoin address"],
      ["What can fail", "Fee too low, slow confirmation"],
    ],
    design: "Shown with ‘10–60 min’ in review. Best for large, long-term transfers.",
  },
  lightning: {
    name: "Lightning",
    icon: Zap,
    rows: [
      ["Speed", "Seconds: no waiting for blocks"],
      ["Fees", "Tiny, a few sats"],
      ["How you pay", "A payment request (invoice) that can expire"],
      ["What can fail", "No route to the recipient, recipient offline"],
    ],
    design: "Shown as ‘Instant’. The failure modes became the edge-case screens.",
  },
};

// Nodes on a small network: you → … → recipient. Two possible paths.
const N = {
  you: { x: 60, y: 150, label: "You" },
  a: { x: 230, y: 70, label: "A" },
  b: { x: 400, y: 70, label: "B" },
  c: { x: 230, y: 230, label: "C" },
  d: { x: 400, y: 230, label: "D" },
  to: { x: 570, y: 150, label: "Harsh" },
} as const;
type K = keyof typeof N;
const PATHS: K[][] = [
  ["you", "a", "b", "to"],
  ["you", "c", "d", "to"],
];
const EDGES: [K, K][] = [["you", "a"], ["a", "b"], ["b", "to"], ["you", "c"], ["c", "d"], ["d", "to"], ["a", "d"]];

export function Lightning() {
  const [mode, setMode] = useState<"onchain" | "lightning">("lightning");
  const [off, setOff] = useState<Set<K>>(new Set());
  const [run, setRun] = useState<{ path: K[] | null; result: string; tone: "good" | "bad" } | null>(null);
  const [tick, setTick] = useState(0);

  const toggle = (k: K) => {
    if (k === "you") return;
    setRun(null);
    setOff((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });
  };
  const send = () => {
    setTick((t) => t + 1);
    if (off.has("to")) return setRun({ path: null, result: "Node unavailable: the recipient is offline. Money never left your wallet.", tone: "bad" });
    const all: K[][] = [...PATHS, ["you", "a", "d", "to"]];
    const p = all.find((path) => path.every((k) => !off.has(k)));
    if (!p) return setRun({ path: null, result: "No route found: no connected path is online. Try later or switch network.", tone: "bad" });
    setRun({ path: p, result: `Paid in about a second, through ${p.slice(1, -1).join(" → ")}.`, tone: "good" });
  };
  const C = COMPARE[mode];
  const onPath = (a: K, b: K) => !!run?.path && run.path.some((k, i) => (k === a && run.path![i + 1] === b) || (k === b && run.path![i + 1] === a));

  return (
    <div className="grid h-full w-full gap-8 @4xl:grid-cols-[1fr_1.35fr]">
      {/* Compare */}
      <div className="flex flex-col rounded-3xl bg-card p-6">
        <div className="flex rounded-full bg-bg p-1">
          {(["onchain", "lightning"] as const).map((m) => {
            const Ic = COMPARE[m].icon;
            return (
              <button key={m} onClick={() => setMode(m)} className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-[15px] transition ${mode === m ? "bg-amber text-black" : "text-mute"}`}>
                <Ic size={16} />{COMPARE[m].name}
              </button>
            );
          })}
        </div>
        <motion.div key={mode} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex flex-1 flex-col">
          {C.rows.map(([a, b]) => (
            <div key={a} className="flex gap-4 border-b border-line py-3.5 text-[15px]">
              <span className="w-28 shrink-0 text-mute">{a}</span><span>{b}</span>
            </div>
          ))}
          <div className="mt-auto rounded-2xl bg-amber/15 p-4 pt-4 text-[14px] leading-snug text-[#7a4300]">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber">In the design · </span>{C.design}
          </div>
        </motion.div>
      </div>

      {/* Route */}
      <div className="flex flex-col rounded-3xl bg-card p-6">
        <div className="flex items-start justify-between gap-4">
          <p className="text-[15px] leading-snug text-mute">A Lightning payment hops through channels between nodes. <span className="text-ink">Click a node to take it offline</span>, then send.</p>
          <button onClick={() => { setOff(new Set()); setRun(null); }} aria-label="Reset network" className="shrink-0 text-mute hover:text-ink"><RotateCcw size={16} /></button>
        </div>
        <svg viewBox="0 0 630 300" className="my-2 w-full flex-1">
          {EDGES.map(([a, b]) => {
            const dead = off.has(a) || off.has(b);
            const lit = onPath(a, b);
            return (
              <g key={a + b}>
                <line x1={N[a].x} y1={N[a].y} x2={N[b].x} y2={N[b].y} stroke={dead ? "#f3c9c5" : "#d8d3c8"} strokeWidth={3} strokeDasharray={dead ? "6 6" : undefined} />
                {lit && (
                  <motion.line key={tick} x1={N[a].x} y1={N[a].y} x2={N[b].x} y2={N[b].y} stroke="#f7a00b" strokeWidth={4} strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: run!.path!.indexOf(a) * 0.3 }} />
                )}
              </g>
            );
          })}
          {(Object.keys(N) as K[]).map((k) => {
            const n = N[k];
            const dead = off.has(k);
            const end = k === "you" || k === "to";
            return (
              <g key={k} onClick={() => toggle(k)} className={k === "you" ? "" : "cursor-pointer"}>
                <circle cx={n.x} cy={n.y} r={end ? 34 : 26} fill={dead ? "#fff1ef" : end ? "#f7a00b" : "#ffffff"} stroke={dead ? "#ff5a4e" : end ? "#c06a00" : "#cfc9bd"} strokeWidth={2} />
                <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={end ? 15 : 16} fontWeight={600} fill={dead ? "#ff5a4e" : end ? "#000" : "#141414"}>{dead ? "off" : n.label}</text>
              </g>
            );
          })}
        </svg>
        <div className="flex items-center gap-4">
          <button onClick={send} className="shrink-0 rounded-full bg-amber px-5 py-3 text-[15px] font-semibold text-black">Send through the network</button>
          <div className={`text-[14px] leading-snug ${run ? (run.tone === "good" ? "text-good" : "text-bad") : "text-dim"}`}>
            {run ? run.result : "Try: take A and C offline, or the recipient."}
          </div>
        </div>
      </div>
    </div>
  );
}
