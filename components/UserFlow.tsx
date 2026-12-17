"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import type { Slide } from "@/content/coinup";
import { Frame } from "./frame";

/**
 * The Week 3 user flow, rebuilt from the Figma diagram: black screen nodes with their
 * options (chosen option outlined), yellow "what the user sees" states and orange
 * failure triggers, joined by grey paths. Happy path draws in step by step; each
 * scenario tab lights up its failure branch and the route back.
 */
export type N = { id: string; t: string; x: number; y: number; w: number; h: number; opts?: string[]; pick?: number; kind?: "screen" | "ui" | "fail" };
const W0 = 1240, H0 = 500;

// Positions follow the Figma diagram: main path left → right, alternatives below,
// failures above/below the screen where they happen.
const LIST: N[] = [
  { id: "home", t: "Home", x: 20, y: 160, w: 112, h: 132, opts: ["Send", "Receive", "Swap"], pick: 0 },
  { id: "net", t: "Select Network", x: 162, y: 160, w: 120, h: 132, opts: ["Lightning", "On Chain", "Liquid"], pick: 0 },
  { id: "rec", t: "Select Recipient", x: 312, y: 160, w: 124, h: 132, opts: ["Scan QR", "Select from saved", "Paste address"], pick: 0 },
  { id: "scan", t: "Scanner", x: 466, y: 104, w: 116, h: 100, opts: ["Scan", "Add from gallery"], pick: 0 },
  { id: "addr", t: "By address", x: 466, y: 250, w: 116, h: 100, opts: ["Type", "Paste address"] },
  { id: "amt", t: "Adding amount", x: 612, y: 160, w: 116, h: 100, opts: ["Dollars", "Bitcoin"], pick: 0 },
  { id: "amtU", t: "Amount in $", x: 758, y: 104, w: 104, h: 100, opts: ["Dollars", "Bitcoin"], pick: 0 },
  { id: "amtB", t: "Amount in sats", x: 758, y: 236, w: 104, h: 100, opts: ["Dollars", "Bitcoin"], pick: 1 },
  { id: "conf", t: "Confirm details", x: 884, y: 160, w: 104, h: 84, opts: ["Swipe"], pick: 0 },
  { id: "send", t: "Send payment", x: 1014, y: 160, w: 108, h: 84, opts: ["Lightning only"], pick: 0 },
  { id: "stat", t: "Payment status", x: 1146, y: 160, w: 90, h: 100, opts: ["Success", "Failed"], pick: 0 },
  { id: "eInv", t: "Show invalid invoice", x: 312, y: 96, w: 124, h: 40, kind: "ui" },
  { id: "fQr", t: "Invalid QR code", x: 466, y: 40, w: 116, h: 40, kind: "fail" },
  { id: "eAdr", t: "Show invalid address", x: 312, y: 316, w: 124, h: 40, kind: "ui" },
  { id: "fAdr", t: "Invalid address", x: 466, y: 372, w: 116, h: 40, kind: "fail" },
  { id: "eBal", t: "Show insufficient balance", x: 612, y: 92, w: 116, h: 48, kind: "ui" },
  { id: "fBal", t: "Amount > balance", x: 758, y: 40, w: 104, h: 40, kind: "fail" },
  { id: "retry", t: "Retry / reduce amount", x: 884, y: 36, w: 104, h: 48, kind: "ui" },
  { id: "fRoute", t: "No route found", x: 1014, y: 100, w: 108, h: 40, kind: "fail" },
  { id: "fNode", t: "Node unavailable", x: 1014, y: 264, w: 108, h: 40, kind: "fail" },
  { id: "later", t: "Try later / change network", x: 1014, y: 330, w: 116, h: 48, kind: "ui" },
  { id: "fCan", t: "User cancels", x: 884, y: 270, w: 104, h: 40, kind: "fail" },
  { id: "back", t: "Return home", x: 612, y: 424, w: 128, h: 40, kind: "ui" },
];
const L: Record<string, N> = Object.fromEntries(LIST.map((n) => [n.id, n]));

export const cx = (n: N) => n.x + n.w / 2, cy = (n: N) => n.y + n.h / 2;
export const R = (n: N) => n.x + n.w, B = (n: N) => n.y + n.h;
export const mid = (a: N, b: N) => (R(a) + b.x) / 2;
/** Orthogonal path from the right edge of a to the left edge of b. */
export const hv = (a: N, b: N) => `M${R(a)},${cy(a)} H${mid(a, b)} V${cy(b)} H${b.x}`;
export const vUp = (a: N, b: N) => `M${cx(a)},${a.y} V${B(b)}`;
export const vDown = (a: N, b: N) => `M${cx(a)},${B(a)} V${b.y}`;

export type E = { d: string; s: string[] };
const HAPPY = ["home", "net", "rec", "scan", "amt", "amtU", "conf", "send", "stat"];
const EDGES: E[] = [
  { d: hv(L.home, L.net), s: ["happy"] },
  { d: hv(L.net, L.rec), s: ["happy"] },
  { d: hv(L.rec, L.scan), s: ["happy", "input"] },
  { d: hv(L.rec, L.addr), s: ["alt", "input"] },
  { d: hv(L.scan, L.amt), s: ["happy"] },
  { d: hv(L.addr, L.amt), s: ["alt"] },
  { d: hv(L.amt, L.amtU), s: ["happy", "input"] },
  { d: hv(L.amt, L.amtB), s: ["alt"] },
  { d: hv(L.amtU, L.conf), s: ["happy"] },
  { d: hv(L.amtB, L.conf), s: ["alt"] },
  { d: hv(L.conf, L.send), s: ["happy", "network"] },
  { d: hv(L.send, L.stat), s: ["happy"] },
  // failures
  { d: vUp(L.rec, L.eInv), s: ["input"] },
  { d: `M${cx(L.scan)},${L.scan.y} V${B(L.fQr)}`, s: ["input"] },
  { d: `M${L.fQr.x},${cy(L.fQr)} H${cx(L.eInv)} V${L.eInv.y}`, s: ["input"] },
  { d: vDown(L.rec, L.eAdr), s: ["input"] },
  { d: `M${cx(L.addr)},${B(L.addr)} V${L.fAdr.y}`, s: ["input"] },
  { d: `M${L.fAdr.x},${cy(L.fAdr)} H${cx(L.eAdr)} V${B(L.eAdr)}`, s: ["input"] },
  { d: vUp(L.amt, L.eBal), s: ["input"] },
  { d: `M${cx(L.amtU)},${L.amtU.y} V${B(L.fBal)}`, s: ["input"] },
  { d: `M${L.fBal.x},${cy(L.fBal)} H${cx(L.eBal)} V${L.eBal.y}`, s: ["input"] },
  { d: `M${R(L.fBal)},${cy(L.fBal)} H${L.retry.x}`, s: ["input"] },
  { d: `M${cx(L.send)},${L.send.y} V${B(L.fRoute)}`, s: ["network"] },
  { d: `M${cx(L.send)},${B(L.send)} V${L.fNode.y}`, s: ["network"] },
  { d: `M${cx(L.fNode)},${B(L.fNode)} V${L.later.y}`, s: ["network"] },
  { d: `M${R(L.fRoute)},${cy(L.fRoute)} H${R(L.fRoute) + 8} V${cy(L.later)} H${R(L.later)}`, s: ["network"] },
  { d: `M${L.later.x},${cy(L.later) + 12} H${cx(L.home) + 14} V${B(L.home)}`, s: ["network"] },
  { d: vDown(L.conf, L.fCan), s: ["cancel"] },
  { d: `M${cx(L.fCan)},${B(L.fCan)} V${cy(L.back)} H${R(L.back)}`, s: ["cancel"] },
  { d: `M${L.back.x},${cy(L.back)} H${cx(L.home)} V${B(L.home)}`, s: ["cancel"] },
];
const SCEN: { id: string; t: string; nodes: string[]; note: string }[] = [
  { id: "happy", t: "Happy path", nodes: HAPPY, note: "Home → network → recipient → amount → swipe → status. One decision per screen." },
  { id: "input", t: "Wrong input", nodes: ["rec", "scan", "addr", "amt", "amtU", "eInv", "fQr", "eAdr", "fAdr", "eBal", "fBal", "retry"], note: "Invalid QR, invalid address and amount > balance are caught on the screen where they happen, before review." },
  { id: "network", t: "Network failure", nodes: ["conf", "send", "fRoute", "fNode", "later", "home"], note: "No route or node unavailable: money never leaves the wallet; try later or change network, back to home." },
  { id: "cancel", t: "User cancels", nodes: ["conf", "fCan", "back", "home"], note: "Cancelling at confirm is always one step, and it returns home." },
];

const LIGHT0 = "#ffd54f", ORANGE0 = "#f7a00b";

export type FlowData = { list: N[]; edges: E[]; scen: { id: string; t: string; nodes: string[]; note: string }[]; happy: string[]; w: number; h: number; light: string; orange: string; pickText?: string; lightText?: string; legend?: [string, string, string] };
const COIN: FlowData = { list: LIST, edges: EDGES, scen: SCEN, happy: HAPPY, w: W0, h: H0, light: LIGHT0, orange: ORANGE0 };

export function UserFlow({ s, data = COIN }: { s: Slide; data?: FlowData }) {
  const { list: LISTd, edges: EDGESd, scen: SCENd, happy: HAPPYd, w: W, h: H, light: LIGHT, orange: ORANGE } = data;
  const Ld: Record<string, N> = Object.fromEntries(LISTd.map((n) => [n.id, n]));
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scen, setScen] = useState("happy");
  const [step, setStep] = useState(HAPPYd.length);
  const [seen, setSeen] = useState(false);
  useLayoutEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(() => { const cs = getComputedStyle(el); const inner = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); setScale(Math.max(0.62, Math.min(1, inner / W))); });
    ro.observe(el); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { setSeen(true); play(); } }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  });
  const play = () => { setScen("happy"); setStep(0); };
  useEffect(() => {
    if (scen !== "happy" || step >= HAPPYd.length) return;
    const t = setTimeout(() => setStep((v) => v + 1), 420); return () => clearTimeout(t);
  }, [scen, step]);

  const cur = SCENd.find((x) => x.id === scen)!;
  const lit = (id: string) => scen === "happy" ? HAPPYd.indexOf(id) > -1 && HAPPYd.indexOf(id) < step : cur.nodes.includes(id);
  const edgeOn = (e: E) => {
    if (scen === "happy") {
      if (!e.s.includes("happy")) return false;
      const k = EDGESd.filter((x) => x.s.includes("happy")).indexOf(e);
      return k < step - 1;
    }
    return e.s.includes(scen);
  };
  const failVisible = (n: N) => scen === "happy" ? false : cur.nodes.includes(n.id);

  return (
    <Frame s={s} right={
      <div className="flex flex-wrap gap-1 rounded-full border border-line bg-card p-1">
        {SCENd.map((x) => (
          <button key={x.id} onClick={() => (x.id === "happy" ? play() : setScen(x.id))}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[14px] transition ${scen === x.id ? (x.id === "happy" ? "bg-amber text-black" : "bg-ink text-white") : "text-mute hover:text-ink"}`}>
            {x.id === "happy" && <Play size={12} />}{x.t}
          </button>
        ))}
      </div>}>
      <motion.p key={scen} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mb-6 max-w-2xl text-[17px] leading-relaxed text-mute">{cur.note}</motion.p>
      <div ref={box} className="no-scrollbar w-full overflow-x-auto rounded-3xl border border-line bg-[var(--flow-bg,#ededea)] p-4 md:p-6">
        <div className="relative origin-top-left" style={{ width: W * scale, height: H * scale }}>
          <div className="absolute left-0 top-0" style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
            <svg width={W} height={H} className="absolute inset-0" fill="none">
              {EDGESd.map((e, k) => (
                <path key={k} d={e.d} stroke={data.lightText ? "#c9c3e6" : "#cfcfcb"} strokeWidth={6} strokeLinejoin="round" opacity={e.s.includes("happy") || e.s.includes("alt") ? 1 : 0.35} />
              ))}
              {EDGESd.map((e, k) => (
                <motion.path key={`on${k}`} d={e.d} stroke={scen === "happy" ? ORANGE : e.s.includes(scen) && scen !== "happy" ? "#141414" : ORANGE} strokeWidth={3} strokeLinejoin="round"
                  initial={false} animate={{ pathLength: edgeOn(e) ? 1 : 0, opacity: edgeOn(e) ? 1 : 0 }} transition={{ duration: 0.4, ease: "easeInOut" }} />
              ))}
            </svg>
            {Object.values(Ld).map((n) => {
              const on = lit(n.id);
              if (n.kind) {
                const vis = failVisible(n);
                return (
                  <motion.div key={n.id} className="absolute flex items-center rounded-xl px-3 text-[13.5px] font-medium leading-tight" data-k={n.kind}
                    style={{ left: n.x, top: n.y, width: n.w, height: n.h, background: n.kind === "fail" ? ORANGE : LIGHT, color: n.kind === "fail" ? (data.lightText ? "#fff" : "#000") : (data.lightText ?? "#000") }}
                    animate={{ opacity: vis ? 1 : 0.28, scale: vis ? 1 : 0.97 }} transition={{ duration: 0.3 }}>
                    {n.t}
                  </motion.div>
                );
              }
              return (
                <motion.div key={n.id} className="absolute rounded-xl bg-[#0d0d0d] p-2.5 text-white"
                  style={{ left: n.x, top: n.y, width: n.w, minHeight: n.h }}
                  animate={{ opacity: on || scen !== "happy" ? 1 : 0.35, boxShadow: on ? `0 0 0 2px ${ORANGE}, 0 12px 30px -12px rgba(0,0,0,.5)` : `0 0 0 0px ${ORANGE}` }} transition={{ duration: 0.3 }}>
                  <div className="text-[15px] font-semibold leading-tight">{n.t}</div>
                  <div className="mt-2 flex flex-col items-start gap-1.5">
                    {n.opts?.map((o, k) => (
                      <span key={o} className={`whitespace-nowrap rounded-full px-2 py-[3px] text-[12px] ${k === n.pick ? "ring-1" : "bg-[#262626] text-white/60"}`} style={k === n.pick ? { color: data.pickText ?? "#f7c35a", boxShadow: `inset 0 0 0 1px ${ORANGE}` } : undefined}>{o}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-5 text-[13px] text-mute">
        <span className="flex items-center gap-2"><span className="size-3 rounded bg-[#0d0d0d]" />{data.legend?.[0] ?? "Screen · chosen option outlined"}</span>
        <span className="flex items-center gap-2"><span className="size-3 rounded" style={{ background: LIGHT }} />{data.legend?.[1] ?? "What the user sees"}</span>
        <span className="flex items-center gap-2"><span className="size-3 rounded" style={{ background: ORANGE }} />{data.legend?.[2] ?? "What went wrong"}</span>
      </div>
    </Frame>
  );
}
