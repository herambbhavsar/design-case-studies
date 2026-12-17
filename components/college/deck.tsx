"use client";
import { useEffect, useState } from "react";
import { DeckCtx, type DeckData } from "../deckdata";
import { ReadView } from "../ReadView";
import { Deck } from "../Deck";
import { loadPack } from "@/content/mad";
import { colSlides, colChapters } from "@/content/college";

export const COL: DeckData = {
  slides: colSlides,
  chapters: colChapters,
  bands: {
    Projects: { n: "01", title: "Six projects", sub: "A keyboard, onion farms, hostel footwear, MAD Spaces, Money Bhai and hospital signage: research first in each" },
    Field: { n: "02", title: "In the field", sub: "Interviews, surveys and usability tests with real readers" },
    Team: { n: "03", title: "Teamwork", sub: "Fieldwork split three ways, mapped together, presented as one story" },
    Presenting: { n: "04", title: "Presenting", sub: "Juries, class reviews, hackathons and events" },
    Reflect: { n: "05", title: "Reflect", sub: "What these projects add up to" },
  },
  dark: new Set(["cover"]),
  grid: new Set([]),
  home: "/",
  name: "College projects",
  nameColor: "#C29102",
  className: "col",
};

function usePack() { const [, set] = useState(0); useEffect(() => { let on = true; loadPack().then(() => on && set((x) => x + 1)); return () => { on = false; }; }, []); }
export function ColRead() { usePack(); return <DeckCtx.Provider value={COL}><ReadView /></DeckCtx.Provider>; }
export function ColPresent() { usePack(); return <DeckCtx.Provider value={COL}><div className="col"><Deck /></div></DeckCtx.Provider>; }
