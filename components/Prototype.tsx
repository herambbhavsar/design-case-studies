"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { img } from "@/content/coinup";

/**
 * Coin Up prototype built on the real Figma screens (Week 3, Flow page).
 * Every tap area is placed from the Figma layer bounds, in % of the 402×874 frame,
 * so the hit targets sit exactly on the designed buttons.
 */
type Screen =
  | "splash" | "home" | "network" | "recipient" | "search" | "scan"
  | "amount-empty" | "amount" | "review" | "review-note" | "sending" | "success";
type Box = [number, number, number, number];
type Spot = { box: Box; label: string; go?: Screen; act?: "toast" | "swipe" | "scan" | "save" | "home" | "shake"; msg?: string; next?: boolean };

const BACK: Box = [1, 6, 12, 6];
const SPOTS: Record<Screen, Spot[]> = {
  splash: [{ box: [0, 0, 100, 100], label: "Open Coin Up", go: "home", next: true }],
  home: [
    { box: [35.8, 37.5, 28.4, 6.4], label: "Send", go: "network", next: true },
    { box: [5, 37.5, 28.4, 6.4], label: "Receive", act: "toast", msg: "Receive isn’t part of this flow" },
    { box: [66.7, 37.5, 28.4, 6.4], label: "Swap", act: "toast", msg: "Swap isn’t part of this flow" },
  ],
  network: [
    { box: BACK, label: "Back", go: "home" },
    { box: [5, 31.7, 90, 7.4], label: "Lightning", go: "recipient", next: true },
    { box: [5, 39.5, 90, 7.4], label: "On chain", go: "recipient" },
    { box: [5, 47.3, 90, 7.4], label: "Liquid Network", go: "recipient" },
    { box: [84, 6.4, 14, 6.4], label: "Scan QR", act: "scan" },
  ],
  recipient: [
    { box: BACK, label: "Back", go: "network" },
    { box: [5, 12.6, 90, 6.4], label: "Search or paste address", go: "search" },
    { box: [84, 6.4, 14, 6.4], label: "Scan QR", act: "scan", next: true },
    { box: [5, 25.4, 90, 7.4], label: "Harsh wallet 1", go: "amount-empty" },
    { box: [5, 33.2, 90, 7.4], label: "HAB 11", go: "amount-empty" },
    { box: [5, 40.9, 90, 7.4], label: "Heramb Wallet 3", go: "amount-empty" },
    { box: [5, 48.7, 90, 7.4], label: "Hab wallet 5", go: "amount-empty" },
  ],
  search: [
    { box: BACK, label: "Back", go: "recipient" },
    { box: [5, 30.6, 77, 7.4], label: "Pasted address", go: "amount-empty", next: true },
    { box: [82, 30.6, 13, 7.4], label: "Cancel", go: "recipient" },
    { box: [5, 38.4, 90, 7.4], label: "Harsh wallet 1", go: "amount-empty" },
    { box: [5, 46.1, 90, 7.4], label: "HAB 11", go: "amount-empty" },
  ],
  scan: [{ box: [3.7, 86.7, 90, 6.4], label: "Cancel scan", go: "recipient" }],
  "amount-empty": [
    { box: BACK, label: "Back", go: "recipient" },
    { box: [3, 62.6, 94, 22.6], label: "Type an amount", go: "amount", next: true },
    { box: [64.7, 54.5, 12.4, 5.3], label: "Max", go: "amount" },
    { box: [3.7, 86.7, 90, 6.4], label: "Continue (disabled)", act: "shake" },
  ],
  amount: [
    { box: BACK, label: "Back", go: "amount-empty" },
    { box: [5, 85.2, 90, 6.3], label: "Continue", go: "review", next: true },
  ],
  review: [
    { box: BACK, label: "Back", go: "amount" },
    { box: [5, 79.6, 90, 5], label: "Add note", go: "review-note" },
    { box: [3.7, 86.3, 90, 8], label: "Swipe to approve", act: "swipe", next: true },
  ],
  "review-note": [
    { box: BACK, label: "Back", go: "review" },
    { box: [3.7, 86.3, 90, 8], label: "Approve payment", go: "sending", next: true },
  ],
  sending: [],
  success: [
    { box: [3.7, 78.7, 90, 6.4], label: "Save address", act: "save" },
    { box: [3.7, 86.7, 90, 6.4], label: "Close", act: "home", next: true },
    { box: [84, 5.6, 13, 6.6], label: "Close", act: "home" },
  ],
};

const STEPS: { ids: Screen[]; name: string; why: string }[] = [
  { ids: ["splash", "home"], name: "Home", why: "Balance split by network teaches the difference before it matters. Send is the strongest action." },
  { ids: ["network"], name: "Network", why: "“What should I pick?” guidance sits at the exact decision point." },
  { ids: ["recipient", "search", "scan"], name: "Recipient", why: "Scan, paste or pick a saved name: no typing long addresses." },
  { ids: ["amount-empty", "amount"], name: "Amount", why: "Dollars first with live sats; Continue stays disabled until the value is valid." },
  { ids: ["review", "review-note"], name: "Review", why: "Every detail above the swipe. The swipe makes the irreversible step deliberate." },
  { ids: ["sending"], name: "Status", why: "Live feedback, and “you can safely close this screen”." },
  { ids: ["success"], name: "Proof", why: "Transaction ID, receipt and Save address: proof the user keeps." },
];

type Fail = "none" | "invalid" | "route" | "node";
const FAILS: { id: Fail; label: string }[] = [
  { id: "none", label: "Everything works" },
  { id: "invalid", label: "Invalid QR" },
  { id: "route", label: "No route found" },
  { id: "node", label: "Node unavailable" },
];
type Err = { title: string; text: string; action: string; to: Screen; alt?: { label: string; to: Screen } };
const ERRS: Record<Exclude<Fail, "none">, Err> = {
  invalid: { title: "Invalid QR code", text: "This QR isn’t a valid Lightning invoice or address. Scan again, or paste the address.", action: "Scan again", to: "scan", alt: { label: "Paste address", to: "search" } },
  route: { title: "No route found", text: "We couldn’t find a path to this wallet right now. Your money hasn’t left your wallet.", action: "Try again", to: "review", alt: { label: "Change network", to: "network" } },
  node: { title: "Node unavailable", text: "The recipient’s wallet is offline and can’t receive right now. Your money hasn’t left your wallet.", action: "Back to home", to: "home" },
};

const SRC = (s: Screen) => img(`w3/${s}.jpg`);

export function Prototype({ header }: { header?: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>("splash");
  const [fail, setFail] = useState<Fail>("none");
  const [err, setErr] = useState<Err | null>(null);
  const [toast, setToast] = useState("");
  const [shake, setShake] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const [idle, setIdle] = useState(false);
  const failRef = useRef(fail);
  failRef.current = fail;

  // Preload every screen so transitions never flash.
  useEffect(() => { (Object.keys(SPOTS) as Screen[]).forEach((s) => { const i = new Image(); i.src = SRC(s); }); }, []);

  // Timed screens: splash, scanning, sending.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    if (screen === "splash") t = setTimeout(() => setScreen("home"), 1600);
    if (screen === "scan") t = setTimeout(() => {
      if (failRef.current === "invalid") { setErr(ERRS.invalid); setScreen("recipient"); } else setScreen("amount-empty");
    }, 1800);
    if (screen === "sending") t = setTimeout(() => {
      const f = failRef.current;
      if (f === "route" || f === "node") { setErr(ERRS[f]); setScreen("review"); } else setScreen("success");
    }, 2200);
    return () => clearTimeout(t);
  }, [screen]);

  // After a pause, pulse the next tap target so the audience can follow.
  useEffect(() => { setIdle(false); const t = setTimeout(() => setIdle(true), 2200); return () => clearTimeout(t); }, [screen, err]);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 1800); return () => clearTimeout(t); }, [toast]);

  const tap = (sp: Spot) => {
    if (sp.go) return setScreen(sp.go);
    if (sp.act === "toast") return setToast(sp.msg ?? "");
    if (sp.act === "scan") return setScreen("scan");
    if (sp.act === "shake") { setShake((n) => n + 1); return setToast("Enter an amount first"); }
    if (sp.act === "save") return setToast("Address saved to contacts");
    if (sp.act === "home") return setScreen("home");
    if (sp.act === "swipe") { setSwiping(true); setTimeout(() => { setSwiping(false); setScreen("sending"); }, 650); }
  };

  const reset = () => { setErr(null); setToast(""); setSwiping(false); setScreen("splash"); };
  const stepIdx = STEPS.findIndex((s) => s.ids.includes(screen));

  return (
    <div className="flex h-full w-full flex-col items-center gap-10 @3xl:flex-row @3xl:items-center @3xl:gap-16">
      {header && <div className="w-full max-w-md @3xl:hidden">{header}</div>}

      {/* Phone: the real screens, with tap areas from the Figma layers */}
      <motion.div animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : {}} key={shake} transition={{ duration: 0.35 }}
        className="relative w-[300px] shrink-0 rounded-[46px] bg-[#1b1b1b] p-[9px] shadow-[0_30px_80px_-20px_rgba(247,147,26,0.35)] ring-1 ring-white/10 sm:w-[340px]">
        <div className="relative overflow-hidden rounded-[38px] bg-[#0d0d0d]" style={{ aspectRatio: String(713 / 1561) }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={screen} className="absolute inset-0"
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25, ease: "easeOut" }}>
              <div className="absolute inset-0">
                <img src={SRC(screen)} alt={`Coin Up ${screen} screen`} draggable={false} className="absolute inset-0 h-full w-full select-none" />
                {!err && SPOTS[screen].map((sp, k) => (
                  <button key={k} aria-label={sp.label} title={sp.label} onClick={() => tap(sp)}
                    className="absolute rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#f7931a]"
                    style={{ left: `${sp.box[0]}%`, top: `${sp.box[1]}%`, width: `${sp.box[2]}%`, height: `${sp.box[3]}%` }}>
                    {sp.next && idle && screen !== "splash" && (
                      <motion.span className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-[#f7931a]"
                        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} />
                    )}
                  </button>
                ))}
                {/* Swipe fill, drawn in the design's orange over the swipe track */}
                {screen === "review" && swiping && (
                  <motion.div className="pointer-events-none absolute rounded-full bg-[#f7931a]"
                    style={{ left: "3.7%", top: "86.3%", height: "8%" }} initial={{ width: "17.4%" }} animate={{ width: "90%" }} transition={{ duration: 0.55, ease: "easeInOut" }} />
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Error sheet in the design's own language: #1b1b1b sheet, Inter, orange pill */}
          <AnimatePresence>
            {err && (
              <motion.div className="absolute inset-0 z-20 flex items-end bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.div initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} transition={{ type: "spring", damping: 26, stiffness: 300 }}
                  className="w-full rounded-t-[28px] bg-[#1b1b1b] px-5 pb-6 pt-3 text-white" style={{ fontFamily: "Inter, var(--font-sans)" }}>
                  <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#424242]" />
                  <div className="text-[18px] font-semibold">{err.title}</div>
                  <div className="mt-2 text-[13px] leading-relaxed text-[#949494]">{err.text}</div>
                  <button onClick={() => { const to = err.to; setErr(null); setScreen(to); }} className="mt-5 w-full rounded-full bg-[#f7931a] py-3 text-[14px] font-medium text-black">{err.action}</button>
                  {err.alt && <button onClick={() => { const to = err.alt!.to; setErr(null); setScreen(to); }} className="mt-2 w-full rounded-full bg-[#252525] py-3 text-[14px] font-medium">{err.alt.label}</button>}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {toast && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="absolute left-1/2 top-[14%] z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#252525] px-4 py-2 text-[12px] font-medium text-white ring-1 ring-white/10">
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Side panel */}
      <div className="flex w-full max-w-md flex-col gap-6 @3xl:max-w-none @3xl:flex-1">
        {header && <div className="hidden @3xl:block">{header}</div>}
        <div>
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.18em] text-mute">Where you are · tap the phone</div>
          <ol className="flex flex-col gap-1">
            {STEPS.map((s, i) => (
              <li key={s.name} className={`rounded-xl px-4 py-2.5 transition ${i === stepIdx ? "bg-card ring-1 ring-amber/60" : i < stepIdx ? "opacity-60" : "opacity-35"}`}>
                <div className="flex items-center gap-3 text-[15px]">
                  <span className={`grid size-6 place-items-center rounded-full text-[11px] font-semibold ${i <= stepIdx ? "bg-amber text-black" : "bg-line"}`}>{i + 1}</span>
                  {s.name}
                </div>
                {i === stepIdx && <div className="mt-1.5 pl-9 text-[14px] leading-snug text-mute">{s.why}</div>}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.18em] text-mute">Simulate a failure</div>
          <div className="flex flex-wrap gap-2">
            {FAILS.map((f) => (
              <button key={f.id} onClick={() => setFail(f.id)}
                className={`rounded-full px-4 py-2 text-[14px] transition ${fail === f.id ? (f.id === "none" ? "bg-good text-black" : "bg-bad text-black") : "bg-card text-mute hover:text-ink"}`}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <button onClick={reset} className="flex w-fit items-center gap-2 text-[14px] text-mute hover:text-ink"><RotateCcw size={14} /> Restart</button>
      </div>
    </div>
  );
}
