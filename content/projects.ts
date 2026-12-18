/** The projects on the home page, in presenting order. */
export type HomeProject = {
  slug: string;
  n: string;
  title: string;
  kind: string;
  line: string;
  problem: string;
  tags: string[];
  year: string;
  cover: string;
  /** Interactive presentation on this site (only when it's built). */
  present?: string;
  /** An external page that replaces Present as the main button. */
  primary?: { t: string; href: string };
  /** Case study on the multidisciplinary portfolio website. */
  website?: string;
  /** Label for the second button; defaults to "Website". */
  websiteLabel?: string;
  theme: { bg: string; fg: string; muted: string; accent: string; onAccent: string; eyebrow?: string };
};

import { img } from "./coinup";

const PORTFOLIO = "https://custom-portfolio-multidisciplinary.vercel.app/work";

export const projects: HomeProject[] = [
  {
    slug: "coin-up", n: "01", title: "Coin Up", kind: "Product · Wallet UX", year: "2026",
    line: "A first Lightning payment that feels safe.",
    problem: "New users freeze at their first payment: unfamiliar words, payments that can't be undone and network choices they don't understand. I designed the flow that takes them from zero to a confirmed payment.",
    tags: ["UX research", "Interaction design", "Live prototype"],
    cover: img("coin-up/cover.webp"), present: "/coin-up", website: `${PORTFOLIO}/coin-up`,
    theme: { bg: "#141414", fg: "#f2efe8", muted: "#a8a39a", accent: "#f7a00b", onAccent: "#141414" },
  },
  {
    slug: "flotilla", n: "02", title: "Flotilla", kind: "Product · Onboarding", year: "2026",
    line: "Redesigning a community app's first five minutes.",
    problem: "Flotilla works, but new users get lost in keys, technical words and empty screens before they ever join a community. I redesigned sign-up and joining a first space.",
    tags: ["UX audit", "User flows", "Edge cases"],
    cover: img("home/flotilla.webp"), present: "/flotilla", website: `${PORTFOLIO}/flotilla`,
    theme: { bg: "#EEECFA", fg: "#17142E", muted: "#55507A", accent: "#5646D6", onAccent: "#ffffff" },
  },
  {
    slug: "mad-spaces", n: "03", title: "MAD Spaces", kind: "Product · UX/UI & design system", year: "2026",
    line: "Your wall, made to measure, from one photo.",
    problem: "People in Indian homes can't see a design on their own wall, can't measure for print, and learn the price last. I designed a photo-first app, its design system and a working prototype that runs from photo to installed wall.",
    tags: ["User research", "Design system", "Working prototype"],
    cover: img("home/mad.webp"), present: "/mad-spaces", website: "https://mad-spaces-prototype.vercel.app/", websiteLabel: "Prototype",
    theme: { bg: "#F6F3EE", fg: "#1B1A18", muted: "#5F5A52", accent: "#FAE01A", eyebrow: "#7A6600", onAccent: "#1B1A18" },
  },
  {
    slug: "college-projects", n: "04", title: "College projects", kind: "Research · B.Des projects", year: "2024–26",
    line: "Five briefs. Every one started by talking to people.",
    problem: "A keyboard, onion farms, hostel footwear, MAD Spaces and a money advisor: user study and research first in each, done in teams and presented at every jury.",
    tags: ["User study", "Teamwork", "Presenting"],
    cover: img("home/college.webp"), present: "/college-projects",
    theme: { bg: "#F5F3EF", fg: "#161616", muted: "#5F5A52", accent: "#161616", eyebrow: "#C29102", onAccent: "#FFFFFF" },
  },
  {
    slug: "mad-crm", n: "05", title: "MAD CRM", kind: "Product · B2B tool", year: "2026",
    line: "One place for every lead, conversation and next step.",
    problem: "A studio tracking leads across notes and chats kept losing follow-ups. I designed and built a role-based CRM: a web dashboard for owners and a mobile app for agents.",
    tags: ["Research", "Web + mobile", "Designed & built"],
    cover: img("home/mad-crm.webp"), website: `${PORTFOLIO}/mad-crm`,
    theme: { bg: "#0C0C0C", fg: "#F2F2F2", muted: "#A3A3A3", accent: "#FF8C67", onAccent: "#0C0C0C" },
  },
  {
    slug: "project-drp", n: "06", title: "Project DRP.", kind: "Brand · Design system", year: "2025–26",
    line: "A coffee brand built to scale as a franchise.",
    problem: "A coffee studio wanted a brand any new outlet could roll out without a designer. I built a system with rules for packaging, menus, merch, store graphics and social.",
    tags: ["Brand strategy", "Design system", "Packaging"],
    cover: img("home/drp.webp"), primary: { t: "Website", href: "https://claude.ai/artifact/9iEBfococGzyGzizML47hM" }, website: `${PORTFOLIO}/project-drp`, websiteLabel: "Case study",
    theme: { bg: "#F2EEE9", fg: "#111111", muted: "#5A554E", accent: "#E56F34", onAccent: "#ffffff" },
  },
];
