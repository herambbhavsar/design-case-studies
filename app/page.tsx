import Link from "next/link";
import { ArrowUpRight, Presentation, BookOpen } from "lucide-react";
import { slides, chapters, project, totalSecs } from "@/content/coinup";

const principles = [
  { title: "Start with what people do", text: "Support threads, wallet reviews, journeys and the live product, before I draw anything." },
  { title: "Plain words beat clever ones", text: "Jargon is where users drop off. I translate technical steps into words a first-timer understands." },
  { title: "Every error gets a way back", text: "Edge cases are designed, not left to chance. A failure always says what to do next." },
  { title: "Show the why, not just the what", text: "Every screen answers a problem I can point to. If I can’t say why it’s there, it goes." },
];

export default function Home() {
  return (
    <main className="grain min-h-screen">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="flex items-center justify-between py-6">
          <span className="text-[17px] font-semibold">Heramb Bhavsar<span className="text-amber">.</span></span>
          <a href="mailto:herambbhavsar7@gmail.com" className="text-[14px] text-mute hover:text-ink">herambbhavsar7@gmail.com</a>
        </header>

        <section className="pb-14 pt-16 md:pt-24">
          <div className="font-mono text-[13px] uppercase tracking-[0.2em] text-amber">UX designer · Portfolio presentation</div>
          <h1 className="mt-5 max-w-4xl text-[44px] font-semibold leading-[1.0] tracking-tight md:text-[80px]">
            I design so people can stop <span className="text-mute">thinking about the tool.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-mute">
            One project, told in full: the problem, the research, every key UX decision and the reason behind it, the technology underneath, and a prototype you can use.
          </p>
        </section>

        <section className="overflow-hidden rounded-[32px] border border-line bg-card">
          <div className="grid md:grid-cols-[1.1fr_1fr]">
            <div className="relative aspect-[4/3] md:aspect-auto">
              <img src={project.cover} alt="Coin Up wallet" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="flex flex-col p-7 md:p-10">
              <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-dim">Case study · 2026</div>
              <h2 className="mt-3 text-[40px] font-semibold leading-none tracking-tight">{project.title}</h2>
              <p className="mt-3 text-[17px] text-mute">{project.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {chapters.map((c) => (
                  <span key={c} className="rounded-full border border-line px-3 py-1 text-[13px] text-mute">
                    {c} <span className="text-dim">{slides.filter((s) => s.chapter === c).length}</span>
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
                <Link href="/present" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-amber px-6 py-4 text-[16px] font-semibold text-black transition hover:bg-sun">
                  <Presentation size={18} /> Present
                </Link>
                <Link href="/case-study" className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-6 py-4 text-[16px] transition hover:border-amber">
                  <BookOpen size={18} /> Read the case study
                </Link>
              </div>
              <div className="mt-4 text-[13px] text-dim">{slides.length} slides · about {Math.round(totalSecs / 60)} min · includes a live prototype</div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="font-mono text-[13px] uppercase tracking-[0.2em] text-amber">How I approach UX</div>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {principles.map((p, n) => (
              <div key={p.title} className="rounded-2xl border border-line p-6 transition hover:border-amber/50">
                <div className="font-mono text-[12px] text-dim">0{n + 1}</div>
                <div className="mt-3 text-[22px] font-semibold">{p.title}</div>
                <div className="mt-2 text-[16px] leading-snug text-mute">{p.text}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-[14px] text-mute">
          <span>Present mode: ← → to move, O overview, N notes, P presenter window, F fullscreen.</span>
          <div className="flex gap-5">
            <a href="https://www.linkedin.com/in/heramb-bhavsar" target="_blank" className="flex items-center gap-1 hover:text-ink">LinkedIn <ArrowUpRight size={14} /></a>
            <a href={project.behance} target="_blank" className="flex items-center gap-1 hover:text-ink">Behance <ArrowUpRight size={14} /></a>
          </div>
        </footer>
      </div>
    </main>
  );
}
