"use client";
import { createContext, useContext } from "react";
import type { Slide } from "@/content/coinup";
import { slides as cSlides, chapters as cChapters } from "@/content/coinup";

/** Everything the read view and the present mode need to know about one case study. */
export type DeckData = {
  slides: Slide[];
  chapters: string[];
  bands: Record<string, { n: string; title: string; sub: string }>;
  dark: Set<string>;
  grid: Set<string>;
  home: string;
  /** Project name shown after "Heramb Bhavsar" in the bar, in the project's colour. */
  name?: string;
  nameColor?: string;
  presenter?: string;
  className?: string;
};

export const COINUP: DeckData = {
  slides: cSlides,
  chapters: cChapters,
  bands: {
    Discover: { n: "01", title: "Discover", sub: "Week 1 · Competitive benchmark of three wallets" },
    Research: { n: "02", title: "Research", sub: "Week 2 · Community research, personas, hypotheses" },
    Define: { n: "03", title: "Define", sub: "Week 3 · Framing the problem" },
    Design: { n: "04", title: "Develop & deliver", sub: "Week 3 · From task flow to UI" },
    Build: { n: "05", title: "Build", sub: "Working prototype and the technology under it" },
    Reflect: { n: "06", title: "Reflect", sub: "What I learned and what comes next" },
  },
  dark: new Set(["deck-w1", "deck-w2", "deck-w3", "teardown", "scores", "stats", "decisions", "youtube"]),
  grid: new Set(["arc", "tradeoff", "scores", "journey", "matrix", "flow", "evolution", "edges", "tech"]),
  home: "/",
  name: "Coin Up",
  nameColor: "#f7a00b",
  presenter: "/presenter",
};

export const DeckCtx = createContext<DeckData>(COINUP);
export const useDeck = () => useContext(DeckCtx);
