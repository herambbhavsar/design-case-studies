"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";


type Props = {
  src: string; // desktop file (1080p)
  srcMobile?: string; // phone file (720p)
  poster?: string;
  title: string;
  /** Show a dimmed cover with this word and a Play button until the viewer starts it. */
  intro?: string;
};

// Self-hosted showcase film: poster shows instantly, the right-sized file
// streams progressively (fast-start MP4), it autoplays muted and pauses
// when scrolled out of view so it never competes with the rest of the page.
export function ShowcaseVideo({ src, srcMobile, poster, title, intro }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(!intro);
  const [muted, setMuted] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(reduce);
    if (reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // Full screen: plays with sound and the browser's own controls; leaving full screen puts it back as it was.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onChange = () => {
      const fs = document.fullscreenElement === v || (document as unknown as { webkitFullscreenElement?: Element }).webkitFullscreenElement === v;
      v.controls = fs || reduced;
      if (!fs) {
        try { screen.orientation?.unlock?.(); } catch {}
        v.muted = muted;
        v.play().catch(() => {});
      }
    };
    const onIosEnd = () => onChange();
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    v.addEventListener("webkitendfullscreen", onIosEnd);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
      v.removeEventListener("webkitendfullscreen", onIosEnd);
    };
  }, [muted, reduced]);

  const fullScreen = () => {
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void; webkitRequestFullscreen?: () => void }) | null;
    if (!v) return;
    v.muted = false;
    v.controls = true;
    v.play().catch(() => {});
    // On phones, turn to landscape so the 16:9 film fills the screen (ignored where not supported)
    const lockLandscape = () => {
      const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
      o?.lock?.("landscape").catch(() => {});
    };
    if (v.requestFullscreen) v.requestFullscreen().then(lockLandscape).catch(() => {});
    else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); // iPhone
  };

  // Play from the cover: start from the top, with sound.
  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    setMuted(false);
    setStarted(true);
    v.play().catch(() => {
      // Some browsers refuse sound without a further tap: keep it playing muted.
      v.muted = true;
      setMuted(true);
      v.play().catch(() => {});
    });
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next && v.currentTime > 1) v.currentTime = 0; // start the voiceover from the top
    v.play().catch(() => {});
    setMuted(next);
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        className="showreel-video block aspect-video h-auto w-full bg-[#000]"
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={!reduced}
        controls={reduced}
        preload="metadata"
        aria-label={`${title} showcase video`}
      >
        {srcMobile && <source src={srcMobile} type="video/mp4" media="(max-width: 767px)" />}
        <source src={src} type="video/mp4" />
      </video>
      <AnimatePresence>
        {!started && (
          <motion.div
            key="cover"
            className="absolute inset-0 grid place-items-center bg-[rgb(0_0_0/0.78)]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center gap-3 text-center sm:gap-4">
              <p className="text-[clamp(40px,8vw,104px)] leading-none font-medium tracking-[-0.04em] text-[#fff]">{intro}</p>
              <button
                type="button"
                onClick={start}
                aria-label={`Play ${intro ?? title}`}
                className="group inline-flex items-center gap-3 rounded-full bg-[#fff] py-2 pr-6 pl-2 text-[16px] font-medium text-[#000] shadow-[0_10px_40px_rgb(0_0_0/0.35)] transition-transform hover:scale-[1.04] sm:text-[18px]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#000] text-[#fff] sm:h-12 sm:w-12">
                  <Play size={18} fill="currentColor" className="translate-x-[1px]" aria-hidden />
                </span>
                Play
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!reduced && started && (
        <div className="absolute bottom-3 right-3 flex gap-2 sm:bottom-4 sm:right-4">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Turn sound on" : "Mute"}
            className="inline-flex items-center gap-1.5 rounded-full bg-[rgb(0_0_0/0.6)] px-3 py-2 font-medium text-[14px] text-[#fff] backdrop-blur-md transition-colors hover:bg-[rgb(0_0_0/0.8)]"
          >
            {muted ? "Sound on" : "Mute"}
          </button>
          <button
            type="button"
            onClick={fullScreen}
            aria-label="Watch full screen"
            className="inline-flex items-center gap-1.5 rounded-full bg-[rgb(0_0_0/0.6)] px-3 py-2 font-medium text-[14px] text-[#fff] backdrop-blur-md transition-colors hover:bg-[rgb(0_0_0/0.8)]"
          >
            <Maximize2 size={14} aria-hidden />
            Full screen
          </button>
        </div>
      )}
    </div>
  );
}
