"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Eye, EyeOff, ChevronLeft, ChevronRight, ScanLine, BookOpen, X,
  Zap, Link2, Droplet, Check, Copy, ExternalLink, AlertCircle, Send, Pencil, RotateCcw, Home, BarChart3, Globe, Settings,
} from "lucide-react";

// ── Demo data (matches the Behance screens) ───────────────────
const USD_PER_SAT = 216.14 / 300000;
type Net = "lightning" | "onchain" | "liquid";
const NETS: Record<Net, { name: string; icon: typeof Zap; time: string; fee: number; hint: string }> = {
  lightning: { name: "Lightning", icon: Zap, time: "Instant", fee: 2, hint: "Everyday and small payments. Arrives in seconds, tiny fee." },
  onchain: { name: "On chain", icon: Link2, time: "10–60 min", fee: 1400, hint: "Large or long-term transfers. Slower, higher fee, most secure." },
  liquid: { name: "Liquid Network", icon: Droplet, time: "~2 min", fee: 30, hint: "Faster Bitcoin transfers between exchanges and traders." },
};
const CONTACTS = [
  { short: "HW", name: "Harsh wallet 1", addr: "lnbc1…h8q2" },
  { short: "H1", name: "HAB 11", addr: "lnbc1…k2x9" },
  { short: "HW", name: "Heramb Wallet 3", addr: "lnbc1…m4p0" },
  { short: "HW", name: "Hab wallet 5", addr: "lnbc1…z7r3" },
];
type Fail = "none" | "invalid" | "route" | "node";
const FAILS: { id: Fail; label: string }[] = [
  { id: "none", label: "Everything works" },
  { id: "invalid", label: "Invalid QR" },
  { id: "route", label: "No route found" },
  { id: "node", label: "Node unavailable" },
];
type Screen = "home" | "network" | "recipient" | "scan" | "amount" | "review" | "sending" | "success";
const STEPS: { id: Screen[]; name: string; why: string }[] = [
  { id: ["home"], name: "Home", why: "Two balances teach the network difference before it matters. Eye icon hides the balance." },
  { id: ["network"], name: "Network", why: "Guidance card at the exact decision point, dismissible for experts." },
  { id: ["recipient", "scan"], name: "Recipient", why: "Scan or pick a saved name: no typing long addresses." },
  { id: ["amount"], name: "Amount", why: "Swap dollars and sats; Max; over-balance is caught before review." },
  { id: ["review"], name: "Review", why: "Everything above the swipe. The swipe makes the irreversible step deliberate." },
  { id: ["sending"], name: "Status", why: "Live feedback, and ‘you can safely close this screen’." },
  { id: ["success"], name: "Proof", why: "Transaction ID, receipt and Save address: proof the user keeps." },
];

const fmtSats = (n: number) => `${Math.round(n).toLocaleString("en-US")} sats`;
const fmtUsd = (n: number) => `$${n.toFixed(2)}`;

type Err = { title: string; text: string; action: string; to: Screen };

export function Prototype({ header }: { header?: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>("home");
  const [hidden, setHidden] = useState(false);
  const [tip, setTip] = useState(true);
  const [netTip, setNetTip] = useState(true);
  const [net, setNet] = useState<Net>("lightning");
  const [to, setTo] = useState(CONTACTS[0]);
  const [raw, setRaw] = useState("");
  const [unit, setUnit] = useState<"sats" | "usd">("sats");
  const [note, setNote] = useState("");
  const [fail, setFail] = useState<Fail>("none");
  const [err, setErr] = useState<Err | null>(null);
  const [bal, setBal] = useState({ lightning: 300000, onchain: 394000, liquid: 0 });
  const [history, setHistory] = useState<{ to: string; sats: number; note: string }[]>([]);
  const [toast, setToast] = useState("");
  const [saved, setSaved] = useState(false);

  const val = parseFloat(raw || "0");
  const sats = unit === "sats" ? val : val / USD_PER_SAT;
  const usd = sats * USD_PER_SAT;
  const total = (bal.lightning + bal.onchain + bal.liquid) * USD_PER_SAT;
  const over = sats > bal[net];

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const reset = () => {
    setScreen("home"); setRaw(""); setNote(""); setErr(null); setUnit("sats"); setNet("lightning");
    setTip(true); setNetTip(true); setHidden(false); setSaved(false);
    setBal({ lightning: 300000, onchain: 394000, liquid: 0 }); setHistory([]);
  };

  const startSend = () => {
    setScreen("sending");
    setTimeout(() => {
      if (fail === "route") {
        setErr({ title: "No route found", text: "We couldn’t find a path to this wallet right now. Your money hasn’t left your wallet. Try again in a little while, or switch network.", action: "Back to home", to: "home" });
        setScreen("review");
        return;
      }
      if (fail === "node") {
        setErr({ title: "Node unavailable", text: "The recipient’s wallet is offline and can’t receive right now. Your money hasn’t left your wallet.", action: "Back to home", to: "home" });
        setScreen("review");
        return;
      }
      setBal((b) => ({ ...b, [net]: b[net] - sats - NETS[net].fee }));
      setHistory((h) => [{ to: to.name, sats, note }, ...h]);
      setSaved(false);
      setScreen("success");
    }, 1900);
  };

  const scan = () => {
    setScreen("scan");
    setTimeout(() => {
      if (fail === "invalid") {
        setErr({ title: "Invalid QR code", text: "This QR code isn’t a valid Lightning invoice or address. Try scanning again, or paste the address.", action: "Scan again", to: "recipient" });
        setScreen("recipient");
        return;
      }
      setTo(CONTACTS[0]);
      setScreen("amount");
    }, 1500);
  };

  const key = (k: string) => {
    if (k === "del") return setRaw((r) => r.slice(0, -1));
    if (k === "." && (unit === "sats" || raw.includes("."))) return;
    if (raw.length > 9) return;
    setRaw((r) => (r === "0" && k !== "." ? k : r + k));
  };
  const swap = () => {
    if (!val) return setUnit((u) => (u === "sats" ? "usd" : "sats"));
    if (unit === "sats") { setUnit("usd"); setRaw(usd.toFixed(2)); } else { setUnit("sats"); setRaw(String(Math.round(sats))); }
  };
  const max = () => { const m = bal[net] - NETS[net].fee; setRaw(unit === "sats" ? String(m) : (m * USD_PER_SAT).toFixed(2)); };

  const stepIdx = STEPS.findIndex((s) => s.id.includes(screen));

  return (
    <div className="flex h-full w-full flex-col items-center gap-10 @3xl:flex-row @3xl:items-stretch @3xl:gap-16">
      {header && <div className="w-full max-w-md @3xl:hidden">{header}</div>}
      {/* Phone */}
      <PhoneScaler>
        <div className="relative h-full w-full overflow-hidden bg-[#0f0f0f] text-white" style={{ fontFamily: "var(--font-sans)" }}>
          <StatusBar />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute inset-0 top-11 flex flex-col"
            >
              {screen === "home" && (
                <div className="no-scrollbar flex h-full flex-col overflow-y-auto px-4 pb-20">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-[22px] font-bold tracking-tight text-amber">COIN UP</span>
                    <div className="grid size-8 place-items-center rounded-full bg-white text-black text-xs font-bold">HB</div>
                  </div>
                  <div className="relative mt-2 overflow-hidden rounded-2xl bg-gradient-to-br from-sun to-amber p-4 text-black">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <span className="grid size-7 place-items-center rounded-full bg-black text-[10px] text-white">HW</span>Heramb Wallet 1
                      </div>
                      <button aria-label={hidden ? "Show balance" : "Hide balance"} onClick={() => setHidden((h) => !h)} className="rounded-full p-1.5 hover:bg-black/10">
                        {hidden ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    <div className="mt-5 text-[10px] font-semibold tracking-[0.2em]">BALANCE</div>
                    <div className="text-[38px] font-bold leading-none tracking-tight">{hidden ? "$•••.••" : fmtUsd(total)}</div>
                    <div className="mt-1 text-xs font-medium text-red-700">{hidden ? "••••" : "-$0.30  -0.93%"}</div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { l: "Receive", i: ArrowDownLeft, on: () => setToast("Receive isn’t part of this demo") },
                      { l: "Send", i: ArrowUpRight, on: () => setScreen("network") },
                      { l: "Swap", i: ArrowLeftRight, on: () => setToast("Swap isn’t part of this demo") },
                    ].map((a) => (
                      <button key={a.l} onClick={a.on} className={`flex items-center justify-center gap-1.5 rounded-xl py-3 text-sm ${a.l === "Send" ? "bg-[#262626] ring-1 ring-amber/70" : "bg-[#1d1d1d]"}`}>
                        <a.i size={16} />{a.l}
                      </button>
                    ))}
                  </div>
                  <AnimatePresence>
                    {tip && (
                      <motion.div exit={{ opacity: 0, height: 0, marginTop: 0 }} className="relative mt-3 flex items-center justify-between rounded-2xl bg-black px-4 py-3 ring-1 ring-white/10">
                        <div>
                          <div className="text-[13px]">Introduction to Bitcoin</div>
                          <div className="text-[11px] text-amber">Join the Blockchain Community</div>
                        </div>
                        <BookOpen size={26} />
                        <button aria-label="Dismiss" onClick={() => setTip(false)} className="absolute right-2 top-2 rounded-full bg-white/15 p-0.5"><X size={10} /></button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="mt-4 flex justify-between text-[12px] text-white/80"><span>Tokens | {hidden ? "$•••" : fmtUsd(total)}</span><span>View all ›</span></div>
                  {(["onchain", "lightning"] as Net[]).map((n) => {
                    const Ic = NETS[n].icon;
                    return (
                      <div key={n} className="mt-2 flex items-center gap-3 rounded-xl bg-[#1a1a1a] px-3 py-3">
                        <span className="grid size-9 place-items-center rounded-full bg-amber text-black"><Ic size={17} /></span>
                        <div className="flex-1">
                          <div className="text-[14px]">{n === "onchain" ? "Bitcoin (On chain)" : "Lightning"}</div>
                          <div className="text-[11px] text-white/50">-0.93%</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[13px]">{hidden ? "••••" : fmtSats(bal[n])}</div>
                          <div className="text-[11px] text-white/50">{hidden ? "••" : fmtUsd(bal[n] * USD_PER_SAT)}</div>
                        </div>
                      </div>
                    );
                  })}
                  {history.length > 0 && (
                    <>
                      <div className="mt-4 text-[12px] text-white/80">Recent</div>
                      {history.map((h, i) => (
                        <div key={i} className="mt-2 flex items-center justify-between rounded-xl bg-[#1a1a1a] px-3 py-2.5 text-[12px]">
                          <div><div>To {h.to}</div><div className="text-white/50">{h.note || "No note"}</div></div>
                          <div className="text-bad">-{hidden ? "••" : fmtSats(h.sats)}</div>
                        </div>
                      ))}
                    </>
                  )}
                  <TabBar />
                </div>
              )}

              {screen === "network" && (
                <div className="flex h-full flex-col px-4">
                  <Header title="Select Network" onBack={() => setScreen("home")} />
                  <div className="rounded-xl bg-[#1d1d1d] px-4 py-3 text-[13px] text-white/40">Select or paste address</div>
                  <AnimatePresence>
                    {netTip && (
                      <motion.div exit={{ opacity: 0, height: 0 }} className="relative mt-3 flex items-center justify-between rounded-2xl bg-black px-4 py-3 ring-1 ring-white/10">
                        <div>
                          <div className="text-[13px]">What should I pick?</div>
                          <div className="text-[11px] text-amber">Pick the network you want to send Bitcoin on. New? Lightning is best for everyday payments.</div>
                        </div>
                        <BookOpen size={26} className="shrink-0" />
                        <button aria-label="Dismiss" onClick={() => setNetTip(false)} className="absolute right-2 top-2 rounded-full bg-white/15 p-0.5"><X size={10} /></button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="mt-2">
                    {(Object.keys(NETS) as Net[]).map((n) => {
                      const Ic = NETS[n].icon;
                      return (
                        <button key={n} onClick={() => { setNet(n); setScreen("recipient"); }} className="flex w-full items-center gap-3 border-b border-white/10 py-3.5 text-left">
                          <span className="grid size-8 place-items-center rounded-full bg-white/10"><Ic size={15} /></span>
                          <div className="flex-1">
                            <div className="text-[14px]">{NETS[n].name}</div>
                            {netTip && <div className="text-[11px] text-white/45">{NETS[n].hint}</div>}
                          </div>
                          <ChevronRight size={16} className="text-white/40" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {screen === "recipient" && (
                <div className="flex h-full flex-col px-4">
                  <Header title="Select Recipient" onBack={() => setScreen("network")} right={<button aria-label="Scan QR" onClick={scan}><ScanLine size={20} /></button>} />
                  <div className="flex items-center gap-2 rounded-xl bg-[#1d1d1d] px-4 py-3 text-[13px] text-white/40">
                    <span className="flex-1">Select or paste address</span>
                    <button onClick={scan} className="rounded-lg bg-amber px-2.5 py-1 text-[11px] font-semibold text-black">Scan QR</button>
                  </div>
                  <div className="mt-5 text-[11px] tracking-[0.2em] text-white/70">SAVED ADDRESSES</div>
                  {CONTACTS.map((c) => (
                    <button key={c.name} onClick={() => { setTo(c); setScreen("amount"); }} className="flex items-center gap-3 border-b border-white/10 py-3 text-left">
                      <span className="grid size-9 place-items-center rounded-full bg-white/10 text-[12px] font-semibold">{c.short}</span>
                      <div className="flex-1"><div className="text-[14px]">{c.name}</div><div className="text-[11px] text-white/40">{c.addr}</div></div>
                    </button>
                  ))}
                </div>
              )}

              {screen === "scan" && (
                <div className="flex h-full flex-col items-center justify-center gap-6 bg-black px-6">
                  <div className="relative size-56 rounded-3xl border-2 border-amber/80">
                    <motion.div className="absolute inset-x-3 h-0.5 bg-amber shadow-[0_0_12px_#f7a00b]" animate={{ top: ["8%", "92%", "8%"] }} transition={{ duration: 1.4, repeat: Infinity }} />
                    <div className="absolute inset-8 grid grid-cols-6 gap-1 opacity-60">
                      {Array.from({ length: 36 }).map((_, i) => <div key={i} className={((i * 7) % 5 < 2 ? "bg-white" : "")} />)}
                    </div>
                  </div>
                  <div className="text-[14px] text-white/80">Hold steady, scanning…</div>
                </div>
              )}

              {screen === "amount" && (
                <div className="flex h-full flex-col px-4 pb-4">
                  <Header title={`To ${to.name}`} onBack={() => setScreen("recipient")} />
                  <div className="flex flex-1 flex-col items-center justify-center">
                    <div className={`text-[40px] font-semibold tracking-tight ${over ? "text-bad" : ""}`}>
                      {unit === "usd" && "$"}{raw || "0"}{unit === "sats" && <span className="text-[24px] text-white/70"> sats</span>}
                    </div>
                    <button onClick={swap} className="mt-1 flex items-center gap-1.5 text-[14px] text-amber">
                      {unit === "sats" ? fmtUsd(usd) : fmtSats(sats)} <ArrowLeftRight size={13} />
                    </button>
                    <div className={`mt-3 h-5 text-[12px] ${over ? "text-bad" : "text-white/45"}`}>
                      {over ? `Not enough on ${NETS[net].name}. Lower the amount or use Max.` : `${NETS[net].name} balance: ${fmtSats(bal[net])}`}
                    </div>
                    <div className="mt-3 flex items-center gap-2 rounded-full bg-[#1d1d1d] py-1 pl-2 pr-1 text-[12px]">
                      <span className="grid size-6 place-items-center rounded-full bg-amber text-black"><Zap size={12} /></span>
                      {fmtSats(bal[net])}
                      <button onClick={max} className="rounded-full bg-white/10 px-3 py-1">Max</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"].map((k) => (
                      <button key={k} onClick={() => key(k)} className="rounded-xl py-2.5 text-[20px] active:bg-white/10 hover:bg-white/5">{k === "del" ? "⌫" : k}</button>
                    ))}
                  </div>
                  <button disabled={!sats || over} onClick={() => setScreen("review")} className="mt-2 rounded-full bg-amber py-3.5 text-[15px] font-semibold text-black disabled:opacity-30">Review payment</button>
                </div>
              )}

              {screen === "review" && (
                <div className="flex h-full flex-col px-4 pb-6">
                  <Header title="Review payment" onBack={() => setScreen("amount")} />
                  <div className="flex flex-col items-center py-5">
                    <div className="text-[36px] font-semibold">{fmtSats(sats)}</div>
                    <div className="text-[14px] text-amber">{fmtUsd(usd)}</div>
                  </div>
                  <div className="text-[13px]">
                    {[
                      ["To", to.name],
                      ["Network", NETS[net].name],
                      ["Network fee", fmtSats(NETS[net].fee)],
                      ["Est. time", NETS[net].time],
                    ].map(([a, b]) => (
                      <div key={a} className="flex justify-between border-b border-white/10 py-3"><span>{a}</span><span className="text-white/60">{b}</span></div>
                    ))}
                    <label className="flex items-center gap-2 border-b border-white/10 py-3">
                      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add note" className="flex-1 bg-transparent text-amber placeholder:text-amber outline-none" />
                      <Pencil size={15} className="text-amber" />
                    </label>
                  </div>
                  <div className="mt-auto">
                    <Swipe onDone={startSend} />
                    <div className="mt-2 text-center text-[11px] text-white/40">Swipe, or focus the handle and press Enter</div>
                  </div>
                </div>
              )}

              {screen === "sending" && (
                <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
                  <motion.div animate={{ x: [0, 8, 0], y: [0, -8, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                    <Send size={72} className="text-amber" strokeWidth={1.4} />
                  </motion.div>
                  <div className="text-[22px] font-medium">Finding route</div>
                  <div className="text-[13px] text-white/50">You can safely close this screen</div>
                  <div className="mt-2 h-1 w-40 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full bg-amber" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.8 }} />
                  </div>
                </div>
              )}

              {screen === "success" && (
                <div className="flex h-full flex-col px-4 pb-6">
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="grid size-20 place-items-center rounded-full bg-amber text-black">
                      <Check size={40} strokeWidth={3} />
                    </motion.div>
                    <div className="mt-5 text-[22px] font-medium">Payment sent</div>
                    <div className="mt-1 text-[30px] font-semibold">{fmtSats(sats)}</div>
                    <div className="text-[13px] text-white/50">{fmtUsd(usd)} to {to.name}</div>
                    {note && <div className="mt-2 rounded-full bg-white/10 px-3 py-1 text-[12px]">“{note}”</div>}
                  </div>
                  <div className="text-[13px]">
                    <button onClick={() => setToast("Transaction ID copied")} className="flex w-full justify-between border-b border-white/10 py-3"><span>Transaction ID</span><Copy size={15} /></button>
                    <button onClick={() => setToast("Receipt opened")} className="flex w-full justify-between border-b border-white/10 py-3"><span>Receipt</span><ExternalLink size={15} /></button>
                  </div>
                  <button onClick={() => { setSaved(true); setToast("Address saved"); }} className="mt-4 rounded-xl bg-amber py-3 text-[14px] font-semibold text-black">{saved ? "Saved ✓" : "Save address"}</button>
                  <button onClick={() => { setRaw(""); setNote(""); setScreen("home"); }} className="mt-2 rounded-xl bg-white/10 py-3 text-[14px]">Close</button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Error sheet */}
          <AnimatePresence>
            {err && (
              <motion.div className="absolute inset-0 z-20 flex items-end bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.div initial={{ y: 200 }} animate={{ y: 0 }} exit={{ y: 200 }} className="w-full rounded-t-3xl bg-[#1b1b1b] p-6 pb-8">
                  <div className="grid size-12 place-items-center rounded-full bg-bad/20 text-bad"><AlertCircle size={26} /></div>
                  <div className="mt-4 text-[19px] font-semibold">{err.title}</div>
                  <div className="mt-2 text-[13px] leading-relaxed text-white/70">{err.text}</div>
                  <button onClick={() => { setScreen(err.to); setErr(null); }} className="mt-5 w-full rounded-xl bg-amber py-3 text-[14px] font-semibold text-black">{err.action}</button>
                  {(err.title === "No route found") && (
                    <button onClick={() => { setErr(null); setScreen("network"); }} className="mt-2 w-full rounded-xl bg-white/10 py-3 text-[14px]">Change network</button>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {toast && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute left-1/2 top-14 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[12px] font-medium text-black">
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PhoneScaler>

      {/* Side panel: where you are, why, and failure switches */}
      <div className="flex w-full max-w-md flex-col gap-6 @3xl:max-w-none @3xl:flex-1 @3xl:justify-center">
        {header && <div className="hidden @3xl:block">{header}</div>}
        <div>
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.18em] text-mute">Where you are</div>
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
              <button key={f.id} onClick={() => setFail(f.id)} className={`rounded-full px-4 py-2 text-[14px] transition ${fail === f.id ? (f.id === "none" ? "bg-good text-black" : "bg-bad text-black") : "bg-card text-mute hover:text-ink"}`}>
                {f.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-dim">Insufficient balance needs no switch: type more than the network balance.</p>
        </div>
        <button onClick={reset} className="flex w-fit items-center gap-2 text-[14px] text-mute hover:text-ink"><RotateCcw size={14} /> Reset demo</button>
      </div>
    </div>
  );
}

// ── Pieces ─────────────────────────────────────────────────
function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex h-11 items-center justify-between px-6 text-[13px] font-semibold">
      <span>9:41</span>
      <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
      <span className="flex gap-1 text-[10px]">●●● ▮</span>
    </div>
  );
}
function Header({ title, onBack, right }: { title: string; onBack: () => void; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3">
      <button aria-label="Back" onClick={onBack} className="-ml-1 p-1"><ChevronLeft size={22} /></button>
      <span className="text-[15px]">{title}</span>
      <span className="w-7">{right}</span>
    </div>
  );
}
function TabBar() {
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-white/5 bg-[#151515] pb-4 pt-2 text-[10px] text-white/60">
      {[{ l: "Home", i: Home }, { l: "Marketplace", i: BarChart3 }, { l: "Explore", i: Globe }, { l: "Settings", i: Settings }].map((t, n) => (
        <span key={t.l} className={`flex flex-col items-center gap-1 ${n === 0 ? "text-amber" : ""}`}><t.i size={18} />{t.l}</span>
      ))}
    </div>
  );
}

function Swipe({ onDone }: { onDone: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const [drag, setDrag] = useState(false);
  const [done, setDone] = useState(false);
  const start = useRef(0);
  const maxX = () => (track.current ? track.current.offsetWidth - 56 : 200);
  const finish = () => { setDone(true); setX(maxX()); setTimeout(onDone, 250); };
  return (
    <div ref={track} className="relative h-14 overflow-hidden rounded-full bg-[#262626] select-none touch-none">
      <div className="absolute inset-y-0 left-0 rounded-full bg-amber/90" style={{ width: x + 56 }} />
      <div className="absolute inset-0 grid place-items-center text-[14px] text-white/45" style={{ opacity: 1 - x / maxX() }}>Swipe to approve</div>
      <button
        aria-label="Swipe to approve payment"
        className="absolute left-0 top-0 grid size-14 place-items-center rounded-full bg-amber text-black shadow-lg"
        style={{ transform: `translateX(${x}px)`, transition: drag ? "none" : "transform .25s" }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); finish(); } }}
        onPointerDown={(e) => { if (done) return; setDrag(true); start.current = e.clientX - x; (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (!drag) return; setX(Math.max(0, Math.min(maxX(), e.clientX - start.current))); }}
        onPointerUp={() => { setDrag(false); if (x > maxX() * 0.85) finish(); else setX(0); }}
      >
        {done ? <Check size={22} /> : <ChevronRight size={24} />}
      </button>
    </div>
  );
}

/** Keeps a 390×800 phone whole, scaled to whatever height it is given. */
function PhoneScaler({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const h = el.clientHeight || 800;
      const w = el.clientWidth || 390;
      setS(Math.min(1, h / 820, w / 410));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="relative flex h-[680px] w-full max-w-[410px] shrink-0 items-center justify-center @3xl:h-full @3xl:w-[410px]">
      <div style={{ width: 390, height: 800, transform: `scale(${s})` }} className="shrink-0 rounded-[52px] bg-[#2a2a2a] p-[9px] shadow-[0_30px_80px_-20px_rgba(247,160,11,0.35)] ring-1 ring-white/10">
        <div className="h-full w-full overflow-hidden rounded-[44px]">{children}</div>
      </div>
    </div>
  );
}
