import type { Metadata } from "next";
import Link from "next/link";
import { slides, totalSecs } from "@/content/coinup";

export const metadata: Metadata = { title: "Interview prep · Coin Up", robots: { index: false, follow: false } };

export default function Page() {
  const qs = slides.flatMap((s) => (s.ask ?? []).map((q) => ({ ...q, where: s.title ?? s.label ?? "Cover" })));
  return (
    <main className="mx-auto max-w-4xl px-5 py-16 md:px-8">
      <Link href="/" className="text-[14px] text-mute hover:text-ink">← Home</Link>
      <h1 className="mt-6 text-[44px] font-semibold tracking-tight">Interview prep</h1>
      <p className="mt-3 text-[17px] text-mute">Private run-sheet. Planned length about {Math.round(totalSecs / 60)} minutes. Not linked from the case study.</p>

      <h2 className="mt-14 font-mono text-[13px] uppercase tracking-[0.2em] text-amber">Run-sheet</h2>
      <ol className="mt-4 divide-y divide-line">
        {slides.map((s, n) => (
          <li key={s.id} className="grid grid-cols-[2.5rem_1fr_3.5rem] gap-3 py-4">
            <span className="font-mono text-[13px] text-dim">{n + 1}</span>
            <div>
              <div className="text-[17px] font-medium">{s.title ?? s.label ?? "Cover"} <span className="text-[13px] text-dim">· {s.chapter}</span></div>
              <ul className="mt-1.5 space-y-1">{s.notes.map((x) => <li key={x} className="text-[15px] text-mute">• {x}</li>)}</ul>
            </div>
            <span className="text-right font-mono text-[13px] text-dim">{s.secs}s</span>
          </li>
        ))}
      </ol>

      <h2 className="mt-14 font-mono text-[13px] uppercase tracking-[0.2em] text-amber">Likely questions</h2>
      <div className="mt-4 space-y-3">
        {qs.map((q) => (
          <details key={q.q} className="rounded-2xl bg-card p-5 open:ring-1 open:ring-amber/40">
            <summary className="cursor-pointer text-[17px] font-medium">{q.q} <span className="text-[13px] text-dim">· {q.where}</span></summary>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">{q.a}</p>
          </details>
        ))}
      </div>

      <h2 className="mt-14 font-mono text-[13px] uppercase tracking-[0.2em] text-amber">Before the call</h2>
      <ul className="mt-4 space-y-2 text-[16px] text-mute">
        <li>• Open /present in one window and press P for the presenter window. Share only the slides tab.</li>
        <li>• Click through the prototype once so the video and images are cached.</li>
        <li>• Re-check the three statistic sources on the research slide.</li>
        <li>• Press F for fullscreen, O for the slide overview if they ask to jump back.</li>
      </ul>
    </main>
  );
}
