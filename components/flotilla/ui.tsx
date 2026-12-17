"use client";

/**
 * Flotilla v2 · the app UI, built in code from Heramb's Summer of Bitcoin Figma screens.
 * Layout, copy and visual language follow those screens one to one; only the spots the
 * audit and the comparative review flagged are changed (see `decisions` in content/flotilla.ts).
 * Canvas: 390 × 844. Colours are explicit hex so dark page sections never tint the app.
 */
import { useLayoutEffect, useRef, useState } from "react";
import {
  KeyRound, ShieldCheck, User, Copy, Eye, EyeOff, Download, Check, ChevronLeft, ChevronRight, Search, Plus, Settings,
  Link2, QrCode, Bell, Home as HomeIc, X, AlertTriangle, Clipboard, Lock, Send, MessageSquare, AudioLines,
  LogIn, Mail, Camera, MoreHorizontal, Info, Users, Smile, MapPin, ArrowUp, LogIn as JoinIc, Compass,
} from "lucide-react";
import { img } from "@/content/coinup";

export const T = {
  bg: "#F3F3F6", ink: "#111114", mute: "#6B6B76", dim: "#9B9BA6", line: "#E6E6EC", brand: "#6658EA", brandSoft: "#EEECFD",
  ok: "#1E8A54", warn: "#B4541A", bad: "#C2362B", night: "#0B0B0D",
};
const ic = (n: string) => img(`flotilla/src/ic-${n}.png`);

// ── Frame ─────────────────────────────────────────────────────
export function PhoneFrame({ children, className = "", bezel = true }: { children: React.ReactNode; className?: string; bezel?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.6);
  useLayoutEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(() => setK(Math.max(0.3, (el.clientHeight - (bezel ? 20 : 0)) / 844)));
    ro.observe(el); return () => ro.disconnect();
  }, [bezel]);
  const w = 390 * k, h = 844 * k;
  return (
    <div ref={box} className={`relative flex items-center justify-center ${className}`}>
      <div className={bezel ? "rounded-[50px] bg-[#0b0b0d] p-[10px] shadow-[0_40px_90px_-30px_rgba(20,10,60,.55)] ring-1 ring-white/10" : ""} style={{ width: w + (bezel ? 20 : 0), height: h + (bezel ? 20 : 0) }}>
        <div data-screen className="relative overflow-hidden" style={{ width: w, height: h, borderRadius: bezel ? 40 : 0 }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: 390, height: 844, transform: `scale(${k})` }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

// ── Atoms ─────────────────────────────────────────────────────
/** The Flotilla mark from the Figma file: a violet sail cut on the diagonal, with a wedge that is white on dark and black on light. */
export function Mark({ size = 36, light }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-label="Flotilla">
      <path d="M10 3h19.5c5.2 0 8 4.2 6 8.6C32 20 25 29.5 14.5 37H10c-4 0-7-3-7-7V10c0-4 3-7 7-7z" fill="#6A5CF6" />
      <path d="M37.2 17.5V31c0 3.6-2.6 6-6 6H19.8c7.6-4.8 13.6-11.4 17.4-19.5z" fill={light ? "#111114" : "#ffffff"} />
    </svg>
  );
}

type BtnKind = "primary" | "secondary" | "dark" | "disabled";
export function Button({ kind = "primary", children, onClick, icon, spot, small }: { kind?: BtnKind; children: React.ReactNode; onClick?: () => void; icon?: React.ReactNode; spot?: string; small?: boolean }) {
  const c: Record<BtnKind, string> = {
    primary: "bg-[#6658EA] text-[#fff] shadow-[0_6px_16px_-8px_rgba(102,88,234,.8)]",
    secondary: "bg-[#fff] text-[#111114] shadow-[0_1px_2px_rgba(0,0,0,.06)] ring-1 ring-[#E6E6EC]",
    dark: "bg-[#1C1C1F] text-[#fff] ring-1 ring-[#2E2E33]",
    disabled: "bg-[#E9E9EE] text-[#ABABB6]",
  };
  return (
    <button type="button" data-spot={spot} onClick={kind === "disabled" ? undefined : onClick}
      className={`flex w-full items-center justify-center gap-2 rounded-[12px] font-semibold transition ${small ? "h-10 text-[14px]" : "h-[50px] text-[15.5px]"} ${c[kind]}`}>
      {icon}{children}
    </button>
  );
}

export function StepDots({ n, of = 4 }: { n: number; of?: number }) {
  return (
    <div data-spot="steps" className="flex items-center justify-center gap-1.5" aria-label={`Step ${n} of ${of}`}>
      {Array.from({ length: of }, (_, k) => <span key={k} className={`h-[5px] rounded-full ${k === n - 1 ? "w-6 bg-[#6658EA]" : "w-[5px] bg-[#CFCFD8]"}`} />)}
    </div>
  );
}

export function Avatar({ name, size = 34, color }: { name: string; size?: number; color?: string }) {
  const palette = ["#4F7CF6", "#22A06B", "#E5A12B", "#6658EA", "#C2367F"];
  const bg = color ?? palette[[...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % palette.length];
  return <span className="grid shrink-0 place-items-center rounded-full font-semibold text-[#fff]" style={{ width: size, height: size, background: bg, fontSize: size * 0.4 }}>{name[0].toUpperCase()}</span>;
}

export function Tag({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "brand" | "ok" | "warn" | "new" }) {
  const c = { plain: "bg-[#ECECF1] text-[#55555F]", brand: "bg-[#E6E3FC] text-[#5446D6]", ok: "bg-[#E2F5EA] text-[#1E8A54]", warn: "bg-[#FFF1E2] text-[#B4541A]", new: "bg-[#6658EA] text-[#fff]" }[tone];
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-[2px] text-[10px] font-semibold ${c}`}>{children}</span>;
}

export function Toggle({ on, onClick }: { on: boolean; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`relative h-[28px] w-[48px] shrink-0 rounded-full transition ${on ? "bg-[#6658EA]" : "bg-[#D6D6DE]"}`}>
      <span className={`absolute top-[3px] size-[22px] rounded-full bg-[#fff] shadow transition-all ${on ? "left-[23px]" : "left-[3px]"}`} />
    </button>
  );
}

export function Field({ label, value, placeholder, helper, state, multiline, spot, right, left }: { label: string; value?: string; placeholder?: string; helper?: React.ReactNode; state?: "focus" | "ok" | "error"; multiline?: boolean; spot?: string; right?: React.ReactNode; left?: React.ReactNode }) {
  const ring = state === "focus" ? "ring-2 ring-[#6658EA]" : state === "error" ? "ring-[1.5px] ring-[#C2362B]" : "ring-1 ring-[#E6E6EC]";
  return (
    <div data-spot={spot}>
      <div className="mb-1.5 text-[13px] font-semibold text-[#3A3A44]">{label}</div>
      <div className={`flex gap-2 rounded-[10px] bg-[#fff] px-3.5 ${multiline ? "min-h-[72px] py-3" : "h-[46px] items-center"} ${ring}`}>
        {left}<span className={`flex-1 text-[14px] leading-[1.45] ${value ? "text-[#111114]" : "text-[#ABABB6]"}`}>{value || placeholder}</span>{right}
      </div>
      {helper && <div className="mt-1.5 text-[11.5px] leading-snug text-[#8A8A95]">{helper}</div>}
    </div>
  );
}

function StatusBar({ dark = true }: { dark?: boolean }) {
  return (
    <div className={`flex h-[46px] items-end justify-between px-7 pb-1 text-[15px] font-semibold ${dark ? "text-[#fff]" : "text-[#111114]"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 18 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="6" rx="1" /><rect x="10" y="2.5" width="3" height="8.5" rx="1" /><rect x="15" y="0" width="3" height="11" rx="1" /></svg>
        <svg width="24" height="12" viewBox="0 0 25 12" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" /></svg>
      </span>
    </div>
  );
}

/** Black onboarding bar: back chevron, optional close. */
function BackBar({ onBack, close }: { onBack?: () => void; close?: boolean }) {
  return (
    <div className="shrink-0 bg-[#0B0B0D]">
      <StatusBar />
      <div className="flex h-[44px] items-center justify-between px-4 text-[#fff]">
        <button type="button" onClick={onBack} aria-label="Back"><ChevronLeft size={22} /></button>
        {close && <X size={19} className="text-[#6B6B76]" />}
      </div>
    </div>
  );
}

/** Black app bar: logo, title or breadcrumb, right slot. */
function AppBar({ title, right, onLogo, spot }: { title: React.ReactNode; right?: React.ReactNode; onLogo?: () => void; spot?: string }) {
  return (
    <div className="shrink-0 bg-[#0B0B0D]">
      <StatusBar />
      <div className="flex h-[56px] items-center gap-3 px-4">
        <button type="button" data-spot={spot} onClick={onLogo} aria-label="My spaces" className="shrink-0"><Mark size={34} /></button>
        <div className="min-w-0 flex-1 truncate text-[16px] font-semibold text-[#fff]">{title}</div>
        {right}
      </div>
    </div>
  );
}
const Crumb = ({ a, b }: { a: string; b: string }) => <><span className="text-[#8476FF]">{a}</span><span className="text-[#8476FF]"> / </span><span>{b}</span></>;

// ── Molecules ─────────────────────────────────────────────────
export function Benefit({ icon, t, d }: { icon: React.ReactNode; t: string; d: string }) {
  return (
    <div className="flex items-center gap-3 px-3.5 py-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-[#EEECFD] text-[#6658EA]">{icon}</span>
      <div><div className="text-[13.5px] font-semibold text-[#111114]">{t}</div><div className="text-[12px] leading-snug text-[#8A8A95]">{d}</div></div>
    </div>
  );
}

export function KeyRow({ kind, value, revealed, onReveal }: { kind: "public" | "private"; value: string; revealed?: boolean; onReveal?: () => void }) {
  const pub = kind === "public";
  return (
    <div data-spot={pub ? "pubkey" : "privkey"} className={`flex items-start gap-3 rounded-[12px] bg-[#fff] p-3.5 ${pub ? "ring-1 ring-[#E6E6EC]" : "ring-[1.5px] ring-[#F3DDB4]"}`}>
      <span className={`grid size-9 shrink-0 place-items-center rounded-[9px] ${pub ? "bg-[#F0F0F4] text-[#8A8A95]" : "bg-[#FFF3DC] text-[#D89A2B]"}`}>{pub ? <User size={16} /> : <Lock size={16} />}</span>
      <div className="min-w-0 flex-1">
        <div className={`text-[13.5px] font-semibold ${pub ? "text-[#6658EA]" : "text-[#D8892B]"}`}>{pub ? "Public Key (npub)" : "Private Key (nsec)"}</div>
        <div className="mt-0.5 text-[11.5px] leading-snug text-[#7A7A85]">{pub ? "Share this freely. It is your identity on Nostr, like a username." : "Keep this secret. Never share it. Save it in a secure place like a password manager."}</div>
        <div className="mt-2 flex items-center gap-2 rounded-[8px] bg-[#F6F6F9] px-2.5 py-1.5">
          <code className="flex-1 truncate font-mono text-[11px] text-[#3A3A44]">{pub || revealed ? value : "nsec1 •••• •••• •••• ••••"}</code>
          {pub ? <Copy size={13} className="text-[#8A8A95]" /> : <button type="button" onClick={onReveal} aria-label="Show key" className="text-[#D8892B]">{revealed ? <EyeOff size={13} /> : <Eye size={13} />}</button>}
        </div>
      </div>
    </div>
  );
}

export function Check3({ t, d, state = "done", spot, icon }: { t: string; d: string; state?: "done" | "todo"; spot?: string; icon?: React.ReactNode }) {
  const done = state === "done";
  return (
    <div data-spot={spot} className={`flex items-center gap-3 rounded-[12px] bg-[#fff] px-3.5 py-3 ${done ? "ring-1 ring-[#E6E6EC]" : "ring-[1.5px] ring-[#F3DDB4]"}`}>
      <span className={`grid size-8 shrink-0 place-items-center rounded-[8px] ${done ? "bg-[#F0F0F4] text-[#6B6B76]" : "bg-[#FFF3DC] text-[#D89A2B]"}`}>{icon ?? <Check size={15} />}</span>
      <div className="min-w-0 flex-1"><div className="text-[13.5px] font-semibold text-[#111114]">{t}</div><div className="text-[11.5px] text-[#8A8A95]">{d}</div></div>
      {done ? <span className="grid size-[22px] place-items-center rounded-full bg-[#DFF3E7] text-[#22A06B]"><Check size={13} strokeWidth={3} /></span> : <span className="text-[12px] font-semibold text-[#D8892B]">Save now</span>}
    </div>
  );
}

export type Space = { name: string; icon: string; url: string; members: string; rooms: number; tags: string[]; last: string; time: string; unread?: number; about: string; list: string[] };
export const SPACES: Space[] = [
  { name: "Coracle Spaces", icon: "coracle", url: "meta.spaces.coracle.social", members: "248", rooms: 4, tags: ["Dev", "Hosting"], last: "sakshamjain: Hi @hodlbod, did you receive my proposal…", time: "9:24 PM", unread: 3, about: "Space for Flotilla, Zooid and Coracle hosting users", list: ["Development", "General", "Hosting", "Summer of bitcoin"] },
  { name: "Nostr Protocol", icon: "nostr", url: "relay.nostr.info", members: "1.8k", rooms: 7, tags: ["Protocol", "Dev"], last: "jb55: Check out the new NIP-44 encryption spec", time: "2h ago", about: "NIPs, relays and client development", list: ["General", "NIPs", "Relays", "Clients"] },
  { name: "Bitcoin Design", icon: "btcd", url: "bitcoindesign.net", members: "1.2k", rooms: 5, tags: ["Design", "Bitcoin"], last: "christoph: The new wallet UX guide is live!", time: "Yesterday", unread: 12, about: "An open community for designers building Bitcoin products", list: ["General", "Wallets", "Critiques"] },
  { name: "Creature Labs", icon: "creature", url: "creature.social", members: "412", rooms: 3, tags: ["Community"], last: "anon: Weekly build update is posted", time: "2 days ago", about: "Build updates and a place to hang out", list: ["Updates", "General"] },
  { name: "Plant Club", icon: "plant", url: "plants.relay.social", members: "96", rooms: 2, tags: ["Hobby"], last: "maya: Repotting day!", time: "Mon", about: "Growing things together", list: ["General"] },
];

export function SpaceIcon({ s, size = 44, ring }: { s: Space | string; size?: number; ring?: boolean }) {
  const n = typeof s === "string" ? s : s.icon;
  return <img src={ic(n)} alt="" className={`shrink-0 rounded-full ${ring ? "ring-[2.5px] ring-[#6658EA] ring-offset-2 ring-offset-[#F3F3F6]" : ""}`} style={{ width: size, height: size }} />;
}

/** A joined space in the My Spaces drawer, as in the Figma file; the open one expands. */
export function SpaceCard({ s, onJoin, spot, open, onToggle }: { s: Space; onJoin?: () => void; spot?: string; open?: boolean; onToggle?: () => void }) {
  return (
    <div data-spot={spot} onClick={onToggle} className={`flex gap-3 px-4 py-3.5 ${onToggle ? "cursor-pointer" : ""} ${open ? "bg-[#F3F1FE]" : "bg-[#fff]"}`}>
      <div className="relative h-fit"><SpaceIcon s={s} size={42} />{s.unread && <span className="absolute -right-1 -top-1 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#6658EA] px-1 text-[9.5px] font-bold text-[#fff] ring-2 ring-[#fff]">{s.unread}</span>}</div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2"><span className={`truncate text-[14.5px] font-semibold ${open ? "text-[#6658EA]" : "text-[#111114]"}`}>{s.name}</span><span className="shrink-0 text-[10.5px] text-[#9B9BA6]">{s.time}</span></div>
        <div className="truncate text-[11px] text-[#6658EA]">{s.url}</div>
        <div className="mt-1.5 line-clamp-1 text-[12.5px] text-[#4A4A55]">{s.last}</div>
        <div className="mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-[11px] text-[#9B9BA6]"><span>{s.members} members · {s.rooms} rooms</span><span className="ml-auto flex gap-1">{s.tags.map((t) => <Tag key={t} tone={open ? "brand" : "plain"}>{t}</Tag>)}</span></div>
        {open && <><p className="mt-2 text-[12px] leading-snug text-[#5B5B66]">{s.about}</p>
          <div className="mt-3 flex gap-2"><button type="button" onClick={(e) => { e.stopPropagation(); onJoin?.(); }} className="h-9 flex-1 rounded-[10px] bg-[#6658EA] text-[13px] font-semibold text-[#fff]">Open Space</button><span className="grid h-9 w-10 place-items-center rounded-[10px] bg-[#E9E8F2] text-[#5B5B66]"><MoreHorizontal size={16} /></span></div></>}
      </div>
    </div>
  );
}

/** The option card used on the dashboard and the Add a Space sheet. */
export function PathOption({ icon, t, d, onClick, primary, spot }: { icon: React.ReactNode; t: string; d: string; onClick?: () => void; primary?: boolean; spot?: string }) {
  return (
    <button type="button" data-spot={spot} onClick={onClick} className={`flex w-full items-center gap-3.5 rounded-[14px] p-4 text-left ${primary ? "bg-[#6658EA] text-[#fff] shadow-[0_10px_24px_-12px_rgba(102,88,234,.9)]" : "bg-[#fff] ring-1 ring-[#E6E6EC]"}`}>
      <span className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${primary ? "bg-[#fff]/18 text-[#fff]" : "bg-[#F2F2F6] text-[#5B5B66]"}`}>{icon}</span>
      <div className="min-w-0 flex-1"><div className={`text-[14.5px] font-semibold ${primary ? "" : "text-[#111114]"}`}>{t}</div><div className={`mt-0.5 text-[12px] leading-snug ${primary ? "text-[#fff]/80" : "text-[#7A7A85]"}`}>{d}</div></div>
      <ChevronRight size={17} className={primary ? "text-[#fff]/80" : "text-[#ABABB6]"} />
    </button>
  );
}

export function ClipBanner({ onPaste }: { onPaste?: () => void }) {
  return (
    <div data-spot="clip" className="flex items-center gap-3 rounded-[12px] bg-[#EEECFD] p-3">
      <Clipboard size={17} className="shrink-0 text-[#6658EA]" />
      <div className="min-w-0 flex-1"><div className="text-[12.5px] font-semibold text-[#2A2160]">Invite link found in your clipboard</div><div className="truncate font-mono text-[11px] text-[#6658EA]">coracle.social/join/LE753IA2</div></div>
      <button type="button" onClick={onPaste} className="h-8 rounded-full bg-[#6658EA] px-3.5 text-[12.5px] font-semibold text-[#fff]">Paste</button>
    </div>
  );
}

export function ErrorCard({ t, d, act, back, onAct, onBack }: { t: string; d: string; act: string; back: string; onAct?: () => void; onBack?: () => void }) {
  return (
    <div data-spot="error" className="rounded-[12px] bg-[#FDEDEB] p-3.5 ring-1 ring-[#F4C9C3]">
      <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#9F2A20]"><AlertTriangle size={15} />{t}</div>
      <div className="mt-1 text-[12.5px] leading-snug text-[#7A3B35]">{d}</div>
      <div className="mt-3 flex gap-2"><button type="button" onClick={onAct} className="h-8 rounded-full bg-[#C2362B] px-4 text-[12.5px] font-semibold text-[#fff]">{act}</button><button type="button" onClick={onBack} className="h-8 rounded-full px-3 text-[12.5px] font-semibold text-[#9F2A20]">{back}</button></div>
    </div>
  );
}

export function Organizer() {
  return (
    <div data-spot="organizer" className="rounded-[12px] bg-[#fff] p-3.5 ring-1 ring-[#E6E6EC]">
      <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#55555F]">Organizer</div>
      <div className="mt-2.5 flex items-center gap-2.5">
        <Avatar name="hodlbod" size={34} color="#4F7CF6" />
        <div className="min-w-0 flex-1"><div className="flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111114]">hodlbod <Tag tone="brand">● NIP-05</Tag></div><div className="truncate text-[11.5px] text-[#8A8A95]">hodlbod@coracle.social</div></div>
        <span className="grid size-6 place-items-center rounded-full ring-1 ring-[#BDB5F7] text-[#6658EA]"><Check size={13} strokeWidth={2.6} /></span>
      </div>
      <div className="mt-2.5 flex items-start gap-1.5 rounded-[8px] bg-[#F4F4F8] px-2.5 py-2 text-[10.5px] leading-snug text-[#6658EA]"><Info size={12} className="mt-[1px] shrink-0" />NIP-05 verified: this organizer&apos;s identity is confirmed by coracle.social</div>
    </div>
  );
}

export function RoomRow({ name, on, onClick, voice, badge, active, spot, d }: { name: string; on?: boolean; onClick?: () => void; voice?: boolean; badge?: string; active?: boolean; spot?: string; d?: string }) {
  return (
    <button type="button" data-spot={spot} onClick={onClick} className={`flex w-full items-center gap-2.5 text-left ${active ? "my-1 rounded-[10px] bg-[#E9E6FD] px-2.5 py-2.5" : "border-b border-[#E9E9EE] py-2.5 last:border-0"}`}>
      {voice ? <AudioLines size={15} className="text-[#6B6B76]" /> : <MessageSquare size={15} className={active ? "text-[#6658EA]" : "text-[#6B6B76]"} />}
      <span className="min-w-0 flex-1"><span className={`block text-[13.5px] ${active ? "font-semibold text-[#6658EA]" : "text-[#2A2A33]"}`}>{name}</span>{d && <span className="block text-[11px] text-[#9B9BA6]">{d}</span>}</span>
      {badge && <Tag tone="new">{badge}</Tag>}
      {active && <ChevronRight size={15} className="text-[#6658EA]" />}
      {on !== undefined && <span className={`grid size-[18px] place-items-center rounded-[5px] ${on ? "bg-[#6658EA] text-[#fff]" : "ring-1 ring-[#CFCFD8]"}`}>{on && <Check size={12} strokeWidth={3} />}</span>}
    </button>
  );
}

export function Message({ who, time, text, color }: { who: string; time: string; text: string; color?: string }) {
  return (
    <div className="flex gap-2.5 px-4 py-2">
      <Avatar name={who} size={30} color={color} />
      <div className="min-w-0"><div className="flex items-baseline gap-2"><span className="text-[13px] font-semibold" style={{ color: color ?? "#6658EA" }}>{who}</span><span className="text-[10.5px] text-[#9B9BA6]">{time}</span></div><p className="text-[13px] leading-[1.45] text-[#2A2A33]">{text}</p></div>
    </div>
  );
}

export function TabBar({ on = 0, onTab }: { on?: number; onTab?: (k: number) => void }) {
  const tabs = [{ t: "Home", I: HomeIc }, { t: "Explore", I: Search }, { t: "Notification", I: Bell }, { t: "Messages", I: Send }];
  return (
    <div data-spot="tabbar" className="absolute inset-x-0 bottom-0 z-10 flex h-[76px] items-start justify-around border-t border-[#E9E9EE] bg-[#fff] pt-2.5">
      {tabs.map((x, k) => <button type="button" key={x.t} onClick={() => onTab?.(k)} className={`flex flex-col items-center gap-1 text-[10px] ${k === on ? "font-semibold text-[#6658EA]" : "text-[#9B9BA6]"}`}><x.I size={20} fill={k === on ? "currentColor" : "none"} strokeWidth={1.8} />{x.t}</button>)}
    </div>
  );
}

/** "Your Community, Your Rules." banner from the Figma file. */
export function Banner({ h = 82 }: { h?: number }) {
  return (
    <div data-spot="banner" className="relative overflow-hidden rounded-[12px] bg-gradient-to-br from-[#7C6CFF] to-[#5A46E8]" style={{ height: h }}>
      <span className="absolute -right-4 -top-6 size-20 rotate-12 rounded-[18px] bg-[#fff]/10" /><span className="absolute right-14 top-8 size-12 rotate-[24deg] rounded-[12px] bg-[#fff]/8" /><span className="absolute -bottom-5 right-28 size-10 rounded-full bg-[#fff]/8" />
      <div className="absolute left-3.5 top-3 text-[16.5px] font-bold italic leading-[1.25] text-[#fff]">Your Community,<br />Your Rules.</div>
    </div>
  );
}

/** Left rail of joined spaces, expand button and FAB, as in the Figma file. */
function Rail({ onAdd, onExpand, list = SPACES, on = 0, onPick }: { onAdd?: () => void; onExpand?: () => void; list?: Space[]; on?: number; onPick?: (s: Space) => void }) {
  return (
    <div data-spot="rail" className="flex w-[64px] shrink-0 flex-col items-center gap-2.5 pt-3">
      {list.map((s) => <button type="button" key={s.icon} onClick={() => onPick?.(s)} aria-label={s.name} className="rounded-full transition active:scale-95"><SpaceIcon s={s} size={42} ring={SPACES.indexOf(s) === on} /></button>)}
      <span className="mt-auto" />
      <button type="button" onClick={onExpand} data-spot="expand" aria-label="Show my spaces" className="grid size-8 place-items-center rounded-full bg-[#fff] text-[#6658EA] ring-1 ring-[#CFCAF7]"><ChevronRight size={16} /></button>
      <button type="button" onClick={onAdd} data-spot="fab" aria-label="Add a space" className="mb-[88px] mt-2 grid size-11 place-items-center rounded-full bg-[#6658EA] text-[#fff] shadow-[0_8px_20px_-6px_rgba(102,88,234,.8)]"><Plus size={22} /></button>
    </div>
  );
}

// ── Screens ───────────────────────────────────────────────────
export type ScreenId = "welcome" | "account" | "profile" | "keys" | "ready" | "home" | "add" | "join" | "preview" | "joined" | "room" | "spaces" | "drawer" | "explore";
export type Go = (to: ScreenId, opts?: Partial<ProtoState>) => void;
export type ProtoState = { saved: boolean; skipped: boolean; later: boolean; pasted: boolean; broken: boolean; notify: boolean; reveal: boolean; rooms: boolean[]; from: "home" | "spaces"; fresh: boolean; intro: 0 | 1 | 2; joined: number[]; space: number; pick: number; room: string; open: number; topic: string };
/** fresh = a brand-new user in the prototype: only the space they just joined exists. */
export const START: ProtoState = { saved: false, skipped: false, later: false, pasted: false, broken: false, notify: true, reveal: false, rooms: [true, true], from: "home", fresh: false, intro: 0, joined: [0, 1, 2, 3, 4], space: 0, pick: 0, room: "Summer of bitcoin", open: 0, topic: "All" };
const mine = (st: ProtoState) => (st.joined.length ? st.joined : [0]).map((i) => SPACES[i]);
const short = (s: Space) => s.name.split(" ")[0];
const tab = (st: ProtoState, go: Go) => (k: number) => { if (k === 0) go(st.joined.length ? "spaces" : "home"); if (k === 1) go("explore"); };
type P = { st?: ProtoState; go?: Go };
const noop: Go = () => {};
const Screen = ({ children, bg = T.bg }: { children: React.ReactNode; bg?: string }) => <div className="relative flex h-[844px] w-[390px] flex-col overflow-hidden font-sans antialiased" style={{ background: bg }}>{children}</div>;
const Label = ({ children }: { children: React.ReactNode }) => <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#55555F]">{children}</div>;

/** A1 · Welcome. Kept: layout, logo glow, two buttons. Fixed: tagline, button emphasis, legible legal line. */
export function Welcome({ go = noop }: P) {
  return (
    <Screen bg="#0B0B0D">
      <StatusBar />
      <div className="pointer-events-none absolute left-1/2 top-[150px] size-[340px] -translate-x-1/2 rounded-full bg-[#5A46E8]/25 blur-[70px]" />
      <div className="relative mt-[150px] flex flex-col items-center px-8 text-center">
        <Mark size={76} />
        <h1 className="mt-7 text-[32px] font-bold leading-[1.15] text-[#fff]">Welcome to<br />Flotilla</h1>
        <p data-spot="tagline" className="mt-4 text-[15.5px] leading-snug text-[#A9A9B4]">Chat for communities you own.<br />No ads, no algorithms.</p>
      </div>
      <div data-spot="create" className="relative mt-auto flex flex-col gap-3 px-6 pb-6">
        <Button onClick={() => go("account")} icon={<Plus size={17} />}>Create an account</Button>
        <Button kind="dark" icon={<LogIn size={17} />}>Log in</Button>
      </div>
      <p data-spot="legal" className="relative px-8 pb-10 text-center text-[11.5px] leading-snug text-[#7A7A85]">By continuing you agree to our <span className="text-[#8476FF] underline">Terms</span> and <span className="text-[#8476FF] underline">Privacy Policy</span></p>
    </Screen>
  );
}

/** A2 · Sign up with Nostr. Kept: title, benefits card, email first. Fixed: readable intro, key path marked advanced. */
export function Account({ go = noop }: P) {
  return (
    <Screen>
      <BackBar onBack={() => go("welcome")} />
      <div className="flex flex-1 flex-col px-5 pt-6">
        <StepDots n={1} />
        <div className="mt-7 flex justify-center"><Mark size={46} light /></div>
        <h1 data-spot="title" className="mt-4 text-center text-[23px] font-bold text-[#111114]">Sign up with Nostr</h1>
        <p data-spot="intro" className="mx-auto mt-2 max-w-[300px] text-center text-[13px] leading-snug text-[#6B6B76]">Nostr is an open network. Your account belongs to you, not to Flotilla, and works in any Nostr app.</p>
        <div data-spot="benefits" className="mt-6 divide-y divide-[#EEEEF2] rounded-[14px] bg-[#fff] ring-1 ring-[#E6E6EC]">
          <Benefit icon={<ShieldCheck size={15} />} t="Your keys, your identity" d="No central server controls your account" />
          <Benefit icon={<KeyRound size={15} />} t="Censorship resistant" d="Your community, your rules" />
          <Benefit icon={<User size={15} />} t="Portable identity" d="Take your identity anywhere on Nostr" />
        </div>
        <div className="mt-6 flex flex-col gap-2.5">
          <Button spot="email" onClick={() => go("profile")} icon={<Mail size={17} />}>Sign up with email</Button>
          <Button spot="advanced" kind="secondary" icon={<KeyRound size={16} />}>Generate a key <span className="font-normal text-[#9B9BA6]">· advanced</span></Button>
        </div>
        <p className="mt-5 text-center text-[13px] text-[#6B6B76]">Already have an account? <span className="font-semibold text-[#6658EA]">Log in instead</span></p>
      </div>
    </Screen>
  );
}

/** A3/A4 · Create a Profile. Kept: layout and copy. Fixed: whole avatar tappable, buttons stay above the keyboard. */
export function Profile({ go = noop }: P) {
  return (
    <Screen>
      <BackBar onBack={() => go("account")} />
      <div className="flex flex-1 flex-col px-5 pt-6">
        <StepDots n={2} />
        <h1 className="mt-6 text-[23px] font-bold text-[#111114]">Create a Profile</h1>
        <p data-spot="privacy" className="mt-1.5 text-[13px] leading-snug text-[#6B6B76]">Give people something to go on, but remember, profiles are public. Be careful about sharing sensitive information.</p>
        <button type="button" data-spot="avatar" className="mx-auto mt-6 flex flex-col items-center">
          <span className="relative grid size-[92px] place-items-center rounded-full bg-gradient-to-br from-[#7C6CFF] to-[#5A46E8] text-[34px] font-bold text-[#fff]">M
            <span className="absolute bottom-0 right-0 grid size-7 place-items-center rounded-full bg-[#6658EA] text-[#fff] ring-[3px] ring-[#F3F3F6]"><Camera size={13} /></span></span>
          <span className="mt-2 text-[12px] font-semibold text-[#6658EA]">Change avatar</span>
        </button>
        <div className="mt-5 flex flex-col gap-4">
          <Field spot="nickname" label="Nickname" value="Mohit Singh" helper={<span className="text-[#1E8A54]">Looks good! This is how you&apos;ll appear in spaces.</span>} />
          <Field spot="about" label="About You" multiline state="focus" value="Hey there! I am a Bitcoin designer exploring Nostr tools." />
        </div>
      </div>
      {/* the keyboard is up: buttons ride on top of it instead of under it */}
      <div data-spot="sticky" className="flex gap-2.5 bg-[#F3F3F6] px-5 pb-3 pt-3"><div className="w-[38%]"><Button kind="secondary" onClick={() => go("account")}>Go back</Button></div><Button onClick={() => go("keys")}>Create Account →</Button></div>
      <Keyboard />
    </Screen>
  );
}
function Keyboard() {
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
  return (
    <div className="shrink-0 bg-[#2B2B2E] px-1 pb-6 pt-2">
      {rows.map((r, k) => <div key={r} className="mb-2 flex justify-center gap-[5px]">{k === 2 && <span className="h-[40px] w-[42px] rounded-[6px] bg-[#4A4A4E]" />}{[...r].map((c) => <span key={c} className="grid h-[40px] w-[33px] place-items-center rounded-[6px] bg-[#58585C] text-[17px] text-[#fff]">{c}</span>)}{k === 2 && <span className="h-[40px] w-[42px] rounded-[6px] bg-[#4A4A4E]" />}</div>)}
      <div className="flex gap-[5px] px-1"><span className="h-[40px] w-[86px] rounded-[6px] bg-[#4A4A4E]" /><span className="grid h-[40px] flex-1 place-items-center rounded-[6px] bg-[#58585C] text-[13px] text-[#ccc]">English</span><span className="h-[40px] w-[86px] rounded-[6px] bg-[#4A4A4E]" /></div>
    </div>
  );
}

/** A5 · Your Keys are Ready. Kept: copy, two key cards, warning. Fixed: encrypted option explained, a way past Continue. */
export function Keys({ st = START, go = noop }: P) {
  const ready = st.saved || st.later;
  return (
    <Screen>
      <BackBar onBack={() => go("profile")} close />
      <div className="flex flex-1 flex-col px-5 pt-5">
        <StepDots n={3} />
        <div className="mx-auto mt-5 grid size-[62px] place-items-center rounded-[16px] bg-[#FFEBC2] text-[#E0A22B] ring-1 ring-[#F7D896]"><KeyRound size={28} /></div>
        <h1 className="mt-4 text-center text-[23px] font-bold text-[#111114]">Your Keys are Ready!</h1>
        <p data-spot="why" className="mx-auto mt-1.5 max-w-[310px] text-center text-[12.5px] leading-snug text-[#6B6B76]">A key pair has two parts: your <b className="text-[#6658EA]">public key</b> identifies your account, while your <b className="text-[#D8892B]">private key</b> works like a master password.</p>
        <div className="mt-4 flex flex-col gap-2.5">
          <KeyRow kind="public" value="npub1q8m4zx…v7w4k" />
          <KeyRow kind="private" value="nsec1x9w3…r2d8" revealed={st.reveal} onReveal={() => go("keys", { reveal: !st.reveal })} />
        </div>
        {st.later && !st.saved ? (
          <div data-spot="later-warn" className="mt-3 flex items-start gap-2 rounded-[10px] bg-[#FFF1E2] p-3 text-[11.5px] leading-snug text-[#8A3D10] ring-1 ring-[#F6D3AE]"><AlertTriangle size={14} className="mt-[1px] shrink-0" /><span><b>Until you save it, this account can&apos;t be recovered.</b> We&apos;ll keep reminding you in Settings → Keys.</span></div>
        ) : (
          <div className="mt-3 flex items-start gap-2 rounded-[10px] bg-[#FFF6E8] p-3 text-[11.5px] leading-snug text-[#A0641B] ring-1 ring-[#F3DDB4]"><AlertTriangle size={14} className="mt-[1px] shrink-0" />There&apos;s no &ldquo;forgot password&rdquo; on Nostr. Save your private key somewhere safe.</div>
        )}
        <div data-spot="save" className="mt-3">
          <button type="button" onClick={() => go("keys", { saved: true })} className={`flex h-[50px] w-full items-center justify-center gap-2 rounded-[12px] text-[15px] font-semibold ${st.saved ? "bg-[#E2F5EA] text-[#1E8A54]" : "bg-[#6658EA] text-[#fff]"}`}>
            {st.saved ? <><Check size={17} strokeWidth={2.6} />Key saved to Downloads</> : <><Download size={17} />Download my key</>}
          </button>
          {!st.saved && <button type="button" onClick={() => go("keys", { saved: true })} className="mt-2 w-full text-center text-[12.5px] font-medium text-[#6658EA]">Download an encrypted version <span className="text-[#9B9BA6]">· locked with a password</span></button>}
        </div>
        <div data-spot="continue" className="mt-auto pb-8 pt-3">
          <div className="flex gap-2.5"><div className="w-[38%]"><Button kind="secondary" onClick={() => go("profile")}>Go back</Button></div><Button kind={ready ? "primary" : "disabled"} onClick={() => go("ready", st.saved ? {} : { skipped: true })}>Continue</Button></div>
          {!st.saved && !st.later && <button type="button" data-spot="later" onClick={() => go("keys", { later: true })} className="mt-2 h-8 w-full text-[12.5px] font-semibold text-[#6B6B76]">I&apos;ll save it later</button>}
        </div>
      </div>
    </Screen>
  );
}

/** A6 · You are all set! Kept: receipt layout. Fixed: a skipped key stays flagged. */
export function Ready({ st = START, go = noop }: P) {
  return (
    <Screen>
      <BackBar />
      <div className="flex flex-1 flex-col px-5 pt-7">
        <StepDots n={4} />
        <div className="relative mx-auto mt-6 grid size-[86px] place-items-center rounded-full bg-[#E9F7EF] ring-[3px] ring-[#5CC48B]">
          <Check size={38} strokeWidth={2.6} className="text-[#22A06B]" />
          <span className="absolute -right-0.5 -top-0.5 grid size-6 place-items-center rounded-full bg-[#6658EA] text-[#fff] ring-2 ring-[#F3F3F6]"><ShieldCheck size={12} /></span>
        </div>
        <h1 className="mt-5 text-center text-[26px] font-bold text-[#111114]">You are all set!</h1>
        <p className="mx-auto mt-2 max-w-[300px] text-center text-[13.5px] leading-relaxed text-[#6B6B76]">You have created your profile and your keys, and you are ready to start chatting, all without asking permission!</p>
        <div data-spot="receipt" className="mt-6 flex flex-col gap-2.5">
          <Check3 icon={<User size={15} />} t="Profile created" d="Mohit Singh" />
          <Check3 spot="keystate" icon={<KeyRound size={15} />} t={st.skipped ? "Key not saved yet" : "Keys saved"} d={st.skipped ? "You can't recover this account until you do" : "Backup stored securely"} state={st.skipped ? "todo" : "done"} />
          <Check3 icon={<ShieldCheck size={15} />} t="Nostr identity ready" d="Your decentralized profile is live" />
        </div>
        <div className="mt-auto pb-10"><Button spot="next" onClick={() => go("home")}>Go to Dashboard →</Button></div>
      </div>
    </Screen>
  );
}

/** A7 · Welcome dashboard. Kept: GET STARTED cards. Fixed: Explore is the highlighted path, with real spaces under it. */
export function Home({ st = START, go = noop }: P) {
  return (
    <Screen>
      <BackBar onBack={() => go("ready")} />
      <div className="flex-1 overflow-hidden px-5 pb-[90px] pt-5">
        <div className="flex flex-col items-center text-center"><Mark size={44} light /><div className="mt-3 text-[24px] font-bold leading-tight text-[#111114]">Welcome to<br />Flotilla</div>
          <p className="mt-2 max-w-[300px] text-[12.5px] leading-snug text-[#6B6B76]">From your dashboard, you can use invite links, discover community spaces, and keep up to date with groups you&apos;ve joined.</p></div>
        <div className="mt-5"><Label>Get started</Label></div>
        <div data-spot="paths" className="mt-2.5 flex flex-col gap-2.5">
          <PathOption icon={<MessageSquare size={18} />} t="Add a space" d="Use an invite link, or create your own space." onClick={() => go("add", { from: "home" })} />
          <PathOption icon={<Send size={17} />} t="Start a conversation" d="Use Nostr's encrypted group chats to stay in touch." />
          <PathOption spot="explore" primary icon={<Search size={18} />} t="Explore spaces" d="Discover public communities on the Nostr network." onClick={() => go("explore")} />
        </div>
        <button type="button" data-spot="directory" onClick={() => go("explore")} className="mt-3 flex w-full items-center gap-2 rounded-[12px] bg-[#fff] p-2.5 text-left ring-1 ring-[#E6E6EC]">
          <div className="flex -space-x-2">{SPACES.slice(0, 4).map((x) => <span key={x.icon} className="rounded-full ring-2 ring-[#fff]"><SpaceIcon s={x} size={26} /></span>)}</div>
          <span className="flex-1 text-[11.5px] leading-snug text-[#5B5B66]">Popular now: <b className="text-[#111114]">Coracle</b>, <b className="text-[#111114]">Bitcoin Design</b> +40</span>
          <ChevronRight size={15} className="text-[#ABABB6]" />
        </button>
      </div>
      <TabBar on={0} onTab={tab(st, go)} />
    </Screen>
  );
}

/** New · Explore spaces: the public directory behind every "browse" path. */
export function Explore({ st = START, go = noop }: P) {
  const topics = ["All", "Dev", "Design", "Bitcoin", "Community"];
  const shown = SPACES.filter((x) => st.topic === "All" || x.tags.includes(st.topic) || (st.topic === "Community" && x.tags.includes("Hobby")));
  return (
    <Screen>
      <div className="shrink-0 bg-[#0B0B0D]"><StatusBar /><div className="flex h-[56px] items-center gap-2 px-3"><button type="button" onClick={() => go(st.joined.length ? "spaces" : "home")} aria-label="Back" className="grid size-9 place-items-center text-[#fff]"><ChevronLeft size={22} /></button><span className="text-[16px] font-semibold text-[#fff]">Explore spaces</span></div></div>
      <div className="flex-1 overflow-hidden px-4 pb-[90px] pt-3">
        <div className="flex h-10 items-center gap-2 rounded-full bg-[#fff] px-3.5 text-[13px] text-[#ABABB6] ring-1 ring-[#E6E6EC]"><Search size={15} />Search public spaces</div>
        <div data-spot="topics" className="mt-3 flex gap-1.5">{topics.map((t) => <button type="button" key={t} onClick={() => go("explore", { topic: t })} className={`h-8 rounded-full px-3 text-[12px] font-semibold ${st.topic === t ? "bg-[#6658EA] text-[#fff]" : "bg-[#fff] text-[#55555F] ring-1 ring-[#E6E6EC]"}`}>{t}</button>)}</div>
        <div className="mt-3"><Label>{shown.length} public spaces</Label></div>
        <div data-spot="directory-list" className="mt-2 flex flex-col gap-2">
          {shown.map((x) => { const i = SPACES.indexOf(x); const j = st.joined.includes(i); return (
            <button type="button" key={x.icon} data-spot={i === 0 ? "pickspace" : undefined} onClick={() => go(j ? "spaces" : "preview", j ? { space: i } : { pick: i })} className="flex items-center gap-3 rounded-[12px] bg-[#fff] p-3 text-left ring-1 ring-[#E6E6EC]">
              <SpaceIcon s={x} size={40} />
              <div className="min-w-0 flex-1"><div className="truncate text-[14px] font-semibold text-[#111114]">{x.name}</div><div className="truncate text-[11.5px] text-[#7A7A85]">{x.about}</div>
                <div className="mt-1 flex items-center gap-1.5 text-[10.5px] text-[#9B9BA6]">{x.members} members{x.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div></div>
              {j ? <Tag tone="ok">Joined</Tag> : <span className="rounded-full bg-[#EEECFD] px-3 py-1.5 text-[12px] font-semibold text-[#6658EA]">Preview</span>}
            </button>); })}
        </div>
      </div>
      <TabBar on={1} onTab={tab(st, go)} />
    </Screen>
  );
}

/** A8/B1 · Space home. Kept as designed: rail, banner, rooms, FAB. Fixed: every room has an icon. */
export function Spaces({ st = START, go = noop }: P) {
  const cur = SPACES[st.space] ?? SPACES[0];
  return (
    <Screen>
      <AppBar spot="logo" onLogo={() => go("drawer", { open: st.space })} title={<Crumb a="Spaces" b={short(cur)} />} right={<Settings size={21} className="text-[#6B6B76]" />} />
      <div className="flex min-h-0 flex-1">
        <Rail list={mine(st)} on={st.space} onPick={(x) => go("spaces", { space: SPACES.indexOf(x) })} onAdd={() => go("add", { from: "spaces" })} onExpand={() => go("drawer", { open: st.space })} />
        <div className="min-w-0 flex-1 pr-4 pt-3">
          <Banner />
          <div className="mt-3"><div className="text-[16px] font-bold text-[#111114]">{cur.name}</div><div className="text-[11.5px] text-[#6658EA]">{cur.url}</div></div>
          <div className="mt-3 flex h-10 items-center gap-2 rounded-full bg-[#fff] px-3.5 text-[13px] text-[#ABABB6] ring-1 ring-[#E6E6EC]"><Search size={15} />Search</div>
          <div className="mt-3 rounded-[10px] bg-[#E9E9EE] px-3 py-2.5 text-[12.5px] text-[#5B5B66]">Recent Activity</div>
          <div className="mt-4"><Label>Rooms</Label></div>
          <div data-spot="rooms" className="mt-1">
            {cur.list.map((r, k) => <RoomRow key={r} name={r} badge={k === cur.list.length - 1 && cur.list.length > 2 ? "NEW" : undefined} active={k === cur.list.length - 1 && cur.list.length > 2} onClick={() => go("room", { room: r, intro: 0 })} />)}
          </div>
          <div className="mt-4"><Label>Voice rooms</Label></div>
          <RoomRow name="Voice Chat" voice />
        </div>
      </div>
      <TabBar on={0} onTab={tab(st, go)} />
    </Screen>
  );
}

/** B2 · My Spaces drawer. Kept: card layout and the expanded open space. Fixed: tidy meta line, Explore next to Add. */
export function Drawer({ st = START, go = noop }: P) {
  const list = mine(st).slice(0, 4);
  return (
    <Screen>
      <div className="pointer-events-none absolute inset-0"><Spaces st={st} /></div>
      <div className="absolute inset-0 z-20 bg-[#000]/45" onClick={() => go("spaces")} />
      <div className="absolute inset-x-0 top-0 z-40 bg-[#0B0B0D]"><StatusBar /></div>
      <div data-spot="drawer" className="absolute inset-y-0 left-0 z-30 flex w-[318px] flex-col bg-[#fff] shadow-2xl">
        <div className="shrink-0 bg-[#0B0B0D]"><div className="h-[46px]" /><div className="flex h-[56px] items-center gap-3 px-4"><Mark size={34} /><span className="flex-1 text-[16px] font-semibold text-[#fff]">My Spaces</span><button type="button" onClick={() => go("spaces")} aria-label="Close" className="grid size-8 place-items-center rounded-full bg-[#2A2A2E] text-[#fff]"><X size={16} /></button></div></div>
        <div className="flex items-center justify-between px-4 pb-1.5 pt-3.5"><Label>Joined spaces</Label><Tag tone="brand">{mine(st).length}</Tag></div>
        <div data-spot="list" className="flex-1 divide-y divide-[#EEEEF2] overflow-hidden">
          {list.map((x, k) => { const i = SPACES.indexOf(x); return <SpaceCard key={x.name} s={x} open={st.open === i} onToggle={() => go("drawer", { open: i })} onJoin={() => go("spaces", { space: i })} spot={k === 1 ? "card" : undefined} />; })}
          {list.length < 3 && <button type="button" onClick={() => go("explore")} className="m-4 flex w-[calc(100%-2rem)] items-center gap-3 rounded-[12px] border border-dashed border-[#CFCAF7] p-3 text-left"><Compass size={18} className="text-[#6658EA]" /><span className="text-[12.5px] leading-snug text-[#5B5B66]"><b className="text-[#111114]">Find more spaces</b><br />Browse public communities on Nostr</span></button>}
        </div>
        <div data-spot="drawer-actions" className="flex shrink-0 gap-2 border-t border-[#EEEEF2] bg-[#fff] p-3 pb-8">
          <button type="button" onClick={() => go("add", { from: "spaces" })} className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[12px] bg-[#F2F1FB] text-[13px] font-semibold text-[#6658EA]"><Plus size={16} />Add a new space</button>
          <button type="button" onClick={() => go("explore")} aria-label="Explore" className="grid h-11 w-12 place-items-center rounded-[12px] bg-[#F2F1FB] text-[#6658EA]"><Search size={16} /></button>
        </div>
      </div>
    </Screen>
  );
}

/** B3 · Add a Space sheet. Kept: sheet and both options. Fixed: a third path for people without a link. */
export function Add({ st = START, go = noop }: P) {
  const back = st.from === "spaces" ? "spaces" : "home";
  return (
    <Screen>
      {/* the sheet opens over the screen it was opened from: the dashboard for a new user */}
      <div className="pointer-events-none absolute inset-0">{back === "home" ? <Home /> : <Spaces st={st} />}</div>
      <div className="absolute inset-0 z-20 bg-[#000]/45" onClick={() => go(back)} />
      <div className="absolute inset-x-0 bottom-0 z-30 rounded-t-[22px] bg-[#fff] px-5 pb-10 pt-2.5">
        <button type="button" onClick={() => go(back)} aria-label="Close" className="mx-auto block h-1 w-10 rounded-full bg-[#D6D6DE]" />
        <div className="mt-4 text-[19px] font-bold text-[#111114]">Add a Space</div>
        <p className="mt-1 text-[12.5px] leading-snug text-[#6B6B76]">Spaces are places where communities come together to work, play, and hang out.</p>
        <div data-spot="sheet" className="mt-4 flex flex-col gap-2.5">
          <PathOption spot="joinpath" primary icon={<JoinIc size={18} />} t="Join a space" d="Enter an invite link to join an existing space" onClick={() => go("join", { pasted: false, broken: false })} />
          <PathOption spot="browse" icon={<Compass size={18} />} t="Browse public spaces" d="No invite? Join an open community" onClick={() => go("explore")} />
          <PathOption icon={<Plus size={18} />} t="Create a space" d="Just a few questions and you will be on your way" />
        </div>
      </div>
    </Screen>
  );
}

/** B4/B5 · Join a Space. Kept: copy, field, QR button. Fixed: clipboard paste, validation, an error with a way out. */
export function Join({ st = START, go = noop }: P) {
  const filled = st.pasted;
  return (
    <Screen>
      <div className="shrink-0 bg-[#0B0B0D]"><StatusBar /><div className="flex h-[56px] items-center gap-2 px-3"><button type="button" onClick={() => go("add")} aria-label="Back" className="grid size-9 place-items-center text-[#fff]"><ChevronLeft size={22} /></button><span className="text-[16px] font-semibold text-[#fff]">Join a Space</span></div></div>
      <div className="flex flex-1 flex-col px-5 pt-5">
        <p className="text-[13px] leading-snug text-[#6B6B76]">Enter a relay URL or invite link below to join an existing space.</p>
        {!filled && <div className="mt-4"><ClipBanner onPaste={() => go("join", { pasted: true, broken: false })} /></div>}
        <div className="mt-4">
          <Field spot="field" label="Invite Link" value={filled ? (st.broken ? "coracle.socal/jion/LE7" : "coracle.social/join/LE753IA2") : ""} placeholder="Paste invite link here"
            state={filled ? (st.broken ? "error" : "ok") : undefined} left={<Link2 size={15} className="text-[#9B9BA6]" />} right={filled && !st.broken ? <Check size={16} className="text-[#1E8A54]" /> : undefined}
            helper={filled && !st.broken ? <span className="font-semibold text-[#1E8A54]">Coracle Spaces · 248 members · link is valid</span> : "e.g. coracle.social/join/… · preview loads after pasting"} />
        </div>
        {filled && st.broken && <div className="mt-3"><ErrorCard t="This link doesn't point to a space" d="It may be mistyped or expired. Paste it again, or ask the organizer for a new one." act="Paste again" back="Browse instead" onAct={() => go("join", { broken: false })} onBack={() => go("explore")} /></div>}
        <button type="button" data-spot="qr" onClick={() => go("join", { pasted: true, broken: false })} className="mt-3 flex h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#fff] text-[13.5px] text-[#3A3A44] ring-1 ring-[#E6E6EC]"><QrCode size={16} />Scan QR code instead</button>
        <button type="button" data-spot="browse" onClick={() => go("explore")} className="mt-4 text-center text-[12.5px] text-[#6B6B76]">No link? <span className="font-semibold text-[#6658EA]">Browse public spaces</span></button>
        <div className="mt-auto pb-10">
          <Button kind={filled && !st.broken ? "primary" : "disabled"} onClick={() => go("preview", { pick: 0 })}>Preview space</Button>
          {filled && !st.broken && <button type="button" onClick={() => go("join", { broken: true })} className="mt-1 h-8 w-full text-[11.5px] text-[#ABABB6]">Try a broken link</button>}
        </div>
      </div>
    </Screen>
  );
}

/** B5 · You are about to join. Kept as designed. Fixed: topic tags under the name instead of a wss:// address. */
export function Preview({ st = START, go = noop }: P) {
  const x = SPACES[st.pick] ?? SPACES[0];
  const join = () => go("joined", { joined: st.joined.includes(st.pick) ? st.joined : [...st.joined, st.pick], space: st.pick, open: st.pick });
  return (
    <Screen>
      <div className="shrink-0 bg-[#0B0B0D]"><StatusBar /><div className="flex h-[56px] items-center gap-2 px-3"><button type="button" onClick={() => go(st.pasted && st.pick === 0 ? "join" : "explore")} aria-label="Back" className="grid size-9 place-items-center text-[#fff]"><ChevronLeft size={22} /></button><span className="text-[16px] font-semibold text-[#fff]">You are about to join</span></div></div>
      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-3">
        <Banner h={74} />
        <div data-spot="facts" className="px-1">
          <div className="flex items-center gap-3"><SpaceIcon s={x} size={44} />
            <div className="min-w-0 flex-1"><div className="text-[16px] font-bold text-[#111114]">{x.name}</div>
              <div className="mt-1 flex flex-wrap gap-1.5"><Tag tone="ok">● Public</Tag><Tag><Users size={10} />Open membership</Tag>{x.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div></div></div>
          <div className="mt-2 flex gap-4 text-[11.5px] text-[#6B6B76]"><span className="flex items-center gap-1"><Users size={12} />{x.members} members</span><span className="flex items-center gap-1"><MessageSquare size={12} />{x.list.length} rooms</span><span className="flex items-center gap-1 text-[#1E8A54]">● 12 active now</span></div>
        </div>
        <div className="rounded-[12px] bg-[#fff] p-3.5 ring-1 ring-[#E6E6EC]"><Label>About this space</Label><p className="mt-1.5 text-[12.5px] leading-snug text-[#2A2A33]">{st.pick === 0 ? "A space for users of Flotilla, Zooid, and Coracle hosting. Join to connect, get support, and collaborate with the community." : x.about + ". Join to meet the community and follow along."}</p></div>
        <Organizer />
        <div data-spot="rooms" className="rounded-[12px] bg-[#fff] px-3.5 pt-3 ring-1 ring-[#E6E6EC]"><Label>Rooms in this space</Label>
          {x.list.slice(0, 2).map((r) => <RoomRow key={r} name={r} />)}
        </div>
        <div data-spot="notify" className="flex items-center gap-3 rounded-[12px] bg-[#fff] px-3.5 py-3 ring-1 ring-[#E6E6EC]"><span className="flex-1 text-[13.5px] text-[#111114]">Enable notifications</span><Toggle on={st.notify} onClick={() => go("preview", { notify: !st.notify })} /></div>
        <div className="mt-auto pb-9"><Button spot="join" onClick={join}>Join Space</Button></div>
      </div>
    </Screen>
  );
}

/** B6 · Success modal. Kept: modal over the preview. Fixed: copy that names what just happened, CTA into the room. */
export function Joined({ st = START, go = noop }: P) {
  const x = SPACES[st.pick] ?? SPACES[0];
  return (
    <Screen>
      <div className="pointer-events-none absolute inset-0"><Preview st={st} /></div>
      <div className="absolute inset-0 bg-[#000]/50" />
      <div data-spot="joined" className="absolute inset-x-9 top-[262px] rounded-[18px] bg-[#fff] px-6 pb-6 pt-7 text-center shadow-2xl">
        <div className="mx-auto grid size-[60px] place-items-center rounded-full bg-[#E9F7EF] ring-[2.5px] ring-[#5CC48B]"><Check size={28} strokeWidth={2.6} className="text-[#22A06B]" /></div>
        <div className="mt-4 text-[19px] font-bold text-[#111114]">You&apos;ve joined!</div>
        <p className="mt-1.5 text-[12.5px] leading-snug text-[#6B6B76]">You&apos;re now a member of {x.list.length} rooms{st.notify ? ", and notifications are on" : ""}.</p>
        <div className="mt-1.5 text-[13px] font-semibold text-[#6658EA]">Welcome to {x.name}</div>
        <div className="mt-5"><Button spot="explore-space" onClick={() => go("room", { room: x.list.includes("General") ? "General" : x.list[0], intro: 0 })}>Go to {x.list.includes("General") ? "General" : x.list[0]}</Button></div>
        <button type="button" onClick={() => go("spaces")} className="mt-2 h-8 w-full text-[12.5px] font-semibold text-[#6B6B76]">See all rooms</button>
      </div>
    </Screen>
  );
}

/** B8 · Inside the room. Kept as designed. Fixed: the intro prompt is a real card with an action. */
export function Room({ st = START, go = noop }: P) {
  const draft = "Hi everyone! I'm Mohit, a Bitcoin designer exploring Nostr tools. Glad to be here.";
  return (
    <Screen bg="#fff">
      <div className="shrink-0 bg-[#0B0B0D]"><StatusBar /><div className="flex h-[56px] items-center gap-2 px-3">
        <button type="button" data-spot="back" onClick={() => go("spaces", { intro: 0 })} aria-label="Back" className="grid size-9 place-items-center text-[#8476FF]"><ChevronLeft size={22} /></button>
        <span className="flex-1 truncate text-[16px] font-semibold text-[#fff]"><Crumb a={short(SPACES[st.space] ?? SPACES[0])} b={st.room} /></span><Search size={18} className="text-[#6B6B76]" /><MoreHorizontal size={18} className="ml-3 text-[#6B6B76]" /></div></div>
      {st.intro < 2 && <div data-spot="unread" className="flex items-center justify-between bg-[#7566F0] px-4 py-2 text-[12px] font-semibold text-[#fff]">25+ new messages since 10:41 PM<X size={15} /></div>}
      <div className="flex flex-1 flex-col justify-end overflow-hidden pb-1">
        {st.intro < 2 && <div data-spot="divider" className="my-2 flex items-center gap-3 px-4 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#D2453A]"><span className="h-px flex-1 bg-[#F3C3BE]" />New messages<span className="h-px flex-1 bg-[#F3C3BE]" /></div>}
        {st.intro < 2 && <Message who="hodlbod" time="Yesterday at 9:15 PM" color="#4F7CF6" text="I have been testing the platform while wrapping up my semester. Just opened an issue #241 documenting a scroll bug I have been facing constantly." />}
        <Message who="bhoomiv" time="Yesterday at 9:18 PM" color="#22A06B" text="Thank you! Threads definitely need some love." />
        <div className="my-1.5 text-center text-[10.5px] text-[#9B9BA6]">Today</div>
        <Message who="hodlbod" time="Today at 9:24 PM" color="#4F7CF6" text="@bhoomiv have sent you my proposal. Thanks!" />
        <Message who="sakshamjain" time="Today at 9:24 PM" color="#E5A12B" text="Hi @hodlbod, did you receive my proposal via email? I sent it to you yesterday!" />
        {st.intro === 2 && <>
          <div data-spot="posted" className="mx-2 rounded-[12px] bg-[#F3F1FE]"><Message who="Mohit Singh" time="Just now" color="#6658EA" text={draft} /></div>
          <Message who="hodlbod" time="Just now" color="#4F7CF6" text="Welcome Mohit! 👋 Glad you found us. #general has the program schedule." />
        </>}
      </div>
      <div className="border-t border-[#EEEEF2] px-3 pb-8 pt-2.5">
        {st.intro === 0 && (
          <div data-spot="intro" className="mb-2.5 flex items-center gap-3 rounded-[12px] bg-[#F3F1FE] p-2.5 ring-1 ring-[#E0DCFB]">
            <span className="grid size-8 place-items-center rounded-full bg-[#6658EA] text-[#fff]"><Smile size={16} /></span>
            <div className="min-w-0 flex-1"><div className="text-[13px] font-semibold text-[#2A2160]">Introduce yourself</div><div className="text-[11.5px] text-[#6658EA]">Say who you are and what brought you here</div></div>
            <button type="button" onClick={() => go("room", { intro: 1 })} className="h-8 rounded-full bg-[#6658EA] px-3.5 text-[12px] font-semibold text-[#fff]">Write</button>
          </div>
        )}
        {st.intro === 1 ? (
          <div data-spot="compose" className="rounded-[14px] bg-[#F2F2F6] p-3 ring-2 ring-[#6658EA]">
            <div className="text-[10.5px] font-semibold text-[#6658EA]">A starter, edit it to sound like you</div>
            <p className="mt-1 text-[13px] leading-snug text-[#111114]">{draft}</p>
            <div className="mt-2.5 flex items-center justify-between"><span className="flex gap-2 text-[#9B9BA6]"><Smile size={18} /><MapPin size={18} /></span>
              <button type="button" onClick={() => go("room", { intro: 2 })} className="flex h-9 items-center gap-1.5 rounded-full bg-[#6658EA] px-4 text-[13px] font-semibold text-[#fff]"><ArrowUp size={15} />Send</button></div>
          </div>
        ) : (
          <div className="flex items-center gap-2"><Smile size={19} className="text-[#9B9BA6]" /><MapPin size={19} className="text-[#9B9BA6]" /><div className="flex h-10 flex-1 items-center rounded-full bg-[#F2F2F6] px-4 text-[13px] text-[#ABABB6]">Message {st.room}</div><span className="grid size-9 place-items-center rounded-full bg-[#6658EA] text-[#fff]"><ArrowUp size={16} /></span></div>
        )}
      </div>
    </Screen>
  );
}

export const SCREENS: Record<ScreenId, (p: P) => React.ReactElement> = { welcome: Welcome, account: Account, profile: Profile, keys: Keys, ready: Ready, home: Home, add: Add, join: Join, preview: Preview, joined: Joined, room: Room, spaces: Spaces, drawer: Drawer, explore: Explore };
export const ORDER: ScreenId[] = ["welcome", "account", "profile", "keys", "ready", "home", "add", "join", "explore", "preview", "joined", "room", "spaces", "drawer"];
export { Settings };
