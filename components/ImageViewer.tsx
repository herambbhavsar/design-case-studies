"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

/** Full-screen image with zoom (wheel, pinch, buttons, double-click) and drag to pan. */
export function ImageViewer({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [z, setZ] = useState(1);
  const [p, setP] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const pinch = useRef<{ d: number; z: number } | null>(null);
  const clamp = (v: number) => Math.min(6, Math.max(1, v));
  const zoom = (v: number) => { const n = clamp(v); setZ(n); if (n === 1) setP({ x: 0, y: 0 }); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") setZ((v) => clamp(v * 1.3));
      if (e.key === "-") setZ((v) => { const n = clamp(v / 1.3); if (n === 1) setP({ x: 0, y: 0 }); return n; });
    };
    window.addEventListener("keydown", k);
    const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = o; };
  }, [onClose]);
  const btn = "grid size-11 place-items-center rounded-full border border-white/20 text-white hover:border-white/60";
  return createPortal(
    <motion.div className="fixed inset-0 z-[210] flex flex-col bg-[#0d0d0d]/95 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex shrink-0 items-center justify-between gap-3 px-5 py-3 text-white">
        <div className="min-w-0"><div className="truncate text-[15px] font-semibold">{alt}</div><div className="font-mono text-[12px] text-white/55">Scroll or pinch to zoom · drag to move · Esc to close</div></div>
        <div className="flex shrink-0 items-center gap-2">
          <button aria-label="Zoom out" className={btn} onClick={() => zoom(z / 1.4)}><ZoomOut size={18} /></button>
          <span className="w-12 text-center font-mono text-[12px] text-white/70">{Math.round(z * 100)}%</span>
          <button aria-label="Zoom in" className={btn} onClick={() => zoom(z * 1.4)}><ZoomIn size={18} /></button>
          <button aria-label="Reset" className={btn} onClick={() => zoom(1)}><RotateCcw size={17} /></button>
          <button aria-label="Close" className={btn} onClick={onClose}><X size={20} /></button>
        </div>
      </div>
      <div className="relative min-h-0 flex-1 touch-none overflow-hidden select-none"
        style={{ cursor: z > 1 ? (drag.current ? "grabbing" : "grab") : "zoom-in" }}
        onClick={(e) => { if (e.target === e.currentTarget && z === 1) onClose(); }}
        onWheel={(e) => zoom(z * (e.deltaY < 0 ? 1.15 : 1 / 1.15))}
        onDoubleClick={() => zoom(z > 1 ? 1 : 2.5)}
        onPointerDown={(e) => { if (z > 1) { drag.current = { x: e.clientX, y: e.clientY, px: p.x, py: p.y }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); } }}
        onPointerMove={(e) => { const d = drag.current; if (d) setP({ x: d.px + (e.clientX - d.x) / z, y: d.py + (e.clientY - d.y) / z }); }}
        onPointerUp={() => { drag.current = null; }}
        onTouchStart={(e) => { if (e.touches.length === 2) { drag.current = null; const [a, b] = [e.touches[0], e.touches[1]]; pinch.current = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z }; } }}
        onTouchMove={(e) => { const pi = pinch.current; if (pi && e.touches.length === 2) { const [a, b] = [e.touches[0], e.touches[1]]; zoom(pi.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pi.d); } }}
        onTouchEnd={() => { pinch.current = null; }}>
        <img src={src} alt={alt} draggable={false}
          className="pointer-events-none absolute left-1/2 top-1/2 max-h-[calc(100%-32px)] max-w-[calc(100%-32px)] object-contain transition-transform duration-150 ease-out"
          style={{ transform: `translate(-50%, -50%) scale(${z}) translate(${p.x}px, ${p.y}px)` }} />
      </div>
    </motion.div>,
    document.body,
  );
}
