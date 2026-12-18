"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "motion/react";
import { ArrowRight, ArrowUpRight, Globe, Presentation } from "lucide-react";
import { projects, type HomeProject } from "@/content/projects";
import { img } from "@/content/coinup";

const EMAIL = "herambbhavsar7@gmail.com";

/** Index row: hovering shows the project's cover next to the cursor. */
function Index() {
  const [on, setOn] = useState<number | null>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 }), sy = useSpring(y, { stiffness: 300, damping: 30 });
  return (
    <div className="relative" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }} onMouseLeave={() => setOn(null)}>
      <ol className="border-t border-line">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <a href={`#${p.slug}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}
              onClick={(e) => { e.preventDefault(); document.getElementById(p.slug)?.scrollIntoView({ behavior: "smooth" }); }}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-line py-5 md:grid-cols-[3.5rem_1.1fr_1fr_5rem] md:py-6">
              <span className="font-mono text-[13px] text-dim">{p.n}</span>
              <span className="text-[26px] font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-[40px]">{p.title}</span>
              <span className="hidden text-[16px] text-mute md:block">{p.kind}</span>
              <span className="text-right font-mono text-[13px] text-dim">{p.year}</span>
            </a>
          </li>
        ))}
      </ol>
      <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block">
        <motion.div initial={false} animate={{ opacity: on === null ? 0 : 1, scale: on === null ? 0.85 : 1, rotate: on === null ? 0 : -4 }} transition={{ duration: 0.25 }}
          className="relative -translate-y-1/2 translate-x-10 overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,.45)]" style={{ width: 320, aspectRatio: "4 / 3" }}>
          {projects.map((p, i) => (
            <img key={p.slug} src={p.cover} alt="" className="absolute inset-0 size-full object-cover transition-opacity duration-200" style={{ opacity: on === i ? 1 : 0 }} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

/** One project: a full-width section, thumbnail on the left, actions on the right. */
function Card({ p }: { p: HomeProject }) {
  const t = p.theme;
  const line = `color-mix(in srgb, ${t.fg} 22%, transparent)`;
  return (
    <section id={p.slug} className={`scroll-mt-0 overflow-x-clip ${p.slug === "mad-spaces" ? "paper-light" : ""}`} style={{ background: t.bg, color: t.fg }}>
      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-5 [&>*]:min-w-0 py-20 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:px-10">
        <motion.a href={p.present ?? p.primary?.href ?? p.website} {...(p.present ? {} : { target: "_blank", rel: "noopener" })} aria-label={`${p.title}`}
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="group block overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.5)]">
          <img src={p.cover} alt={`${p.title} thumbnail`} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        </motion.a>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] uppercase tracking-[0.2em]" style={{ color: t.eyebrow ?? t.accent }}>
            <span>{p.n}</span><span className="h-px w-10" style={{ background: t.eyebrow ?? t.accent }} /><span>{p.kind} · {p.year}</span>
          </div>
          <h2 className="mt-5 text-[48px] font-semibold leading-[0.95] tracking-tight md:text-[72px]">{p.title}</h2>
          <p className="mt-4 text-[21px] font-medium leading-snug md:text-[24px]">{p.line}</p>
          <p className="mt-4 text-[16px] leading-relaxed" style={{ color: t.muted }}>{p.problem}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((g) => <span key={g} className="rounded-full border px-3 py-1 text-[13px]" style={{ borderColor: line, color: t.muted }}>{g}</span>)}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {p.primary ? (
              <a href={p.primary.href} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[16px] font-medium transition-transform hover:scale-[1.03]" style={{ background: t.accent, color: t.onAccent }}>
                <Globe size={18} /> {p.primary.t} <ArrowUpRight size={17} />
              </a>
            ) : p.present ? (
              <Link href={p.present} className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[16px] font-medium transition-transform hover:scale-[1.03]" style={{ background: t.accent, color: t.onAccent }}>
                <Presentation size={18} /> Present <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <span aria-disabled className="inline-flex cursor-not-allowed items-center gap-2 rounded-full px-6 py-3.5 text-[16px] font-medium opacity-45" style={{ background: t.accent, color: t.onAccent }}>
                <Presentation size={18} /> Present · soon
              </span>
            )}
            {p.website && (
              <a href={p.website} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-[16px] font-medium transition-colors hover:bg-[color-mix(in_srgb,currentColor_8%,transparent)]" style={{ borderColor: line }}>
                <Globe size={18} /> {p.websiteLabel ?? "Website"} <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Home() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="text-[15px] font-semibold">Heramb Bhavsar.</Link>
          <nav className="flex gap-5 text-[14px]">
            <a href="#work" className="hover:opacity-70">Work</a>
            <a href={`mailto:${EMAIL}`} className="hover:opacity-70">Contact</a>
          </nav>
        </div>
      </header>
      <motion.div className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-amber" style={{ scaleX: progress }} />

      <main>
        <section className="grid-bg mx-auto max-w-7xl px-5 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex items-center gap-4">
            <img src={img("headshot.webp")} alt="Heramb Bhavsar" className="size-14 rounded-full object-cover" />
            <div className="text-[15px] leading-tight">
              <div className="font-semibold">Heramb Bhavsar</div>
              <div className="text-mute">UX & visual designer · MAD Design Solutions</div>
            </div>
          </motion.div>
          <h1 className="mt-10 max-w-5xl text-[44px] font-semibold leading-[1.02] tracking-tight md:text-[84px]">
            {"Five projects, one habit: making people's work".split(" ").map((w, i) => (
              <motion.span key={i} className="inline-block pr-[0.22em]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>{w}</motion.span>
            ))}
            <motion.span className="inline-block text-accent" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + 7 * 0.05 }}>simple.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-7 max-w-2xl text-[18px] leading-relaxed text-mute md:text-[20px]">
            Three products and two brands. Each one opens as a live presentation, or as the full case study on my portfolio website.
          </motion.p>
        </section>
        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-24">
          <div id="work" className="scroll-mt-24"><Index /></div>
        </section>

        <div aria-label="Projects">
          {projects.map((p) => <Card key={p.slug} p={p} />)}
        </div>

        <footer className="tone-dark no-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
            <div className="font-mono text-[13px] uppercase tracking-[0.2em] text-accent">Let's talk</div>
            <a href={`mailto:${EMAIL}`} className="mt-5 block break-all text-[26px] font-semibold tracking-tight sm:text-[34px] hover:text-amber md:text-[64px]">{EMAIL}</a>
            <p className="mt-6 max-w-xl text-[16px] text-mute">Tell me where your users get stuck.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
