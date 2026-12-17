"use client";
import { DeckCtx, type DeckData } from "../deckdata";
import { ReadView } from "../ReadView";
import { Deck } from "../Deck";
import { useEffect, useState } from "react";
import { madSlides, madChapters, loadPack } from "@/content/mad";

export const MAD: DeckData = {
  slides: madSlides,
  chapters: madChapters,
  bands: {
    Discover: { n: "01", title: "Discover", sub: "Observation, assumptions, market, competitors, then a user study in homes, shops and print workshops" },
    Define: { n: "02", title: "Define", sub: "Personas, the journey, five insights and the principles behind every screen" },
    Ideate: { n: "03", title: "Ideate", sub: "MoSCoW, information architecture, wireframes and the 16-screen flow" },
    Design: { n: "04", title: "Design", sub: "The design system, wall scan, core experience, pricing, service and vendors" },
    Test: { n: "05", title: "Test", sub: "Usability testing with 15 students, and whether it stands as a business" },
    Reflect: { n: "06", title: "Reflect", sub: "Where MAD Spaces goes next" },
  },
  dark: new Set(["deck", "business"]),
  grid: new Set(["process", "ia", "flow", "journey", "ds-components"]),
  home: "/",
  name: "MAD Spaces",
  nameColor: "#C29102",
  className: "mad",
};

function usePack() { const [, set] = useState(0); useEffect(() => { let on = true; loadPack().then(() => on && set((x) => x + 1)); return () => { on = false; }; }, []); }
export function MadRead() { usePack(); return <DeckCtx.Provider value={MAD}><ReadView /></DeckCtx.Provider>; }
export function MadPresent() { usePack(); return <DeckCtx.Provider value={MAD}><div className="mad"><Deck /></div></DeckCtx.Provider>; }
