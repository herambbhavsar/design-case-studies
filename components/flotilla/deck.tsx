"use client";
import { DeckCtx, type DeckData } from "../deckdata";
import { ReadView } from "../ReadView";
import { Deck } from "../Deck";
import { flotillaSlides, flotillaChapters } from "@/content/flotilla";

export const FLOTILLA: DeckData = {
  slides: flotillaSlides,
  chapters: flotillaChapters,
  bands: {
    Empathize: { n: "01", title: "Empathize", sub: "Part A · Desk research: system, brand, community, people" },
    Define: { n: "02", title: "Define", sub: "Part A · Audit of the live app, the journey, the problem" },
    Ideate: { n: "03", title: "Ideate", sub: "Part A · Flows, wireframes, principles, edge cases" },
    Prototype: { n: "04", title: "Prototype", sub: "Part A · The Summer of Bitcoin redesign vs live, then v2 in code" },
    Iterate: { n: "05", title: "Iterate & test", sub: "Part B · The research protocol that validates it with real organizers" },
    Reflect: { n: "06", title: "Reflect", sub: "What I learned and what comes next" },
  },
  dark: new Set(["deck-research", "deck-uiux", "deck-protocol", "audit", "compare", "decisions", "stats", "blocks"]),
  grid: new Set(["process", "journey", "matrix", "swot", "flow", "evolution", "edges", "session", "auditscore"]),
  home: "/",
  name: "Flotilla",
  nameColor: "#5646d6",
  className: "flo",
};

export function FlotillaRead() { return <DeckCtx.Provider value={FLOTILLA}><ReadView /></DeckCtx.Provider>; }
export function FlotillaPresent() { return <DeckCtx.Provider value={FLOTILLA}><div className="flo"><Deck /></div></DeckCtx.Provider>; }
