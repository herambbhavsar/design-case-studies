/**
 * MAD Spaces · UX/UI case study and design system.
 * Source: the DP A3 case study (24 sheets), the DFP research boards, the design-system
 * folder (tokens.json, components.md) and the working prototype, all in herambbhavsar/mad-spaces.
 */
import { img, type Slide } from "./coinup";

// Small assets ship packed in one JSON file (the artifact caps file count).
const PACK: Record<string, string> = {};
let packP: Promise<void> | null = null;
const get = (f: string) => fetch(img(`mad/${f}`)).then((r) => r.json()).then((j) => { Object.assign(PACK, j); }).catch(() => {});
export const loadPack = () => (packP ??= Promise.all([get("pack.json"), get("bp.json"), get("col.json")]).then(() => {}));
export const packReady = () => Object.keys(PACK).length > 0;
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const PACKED = /^(m|bpd|svy|heat|wf|col)\//;
export const M = (p: string) => (PACKED.test(p) ? PACK[p] ?? BLANK : img(`mad/${p}`));
export const scr = (k: string) => M(`scr/${k}.webp`);
export const ph = (k: string) => M(`ph/${k}.webp`);
export const surveyPdf = img("../decks/mad-survey.pdf");
export const bpPdf = img("../decks/mad-business-plan.pdf");
export const mural = (k: string, i = 0) => M(`m/${k}${i}.webp`);

export const mad = {
  meta: [
    { label: "Role", value: "Research, flows, design system, every hi-fi screen, the prototype" },
    { label: "Program", value: "B.Des Design Project · IIITDM Jabalpur" },
    { label: "Platform", value: "Phone web app, opened from WhatsApp · English + मराठी" },
    { label: "Output", value: "89 screens, a design system, a working prototype" },
  ],
};

export const stages = [
  { t: "Discover", q: "How do people in Indian homes picture, measure, buy and live with a designed wall?", out: "Market and price mapping, existing solutions, domain map",
    did: ["Observation & assumptions", "Domain & ecosystem map", "Market & price mapping", "Existing solutions"] },
  { t: "Define", q: "Who struggles most, and where exactly does it hurt?", out: "3 empathy maps, a journey map, 3 personas, HMW",
    did: ["User groups, stakeholders", "Interviews, contextual inquiry", "Journey maps", "Affinity mapping, HMW"] },
  { t: "Ideate", q: "Which few features help people see it, trust the price and get it put up?", out: "MoSCoW board, information architecture, user flows",
    did: ["Feature brainstorm", "MoSCoW priorities", "Information architecture", "User flows"] },
  { t: "Design", q: "What does a calm, photo-first flow look like on a phone?", out: "Design system, 89 screens with failure states, English + Marathi",
    did: ["Sketches → wireframes", "Design system", "89 screens + failure states", "English + Marathi"] },
  { t: "Test", q: "Can a first-timer pick a feel, compare and read the price alone?", out: "Prototype v3 with real wall scan, 15 usability sessions, UX audit round 2",
    did: ["Working prototype v2", "UX audit, round 2", "Prototype v3, real wall scan", "Task-based usability tests"] },
];

/** How a wall gets done today: the 8 steps from the context sheet, with photos from the field. */
export const today = [
  { t: "Collect ideas on Instagram", pain: false },
  { t: "Flip catalogue books", pain: false },
  { t: "Guess the look on a swatch", pain: true },
  { t: "Guess the size with a tape", pain: true },
  { t: "Wait for a vendor quote", pain: true },
  { t: "Learn the price last", pain: true },
  { t: "Take a day off for the fitter", pain: true },
  { t: "“Not what I pictured”", pain: true },
];
export const market = [
  { t: "Wallpaper", y: "2025", v: 231.28 },
  { t: "Wall décor", y: "2025", v: 668.09 },
  { t: "Wall décor", y: "2030", v: 923.54 },
];
export const field = [
  { k: "shop", t: "At the wallpaper shop" },
  { k: "print", t: "The printing machine" },
  { k: "paste", t: "The pasting vendor" },
  { k: "homewall", t: "At home, with the wall" },
];

export const methods = [
  { k: "family", t: "Home interviews", d: "Families in their homes: how a room actually gets finished." },
  { k: "society", t: "Apartment visit", d: "Malpani Saffron, Nashik: blank walls, frames never hung." },
  { k: "architect", t: "Architect meeting", d: "TAJ Consultants, who specify walls for their clients." },
  { k: "survey", t: "Online survey", d: "26 responses on a Google Form, split by home situation." },
];
export const counts = [
  { v: 12, t: "interviews" }, { v: 8, t: "home visits" }, { v: 4, t: "expert & vendor talks" }, { v: 26, t: "survey responses" },
];
export const stake = [
  { k: "Decides with", v: "Family · architect" },
  { k: "Inspired by", v: "Instagram · Pinterest" },
  { k: "Buys from", v: "Shops · décor stores" },
  { k: "Executes", v: "Printers · installers" },
];

/** Structured observation O1–O26 (DP research record §3.2), shortened. Grouped by source. */
export const obsGroups = [
  { t: "Homes", k: "homewall", items: [
    ["O1", "Furniture done, every wall still the builder's off-white, nine months in."],
    ["O2", "A folder of 40 saved interiors, never shown to a vendor: “he couldn't do that anyway.”"],
    ["O3", "Clock, print, lamp, shelves: four shops, four times, no shared colour."],
    ["O4", "A renter's taped collage, crooked, reattached twice."],
    ["O5", "Paint chosen from a fan-deck in ten minutes, standing, painter waiting."],
    ["O7", "A hostel room made personal with only removable things."],
    ["O8", "Colour approved on a swatch, regretted once the furniture came back."]] },
  { t: "Vendors", k: "shop", items: [
    ["O9", "Hundreds of shade chips, sorted by chemistry, not by mood or room."],
    ["O10", "The dealer's visualiser tablet wasn't opened once in 40 minutes."],
    ["O11", "Wallpaper chosen by flipping books; the size was a guess."],
    ["O13", "The painter works wall by wall from spoken instructions, no reference."],
    ["O14", "Carpenter and painter coordinate only through the homeowner."],
    ["O16", "“Do you have this one?” He never does, so he offers the closest."],
    ["O17", "Vendors expect customers to change their minds mid-job, and price for it."]] },
  { t: "Digital", k: "handphone", items: [
    ["O18", "Saved posts are whole styled rooms, not things you can buy."],
    ["O19", "Image search finds look-alikes at any price, none matched to the room."],
    ["O20", "Listings show dimensions, but never against the buyer's own wall."],
    ["O21", "Cost estimators start at 1BHK. There's no path for one wall."],
    ["O22", "Paint visualisers show colour on a photo, with no size and no way to order."],
    ["O23", "Renter-makeover reels go viral; the comments ask where to buy."]] },
  { t: "Our own renovation", k: "couple", items: [
    ["O24", "Civil, paint, furniture, then décor: decided last, with the least budget."],
    ["O25", "Five vendors, and no single image that described the outcome."],
    ["O26", "“Fine in parts, disappointing as a whole. It doesn't look like one house.”"]] },
];

/** Assumption register A1–A14 with confidence (0–1), the disproof condition, and what the research later showed. */
export const assumptions: { id: string; t: string; c: number; dis: string; v?: { ok: boolean | null; t: string } }[] = [
  { id: "A1", t: "People want a home that feels coherent, not just well furnished.", c: 0.7, dis: "They judge satisfaction item by item, untroubled by mismatch.", v: { ok: true, t: "Held: “it doesn't look like one house” came up in homes and in our own case." } },
  { id: "A2", t: "People can't name a style, but recognise it when shown.", c: 0.7, dis: "They use style words accurately, unprompted.", v: { ok: true, t: "Held: feelings took far longer to describe than products. So vibes are photos, not names." } },
  { id: "A3", t: "The main obstacle is confidence, not cost.", c: 0.5, dis: "They knew exactly what they wanted and only budget stopped them.", v: { ok: false, t: "Half wrong: 73% named cost. Confidence and cost both block, so the price had to come early." } },
  { id: "A4", t: "Seeing it on their own wall makes people commit.", c: 0.5, dis: "Shown their own wall, they still defer as often.", v: { ok: true, t: "Held: 24 of 26 want to see it on their wall first." } },
  { id: "A5", t: "A few curated options beat unlimited choice.", c: 0.5, dis: "They ask for more options and get frustrated.", v: { ok: true, t: "Held in testing: four designs per round, with “More like this”." } },
  { id: "A6", t: "Renters want to personalise, but nothing permanent.", c: 0.7, dis: "Renters show no interest, or no constraint.", v: { ok: true, t: "Held: 7 of 8 renters name cost; landlord rules hold back 3 of 4 students." } },
  { id: "A7", t: "People would refresh more often if it were cheap and easy.", c: 0.3, dis: "Change stays a once-a-decade event, whatever the cost.", v: { ok: null, t: "Open: 14 of 26 haven't changed a room in two years. To test after launch." } },
  { id: "A8", t: "The wall is what people change first.", c: 0.5, dis: "They name furniture, lights or floors first." },
  { id: "A9", t: "Vendors read a reference loosely, and the customer can't hold them to it.", c: 0.7, dis: "Vendors reproduce references and customers see no gap.", v: { ok: true, t: "Held: 18 of 26 bought something that didn't fit or match." } },
  { id: "A10", t: "Coordinating purchases is the customer's unpaid work.", c: 0.9, dis: "Someone already does this coordination.", v: { ok: true, t: "Held: 13 of 26 name dealing with many vendors." } },
  { id: "A11", t: "Measuring is a real friction, not a minor one.", c: 0.5, dis: "Measurement was never an issue.", v: { ok: true, t: "Held: size came up as the silent blocker. Hence A4 sheet, tape or a visit." } },
  { id: "A12", t: "Decisions are made under pressure: a vendor waiting, family disagreeing.", c: 0.5, dis: "They describe calm, private decisions." },
  { id: "A13", t: "The gap is worst for a partial upgrade, not a full renovation.", c: 0.5, dis: "Full renovations report equal difficulty." },
  { id: "A14", t: "An interface could support this decision better than a vendor conversation.", c: 0.25, dis: "People are happy deciding with vendors and want no tool.", v: { ok: null, t: "The riskiest bet, so it's the one the prototype and usability tests are for." } },
];

export const rqs: { q: string; how: string; design: string }[] = [
  { q: "How does someone actually decide to change a space, and what do they know at the moment they commit?", how: "Interviews and contextual inquiry", design: "Everything needed to commit is on one screen: the design on their wall, the exact size and a GST-inclusive price." },
  { q: "What stops people acting on inspiration they've already saved?", how: "Home visits, survey (23 of 26 save ideas)", design: "Start from a photo of their own wall, not from the saved ideas. Value in under a minute." },
  { q: "How do people describe how a space should feel, without design words?", how: "Interviews, empathy maps", design: "Vibes are photos of real rooms, and “calm, beige, with mountains” works as well as tapping one." },
  { q: "Where does coherence break across separate decisions, and who notices?", how: "Our own renovation, home visits", design: "Complete the look: two paintings and a lamp in the mural's own colours, in one cart." },
  { q: "What changes when the person doesn't own the home?", how: "Survey split by home (renters n = 8)", design: "Owner or renter comes first, and changes the material: peel-and-stick fabric for renters." },
  { q: "What does the execution side see as the customer's failure, and the other way round?", how: "Vendor, printer and installer talks", design: "Size is checked before printing, panels are split for the installer, and a wrong size is reprinted free." },
  { q: "When does a preview change a decision, rather than just decorate it?", how: "Usability tests, 15 students", design: "The preview carries real size and price, with before/after on their photo, so it leads to an order." },
];

/** Price ladder (DP §4.3): there is no rung with design help between one wall and a whole home. Values in ₹, for a log bar. */
export const ladder = [
  { t: "Paint one wall", d: "No design input", lo: 1500, hi: 3000 },
  { t: "Wallpaper accent wall", d: "Catalogue only", lo: 11000, hi: 11000 },
  { t: "MAD Spaces wall", d: "Designed on your photo, printed, installed", lo: 15000, hi: 20000, us: true },
  { t: "Full-home interiors, entry", d: "Package-led design", lo: 452000, hi: 557000 },
  { t: "Typical 2BHK interiors", d: "Designer-led", lo: 1100000, hi: 1900000 },
];

/** Comparative matrix (DP §4.5.1). 2 = yes, 1 = partly, 0 = no. */
export const compCols = ["Design help", "Fits your space", "Preview", "Ties it together", "Gets it done"];
export const compRows: { t: string; v: number[]; cost: string; us?: boolean }[] = [
  { t: "DIY from social media", v: [0, 0, 0, 0, 0], cost: "Very low" },
  { t: "Local paint dealer", v: [1, 0, 1, 0, 1], cost: "Low" },
  { t: "Brand colour visualiser", v: [1, 1, 1, 0, 0], cost: "Free" },
  { t: "Wallpaper dealer", v: [1, 1, 1, 0, 1], cost: "Low–medium" },
  { t: "Décor e-commerce", v: [1, 1, 1, 1, 1], cost: "Low" },
  { t: "AR product placement", v: [0, 1, 1, 0, 0], cost: "Free" },
  { t: "Room-scan design tool", v: [1, 2, 2, 1, 1], cost: "Free" },
  { t: "Local contractor", v: [0, 2, 0, 0, 2], cost: "Low–medium" },
  { t: "Independent designer", v: [2, 2, 1, 2, 2], cost: "Fee + work" },
  { t: "Interior design platform", v: [2, 2, 2, 2, 2], cost: "Several lakh" },
  { t: "MAD Spaces", v: [2, 2, 2, 2, 2], cost: "₹15–20k a wall", us: true },
];
export const cases = [
  { t: "Room-scan apps", got: "A phone can capture a room with real scale.", stop: "They place products; they don't tell you what's right." },
  { t: "Full-service platforms", got: "People will pay for design plus execution.", stop: "The smallest thing you can buy is a whole home." },
  { t: "The paint incumbent", got: "Moving from “share of surface” to “share of space”.", stop: "Coordination still means hiring a design service." },
  { t: "Inspiration apps", got: "Micro-makeovers are a measurable trend.", stop: "They create the desire, then hand off nothing." },
];

/** Stakeholder map from the DP pre-ideation research record (Table 5.1), by proximity to the decision. */
export const rings = [
  { r: "Primary", sub: "Makes and shares the decision", groups: [
    { t: "Makes the decision", who: ["Homeowner", "Renter"], rel: "Holds the intent, the budget and the consequence." },
    { t: "Shares the decision", who: ["Spouse", "Parents", "Household"], rel: "Can veto, and often has a different taste." }] },
  { r: "Secondary", sub: "Shapes the decision", groups: [
    { t: "Retail", who: ["Paint shop", "Wallpaper shop", "Décor store", "Salesperson"], rel: "Frames the options the customer sees." },
    { t: "Designers", who: ["Interior designer", "Consultant"], rel: "Supplies judgement, at a price and a scope." },
    { t: "Influence", who: ["Instagram", "Influencers", "Friends"], rel: "Sets the aspiration and the reference photo." }] },
  { r: "Tertiary", sub: "Executes and supplies", groups: [
    { t: "Execution", who: ["Painter", "Carpenter", "Installer", "Electrician", "Contractor"], rel: "Decides whether the intent survives to reality." },
    { t: "Supply", who: ["Manufacturer", "Printer", "Distributor", "Logistics"], rel: "Decides what is available, and how soon." }] },
  { r: "Context", sub: "Constrains the decision", groups: [
    { t: "Permission", who: ["Landlord", "Society", "Builder"], rel: "Decides what is permitted at all." },
    { t: "Money", who: ["Home loan EMI"], rel: "Decides what is left to spend after the flat." }] },
];
export const surveyHead = [
  { v: "73%", t: "name cost as a barrier" }, { v: "24/26", t: "want to see it on their wall first" },
  { v: "25/26", t: "would spend under ₹50,000 on a room" }, { v: "14/26", t: "prefer one service for design to install" },
];
export const surveyPages = Array.from({ length: 8 }, (_, i) => `svy/${String(i + 1).padStart(2, "0")}.webp`);

export const people = [
  { id: "sakshi", init: "SJ", name: "Sakshi Jain", age: "20 · College student", home: "Shares a room in a PG in Indore", color: "#2f7a64", bg: "#e3f0ea",
    quote: "I want my corner to feel like mine, without breaking PG rules or losing my deposit.",
    goals: ["A calm, personal corner to study and unwind in", "Small, cheap steps she can pay for herself", "Things she can pack up for the next room"],
    frustrations: ["No nails, no tape on the paint, no painting", "Online buys look different once they arrive", "Can't tell what size suits the wall above her bed"],
    survey: [{ n: "4/4", t: "aren't sure how a change will look" }, { n: "4/4", t: "bought something that didn't fit or match" }, { n: "3/4", t: "are held back by landlord or hostel rules" }],
    signal: "Vendors are not her barrier. Rules and not knowing how it will look are." },
  { id: "rohan", init: "RM", name: "Rohan Mehta", age: "27 · Marketing executive", home: "Rents a 1BHK in Pune", color: "#b0641d", bg: "#f6e9da",
    quote: "Why spend on a flat that isn't mine? But I still want to come home to something that feels like me.",
    goals: ["A flat that feels like home after a long day", "Change he can afford, without risking his deposit", "Pieces he can take to the next flat"],
    frustrations: ["The landlord says no drilling or painting", "Doesn't know local vendors, or what to ask for", "Saved ideas keep piling up; none get done"],
    survey: [{ n: "7/8", t: "name cost as a barrier" }, { n: "7/8", t: "would spend under ₹10,000 on a room" }, { n: "8/8", t: "say seeing it on their wall first is important" }],
    signal: "He's not short of ideas. Cost and permanence stop him." },
  { id: "amit", init: "AJ", name: "Amit Joshi", age: "34 · Bank officer", home: "Owns his first 2BHK in Nashik", color: "#2c4fa3", bg: "#e2e8f6",
    quote: "We finally own our home. It works; it just doesn't feel finished.",
    goals: ["A living room that feels finished and “us”", "One room at a time, within a set budget", "Done quickly, without weeks of dust"],
    frustrations: ["Coordinating painter, carpenter, electrician and shops", "What the vendor made didn't match the photo", "Little budget left after the EMI and furniture"],
    survey: [{ n: "10/14", t: "name cost, including all 7 recent buyers" }, { n: "9/14", t: "name dealing with many vendors" }, { n: "13/14", t: "say seeing it first is important" }],
    signal: "The pain is managing people, not a lack of taste." },
];

export const journey = [
  { name: "Wanting", pain: "Wants a change, but has no clear place to start. 14 of 26 haven't changed a room in 2 years.", fix: "Start small, with one room and a clear goal", mood: 0.55, feel: "Restless", act: "Notices the room feels unfinished, often before guests", touch: "Home · guests · festivals" },
  { name: "Inspiration", pain: "Plenty of ideas, none matched to their own room. 23 of 26 save décor ideas online.", fix: "Connect saved ideas to what fits their real space", mood: 0.85, feel: "Excited", act: "Saves ideas from Instagram, Pinterest, YouTube, friends' homes", touch: "Instagram · Pinterest" },
  { name: "Deciding", pain: "Can't see it on their own wall; fears a wrong purchase. 24 of 26 want to see it on their wall first.", fix: "See the result on their own wall before they spend", mood: 0.25, feel: "Unsure", act: "Judges if an idea suits the room, its size and budget; asks family", touch: "Family · catalogues · shops" },
  { name: "Coordinating", pain: "Many vendors, each doing one part; nobody owns the look. 13 of 26 name many vendors.", fix: "One point of contact instead of many vendors", mood: 0.15, feel: "Stressed", act: "Finds and negotiates with painters, carpenters, shops, sellers", touch: "Painters · carpenters · sellers" },
  { name: "Executing", pain: "The reference gets lost in interpretation. 18 of 26 bought something that didn't fit or match.", fix: "Make the result match what was approved, quickly and cleanly", mood: 0.1, feel: "Let down", act: "Work is done or parcels arrive; lives through dust and delay", touch: "Vendor team · delivery" },
  { name: "Living with it", pain: "Works, but not cohesive or personal; the next room waits.", fix: "Keep a room cohesive and easy to refresh, reversibly for renters", mood: 0.35, feel: "Settled, not happy", act: "Uses the room, notices what doesn't match, puts off the next change", touch: "Daily use · guests" },
];

export const insights = [
  { title: "“I have so many pins. I just don't know which one works on my wall.”", answer: "Designs appear on a photo of their own wall in under a minute, before any form." },
  { title: "Size is the silent blocker: people delay, or buy extra rolls.", answer: "Exact size from an A4 sheet on the wall, a tape, or a measure visit, plus a free reprint if our size is wrong." },
  { title: "A price that comes last feels like a trick.", answer: "A GST-inclusive price on the design screen, with the breakup one tap away. Never “+ GST”." },
  { title: "Too many choices freeze people.", answer: "Four designs per round, on their wall, with “More like this” and a new vibe one tap away." },
  { title: "Wall, art and light bought apart never feel like one room.", answer: "Complete the look: two paintings and a lamp in the mural's own colours, sold as a set." },
];
export const problem = "Urban Indian homeowners and renters want walls that feel personal, but can't see a design on their own wall, can't measure for print, and learn the price last. So they settle for a ready-made pattern, or do nothing.";
export const hmw = "…help people with little design knowledge and a limited budget confidently turn one real wall into a personal, made-to-measure design, and get it made and put up?";

export type Lit = { who: string; t: string };
export const principles: { t: string; d: string; why: string; lit: Lit[]; screen: string }[] = [
  { t: "Photo first", d: "Start from their wall, not a catalogue.", screen: "wall",
    why: "24 of 26 want to see it on their own wall first. Every vibe, size and price in the app hangs off one photo.",
    lit: [{ who: "Norman, 2013", t: "Conceptual models: show the result in the user's own world" }, { who: "Nielsen, 1994", t: "Heuristic #2: match between system and the real world" }] },
  { t: "Value in a minute", d: "Designs on the wall before any form.", screen: "designs",
    why: "People have plenty of saved ideas; what they lack is confidence. Sign-in waits until they're ready to pay.",
    lit: [{ who: "Wroblewski, 2008", t: "Gradual engagement: value before sign-up" }, { who: "Hick, 1952", t: "Fewer choices, faster decisions: four designs per round" }] },
  { t: "Price early & honest", d: "GST-inclusive, on the design screen.", screen: "price",
    why: "A price that appears only at the quote feels like a trick. 19 of 26 named cost as the barrier.",
    lit: [{ who: "Nielsen, 1994", t: "Heuristic #1: visibility of system status" }, { who: "Shneiderman, 1987", t: "Golden rules: reduce short-term memory load" }] },
  { t: "Calm walls", d: "Soft and wall-scale, never a pasted poster.", screen: "look",
    why: "Home visits showed rooms that work but don't feel cohesive, one vendor at a time.",
    lit: [{ who: "Nielsen, 1994", t: "Heuristic #8: aesthetic and minimalist design" }, { who: "Gestalt", t: "Similarity: wall, art and lamp read as one room" }] },
  { t: "Never stuck", d: "Every failure has a next step.", screen: "exact",
    why: "A dark photo, an A4 sheet not found or a failed payment used to end the journey. Now each one says what happened, what's saved and what to do.",
    lit: [{ who: "Nielsen, 1994", t: "Heuristic #9: help users recover from errors" }, { who: "Shneiderman, 1987", t: "Golden rules: permit easy reversal of actions" }] },
];

export const moscow = {
  must: ["Photo of the wall", "Corners + wall mask", "Vibe or own words", "4 designs per round", "Exact size: A4 / tape / visit", "Material + live price", "Cart, checkout, UPI"],
  should: ["Edit and compare", "Paintings + lamp", "Multi-room cart", "Library of real homes", "Install guide per panel", "Marathi", "Report a problem"],
  later: ["Family vote on 3", "Match my sofa", "Room-aware vibes", "Festival walls", "Name on the mural", "Renter-safe badge", "Day / night preview"],
  rule: "If a feature doesn't help someone see it on their wall, trust the price or get it put up, it waits.",
  themes: [
    { t: "See it", ideas: ["Design on my photo", "Before / after", "Day / night view"] },
    { t: "Choose", ideas: ["Pick a vibe", "Describe in words", "Family vote on 3"] },
    { t: "Trust", ideas: ["Price before sign-up", "Real homes library", "Renter-safe badge"] },
    { t: "Get it done", ideas: ["A4 = size from a photo", "One installer, many rooms", "Matching art + lamp"] },
  ],
};

export const ia = {
  entry: "Home",
  main: { t: "Design a room", steps: [
    { t: "Photo of the wall", opts: ["Is this the wall?"] },
    { t: "Vibe", opts: ["18 vibes", "Describe it", "Own image"] },
    { t: "4 designs", opts: ["Edit", "Compare"] },
    { t: "Complete the look", opts: ["Paintings", "Lamp"] },
    { t: "Exact size", opts: ["A4 sheet", "Tape", "Measure visit"] },
    { t: "Material & price", opts: [] },
  ] },
  tabs: [
    { t: "Home", opts: ["Your home", "Room page"] },
    { t: "Library", opts: ["Themes", "Real homes", "Saved"] },
    { t: "Cart", opts: ["Checkout & pay", "Orders & tracking"] },
    { t: "Account", opts: ["Language · मराठी", "Help on WhatsApp"] },
  ],
};

/** The 16-screen design-a-room flow from the user-flow sheet, with recoveries. */
export const flow: { k: string; t: string; d: string; fail?: string }[] = [
  { k: "home", t: "Home", d: "One action above the fold: Design a room." },
  { k: "room", t: "Which room?", d: "A sheet asks which room, so names stay the same everywhere." },
  { k: "camera", t: "Camera", d: "Why we ask for the camera, before the system prompt." },
  { k: "wall", t: "Is this the wall?", d: "Four corners suggested; furniture stays in front.", fail: "Edges not found → drag the corners" },
  { k: "vibe", t: "Pick a vibe", d: "18 vibes as photos of real rooms, or describe it." },
  { k: "making", t: "Making designs", d: "Drafts appear as they finish; leave and we WhatsApp you." },
  { k: "designs", t: "4 designs", d: "Swipe four, flip before/after on the photo.", fail: "↺ New vibe · More like this" },
  { k: "edit", t: "Edit", d: "Photo edits: zoom, mirror, warmer, “make it pink”." },
  { k: "look", t: "Complete the look", d: "Two paintings and a lamp in the same colours, priced." },
  { k: "exact", t: "Exact size", d: "A4 sheet (most accurate), tape, or a measure visit.", fail: "A4 not found → tape or book a visit" },
  { k: "tape", t: "Tape size", d: "Feet and inches first, centimetres second." },
  { k: "price", t: "Material & price", d: "Owner or renter first; GST included on every line." },
  { k: "cart", t: "Cart · 3 rooms", d: "Many rooms, one delivery, one installer visit." },
  { k: "checkout", t: "Checkout", d: "We check every wall before printing; free reprint." },
  { k: "pay", t: "Pay", d: "50% now, the rest after installation.", fail: "Payment failed / pending → retry, nothing lost" },
  { k: "placed", t: "Order placed", d: "What happens next, with dates." },
];

/** Colour tokens from design-system/tokens.json (light theme), with WCAG notes. */
export const colors = [
  { n: "ground", v: "#F6F3EE", u: "Page background", on: "#1B1A18" },
  { n: "surface", v: "#FFFFFF", u: "Cards, sheets, inputs", on: "#1B1A18" },
  { n: "surface-sand", v: "#EFEAE1", u: "Tips, quiet tiles", on: "#1B1A18" },
  { n: "ink", v: "#1B1A18", u: "Text and icons · 15.7:1", on: "#FFFFFF" },
  { n: "ink-muted", v: "#5F5A52", u: "Secondary text · 6.2:1", on: "#FFFFFF" },
  { n: "action", v: "#FAE01A", u: "The one main action · 13:1 with ink", on: "#1B1A18" },
  { n: "border-control", v: "#8C857A", u: "Inputs and chips · 3.3:1", on: "#FFFFFF" },
  { n: "divider", v: "#E4DED4", u: "Rows inside a card", on: "#1B1A18" },
  { n: "success", v: "#2E6B3F", u: "Done, guarantee · 5.8:1", on: "#FFFFFF" },
  { n: "danger", v: "#B3261E", u: "Problems, flags · 5.9:1", on: "#FFFFFF" },
];
export const typeScale = [
  { n: "Display", s: 34, w: 600, sample: "Your wall, made to measure.", u: "Moments only: first visit, order placed" },
  { n: "Title", s: 26, w: 600, sample: "Is this the wall?", u: "One per screen" },
  { n: "Heading", s: 18, w: 700, sample: "Material & price", u: "Card and section heads" },
  { n: "Body", s: 16, w: 400, sample: "Measure corner to corner (A).", u: "Reading text; inputs never below 16px" },
  { n: "Label", s: 14, w: 500, sample: "Peel-and-stick · removable", u: "Chips, field labels" },
  { n: "Fine", s: 13, w: 400, sample: "GST included (₹3,249)", u: "Fine print only" },
];
export const spacing = [4, 8, 12, 16, 20, 24, 32];
export const radii = [{ n: "sm", v: 8 }, { n: "md", v: 12 }, { n: "lg", v: 16 }, { n: "sheet", v: 20 }, { n: "pill", v: 999 }];
export const voice = [
  { bad: "Initiating capture", good: "We take it when the phone is still." },
  { bad: "Price + GST", good: "₹20,500, GST included" },
  { bad: "AI magic is happening!", good: "Making your designs · about 20 seconds left" },
  { bad: "ADD TO CART", good: "Add to cart" },
];

export const scan = [
  { k: "scan1", t: "One photo", d: "A tip asks for all four corners in frame." },
  { k: "wall", t: "Corners found", d: "Suggested corners, a magnifier to adjust." },
  { k: "scan2", t: "Wall mask", d: "Sofa, switchboards and frames stay in front." },
  { k: "scan3", t: "On your wall", d: "Real perspective, real size, the photo's own light." },
];
export const underHood = [
  { t: "Homography", d: "Four corners map the flat design onto the wall in the photo, so it follows the perspective." },
  { t: "A4 for scale", d: "A sheet of known size (21 × 29.7 cm) on the wall turns pixels into centimetres for print." },
  { t: "Light, not colour", d: "Only the photo's lightness blends in, so a yellow wall doesn't tint the design." },
];

export const vibes = [
  { k: "beach", t: "Beach vibes" }, { k: "kids", t: "Beach for children" }, { k: "forest", t: "Forest & mountains" }, { k: "white3d", t: "White 3D" },
  { k: "indciv", t: "Indian civilisation" }, { k: "japandi", t: "Japandi" }, { k: "texture", t: "Texture" }, { k: "moon", t: "Moon & astronomy" },
  { k: "floral", t: "Floral" }, { k: "brutal", t: "Brutalism" }, { k: "wabi", t: "Wabi vintage" }, { k: "trad", t: "Traditional Indian" },
  { k: "luxe", t: "Quiet luxury", added: true }, { k: "geo", t: "Soft geometric", added: true }, { k: "abstract", t: "Soft abstract", added: true },
  { k: "pichwai", t: "Pichwai & pooja", added: true }, { k: "folk", t: "Indian folk", added: true }, { k: "kidsjungle", t: "Kids: jungle & sky", added: true },
];

export const rates = [
  { k: "fabric", t: "Peel-and-stick fabric", d: "Removable · best for renters", r: 100 },
  { k: "paper", t: "Non-woven wallpaper", d: "Pasted · lasts longest", r: 85 },
  { k: "vinyl", t: "Washable vinyl", d: "Kitchens and kids' rooms", r: 115 },
];

export const after = [
  { k: "track", t: "Track the order", d: "Seven steps to install day." },
  { k: "install", t: "Install guide", d: "Panel order, or hang it yourself." },
  { k: "report", t: "Report a problem", d: "Photo + panel number; free reprint if we erred." },
  { k: "orders", t: "My orders", d: "Status, date, amount paid." },
  { k: "yourhome", t: "Your home", d: "Finished rooms, ready for the next wall." },
];
export const trackSteps = ["Placed", "Size checked", "Printing", "Shipped", "Install day", "Done", "Rated"];

export const studio = ["Orders queue with due dates", "Wall size vs. measured size check", "Auto panel split with 5 cm bleed", "Cut-outs for switches & windows", "Approve & send print files", "Ask the customer, in one tap"];
export const installer = ["Today's jobs with address & time", "Panel order: P1, P2 … P6", "Step checklist per panel", "Before / after photos", "Completion code from customer", "Report a problem on site"];
export const pipeline = ["Order paid", "Size checked", "Panels split", "Printed & QC", "Packed P1–P6", "Installer visit", "Photo proof & code"];

export const edgeItems = [
  { name: "Photo too dark", message: "We can't see the wall's edges in this light.", action: "Tips and retake", back: "Use a sample room" },
  { name: "Not a wall", message: "This looks like a window or a door. Try the wall next to it.", action: "Retake photo", back: "Pick from gallery" },
  { name: "Edges not found", message: "We couldn't find all four corners.", action: "Drag the corners", back: "Cover the whole photo" },
  { name: "A4 not found", message: "We couldn't see the sheet. Your design is saved.", action: "Enter a tape size", back: "Book a measure visit" },
  { name: "Image too small", message: "Your image will look soft at 10 ft. Try a bigger one.", action: "Choose another", back: "Use it anyway" },
  { name: "Tape ≠ photo", message: "Your tape size and the photo disagree by 18 cm.", action: "Check the tape", back: "Book a measure visit" },
  { name: "City not served", message: "We don't install in your city yet.", action: "Get the DIY kit", back: "Tell me when you do" },
  { name: "Payment failed", message: "Nothing was charged. Your cart is saved.", action: "Retry payment", back: "Pay another way" },
  { name: "Offline mid-upload", message: "You're offline. The upload will resume.", action: "Keep waiting", back: "WhatsApp me when done" },
];

export const testing = {
  people: 15, tasks: ["Pick a feel", "Compare designs", "Read the price"], rating: "4/5", ratingT: "“I know what I'll pay”",
  screens: [{ k: "t1", t: "Home → Design a room", h: 1 }, { k: "t2", t: "Is this the wall?", h: 2 }, { k: "t3", t: "Four designs", h: 3 }, { k: "t4", t: "Material & price", h: 4 }],
  removed: "Repeated labels, a second progress bar, a web page that can't download.",
  fixed: "One room name everywhere, matching estimates, links that went nowhere now open real screens.",
  added: "Sign-in, offline and error states, photo problems, design limits, failed payment, a WhatsApp opt-in, a PDF link, care and warranty.",
};

export const business = [
  { v: "₹23,540", t: "Planned first order, ex-GST" }, { v: "34.4%", t: "Contribution margin in FY28" },
  { v: "20 walls", t: "Paid pilot in Nashik, Jan–Apr 2027" }, { v: "FY29", t: "EBITDA break-even" },
  { v: "₹27.54 Cr", t: "Revenue target by FY32" }, { v: "₹50 lakh", t: "Pre-seed ask" },
];

export const madChapters = ["Intro", "Discover", "Define", "Ideate", "Design", "Test", "Reflect"];

const BPD = Array.from({ length: 32 }, (_, i) => `pack:bpd/${String(i + 1).padStart(2, "0")}.webp`);
const SHEETS = Array.from({ length: 24 }, (_, i) => M(`sheets/${String(i + 1).padStart(2, "0")}.jpg`));

export const madSlides: Slide[] = [
  { id: "cover", chapter: "Intro", kind: "mad", part: "cover", secs: 30, notes: ["MAD Spaces: one photo of your wall becomes a made-to-measure design, seen on your own room, priced upfront, printed and installed."] },
  { id: "overview", chapter: "Intro", kind: "mad", part: "overview", secs: 40, label: "Project overview", title: "As easy to order as a phone cover",
    notes: ["Mission: a personal, made-to-measure wall, designed around the customer's own wall, not a catalogue."],
    ask: [{ q: "What was your role?", a: "I led research, flows, the design system and every high-fidelity screen, then built a working prototype that runs from photo to installed wall." }] },
  { id: "process", chapter: "Intro", kind: "mad", part: "process", secs: 40, label: "Design approach", title: "Discover, define, ideate, design, test", notes: ["The process moved back and forth. We started with a hypothesis and let the research change it."] },
  { id: "deck", chapter: "Intro", kind: "decks", secs: 30, label: "Design presentation · A3", title: "The 24-sheet case study",
    grid: SHEETS, pages: SHEETS.map((image) => ({ image, week: "DP case study" })), notes: ["The full A3 presentation, playing. Click for the next sheet."] },

  { id: "context", chapter: "Discover", kind: "mad", part: "context", secs: 50, label: "Context & market", title: "Indian homes get finished in pieces",
    notes: ["People already spend on walls; the journey is what's broken.", "Each vendor reads the reference photo their own way."] },
  { id: "observe", chapter: "Discover", kind: "mad", part: "observe", secs: 60, label: "Structured observation · O1–O26", title: "26 things we saw before reading a single report",
    notes: ["Written down as it happened, not what it meant. Grouped by where we saw it, not by theme."],
    ask: [{ q: "Why observe before secondary research?", a: "It's the only stage where you can still be surprised. Once you've read market reports, you start seeing what the reports describe." }] },
  { id: "assumptions", chapter: "Discover", kind: "mad", part: "assumptions", secs: 60, label: "Assumption register · A1–A14", title: "Fourteen beliefs, each with a way to be wrong",
    notes: ["Every assumption carries what would disprove it. A14, that an interface can do this at all, had the lowest confidence on purpose."] },
  { id: "rq", chapter: "Discover", kind: "mad", part: "rq", secs: 40, label: "Research questions", title: "Seven questions about behaviour, none about our app",
    notes: ["None asks whether someone would use an app or pay for it. A preference about a hypothetical product is close to worthless."] },
  { id: "ladder", chapter: "Discover", kind: "mad", part: "ladder", secs: 45, label: "Price mapping", title: "Design help is only sold in bulk",
    notes: ["Between ₹11,000 of unadvised material and several lakh of full-home service, there's no rung. That gap is where MAD Spaces sits."] },
  { id: "compete", chapter: "Discover", kind: "mad", part: "compete", secs: 60, label: "Existing solutions · competitive study", title: "Every column is filled. No row fills them all, cheaply",
    notes: ["The gap isn't a missing feature, it's a missing combination."] },
  { id: "study", chapter: "Discover", kind: "mad", part: "study", secs: 45, label: "User study", title: "Where walls are lived with, sold, printed and put up",
    notes: ["We looked at what people actually do, not whether they like our idea."],
    ask: [{ q: "How many people did you talk to?", a: "12 interviews, 8 home visits, 4 expert and vendor talks, and 26 survey responses, split by home situation." }] },

  { id: "stakeholders", chapter: "Discover", kind: "mad", part: "stakeholders", secs: 50, label: "Stakeholder map", title: "Mapped by how close they sit to the decision",
    notes: ["Spouse and parents sit in the inner ring with the buyer, which the market never does."],
    ask: [{ q: "Why map by proximity, not importance?", a: "The design question is about a decision. Proximity separates who shapes it from who executes it, and shows that the people shaping it mostly profit from its outcome." }] },
  { id: "personas", chapter: "Define", kind: "personas", secs: 60, label: "Personas · DFP research boards", title: "Three homes, three reasons to wait",
    targetLabel: "Pilot user · Nashik", levelLabel: "Ready to spend on one wall", literacyLabel: "What the survey says",
    people: [
      { name: "Sakshi", role: "The student in a PG", image: ph("ananya"), level: 0.2, facts: ["20 · Indore", "College student", "Shares a PG room"],
        profile: [["Age", "20"], ["Home", "Shared PG room, moves every year"], ["Budget", "Pocket money"], ["Held back by", "PG rules, deposit"]],
        literacy: "4/4 aren't sure how a change will look · 3/4 are held back by landlord or hostel rules (n = 4)",
        behaviours: ["Saves reels and pins; copies small ideas", "Buys posters, fairy lights and stickers online", "Rearranges instead of adding"],
        needs: ["Reversible, damage-free options", "Confidence before buying", "Low-cost pieces that travel with her"] },
      { name: "Rohan", role: "The young renter", image: ph("p-rohan"), level: 0.45, facts: ["27 · Pune", "Marketing executive", "Rents a 1BHK"],
        profile: [["Age", "27"], ["Home", "Rented 1BHK, 11-month agreement"], ["Budget", "Under ₹10,000 a room"], ["Held back by", "Cost, no drilling"]],
        literacy: "7/8 name cost as a barrier · 8/8 say seeing it on their wall first matters (n = 8)",
        behaviours: ["Saves ideas on Instagram and Pinterest", "Buys movable things: plants, lamps, rugs", "Puts bigger changes off “until the next flat”"],
        needs: ["Reversible options he can take along", "To see it on his own wall first", "One point of contact, at a low cost"] },
      { name: "Amit", role: "The first-time homeowner", image: ph("owner"), level: 0.75, target: true, facts: ["34 · Nashik", "Bank officer", "Owns a 2BHK"],
        profile: [["Age", "34"], ["Home", "First 2BHK, wife and son"], ["Budget", "A set amount, room by room"], ["Held back by", "Many vendors, EMI"]],
        literacy: "10/14 name cost · 9/14 name dealing with many vendors · 13/14 want to see it first (n = 14)",
        behaviours: ["Finished the essentials first; the walls wait", "Collects references and asks family", "Compares several quotes, then postpones"],
        needs: ["One point of contact", "To see it before committing", "A cohesive look, installed quickly"] },
    ],
    notes: ["Composites: names and details are illustrative; every number is a real survey count."],
    ask: [{ q: "Why three personas and not one?", a: "The survey splits clearly by home: students are held back by rules, renters by cost, owners by cost, many vendors and time. One average user would hide that." }] },
  { id: "journey", chapter: "Define", kind: "journey", secs: 60, label: "User journey map", title: "Changing one room, from wanting it to living with it", note: "From the A3 journey map · survey counts out of 26 · hover a stage",
    stages: journey, notes: ["The pain sits in the middle three stages: deciding, coordinating, executing."] },
  { id: "insights", chapter: "Define", kind: "problems", secs: 60, label: "Key research insight", title: "Five things the research kept saying",
    statement: hmw.replace("…", "How might we "), items: insights, notes: ["Click each insight for the design answer."] },
  { id: "principles", chapter: "Define", kind: "mad", part: "principles", secs: 45, label: "Design principles", title: "Five rules for every screen", notes: ["Each principle comes from an insight, and rests on a recognised usability principle."] },

  { id: "problem", chapter: "Define", kind: "mad", part: "problem", secs: 45, label: "Problem statement", title: "What we set out to solve", notes: ["Written to contain no solution: no app, tool, kit or service."] },
  { id: "ideation", chapter: "Ideate", kind: "mad", part: "moscow", secs: 50, label: "Ideation · MoSCoW", title: "From many ideas to the few that matter",
    notes: ["We brainstormed on paper, clustered ideas into themes, then ranked them by impact and effort."] },
  { id: "ia", chapter: "Ideate", kind: "mad", part: "ia", secs: 40, label: "Information architecture", title: "One action on top, everything else one tap away",
    notes: ["A first-time visitor never needs to understand the whole map."] },
  { id: "evolution", chapter: "Ideate", kind: "mad", part: "evolution", secs: 45, label: "Wireframes → high fidelity", title: "Grey boxes first, so we argued about order, not colour",
    notes: ["Each frame kept one primary action at the bottom, in thumb reach."] },
  { id: "flow", chapter: "Ideate", kind: "mad", part: "flow", secs: 60, label: "User flow", title: "16 screens from “Design a room” to an order on its way",
    notes: ["Main path in black; recoveries in yellow."] },

  { id: "ds-foundations", chapter: "Design", kind: "mad", part: "foundations", secs: 60, label: "Design system · foundations", title: "Warm paper, ink and one loud yellow",
    notes: ["The app carries the Mad Design Solutions identity. Yellow is the one main action on a screen, never a state or decoration."],
    ask: [{ q: "Why only one yellow button?", a: "Yellow means “this is the next step”. If it also meant selected, tag or decoration, it would stop meaning anything. Selection is ink: a 2px outline and a check." }] },
  { id: "ds-type", chapter: "Design", kind: "mad", part: "type", secs: 45, label: "Design system · type & voice", title: "Two scripts, one voice",
    notes: ["Helvetica Neue for Latin, Anek Devanagari for Marathi and Hindi. Sentence case everywhere: uppercase breaks in Marathi."] },
  { id: "ds-components", chapter: "Design", kind: "mad", part: "components", secs: 60, label: "Design system · components", title: "The parts every screen is built from",
    notes: ["Built here from the same tokens as the app. Try them: chips, option cards and the price line all respond."] },
  { id: "scan", chapter: "Design", kind: "mad", part: "scan", secs: 50, label: "Hero feature · wall scan", title: "Your wall, not a stock photo", notes: ["The design takes only the photo's light and shadow, so it reads as part of the room."] },
  { id: "core", chapter: "Design", kind: "mad", part: "core", secs: 50, label: "Core experience", title: "Pick a feel, see four designs, make one yours", notes: ["Edits are photo edits. Compare two designs with a slider."] },
  { id: "vibes", chapter: "Design", kind: "mad", part: "vibes", secs: 40, label: "Themes & collection", title: "18 vibes, from 91 real rooms", notes: ["12 themes from the team's moodboard, plus 6 added in the app. Murals keep a light base, low contrast and true wall scale."] },
  { id: "price", chapter: "Design", kind: "mad", part: "price", secs: 50, label: "Size, price & order", title: "Without a surprise at the end", notes: ["GST included everywhere. Free reprint if our size is wrong."] },
  { id: "after", chapter: "Design", kind: "mad", part: "after", secs: 45, label: "After the order", title: "The service doesn't end at payment", notes: ["Tracking, install day, problems and ratings, in English or Marathi."] },
  { id: "vendor", chapter: "Design", kind: "mad", part: "vendor", secs: 45, label: "Vendor dashboards", title: "A wall that fits is decided after the customer pays", notes: ["The same order flows into the print studio dashboard and the installer app."] },
  { id: "edges", chapter: "Design", kind: "edges", secs: 50, label: "Edge cases", title: "A way out when things go wrong", sheet: "MAD Spaces · failure states", items: edgeItems,
    notes: ["Every failure says what happened, what's saved, one main action and one alternative."] },
  { id: "proto", chapter: "Design", kind: "mad", part: "proto", secs: 60, label: "Working prototype", title: "Try it: photo to installed wall", notes: ["This is the real prototype v3, running on the page."] },

  { id: "testing", chapter: "Test", kind: "mad", part: "testing", secs: 60, label: "Usability testing", title: "15 students, three tasks, think-aloud",
    notes: ["Heatmaps show where taps gathered on the four key screens."],
    ask: [{ q: "What changed after testing?", a: "Repeated labels and a second progress bar went; one room name everywhere; sign-in, offline, error, photo-problem and payment-failed states were added." }] },
  { id: "business", chapter: "Test", kind: "decks", secs: 40, label: "Business plan · Design Management", title: "Can it stand as a business?", ratio: "a4",
    grid: BPD, pages: BPD.map((image) => ({ image, week: "Business plan" })), pdf: bpPdf,
    stats: business.map((b) => ({ v: b.v, t: b.t })),
    notes: ["A 32-page start-up plan: market, competitors, SWOT, the four Ps, operations, a five-year model, funding and risks."] },

  { id: "end", chapter: "Reflect", kind: "end", secs: 20, title: "Thank you.", text: "MAD Spaces · your wall, made to measure.",
    links: [{ t: "Live prototype", href: "https://mad-spaces-prototype.vercel.app/" }, { t: "LinkedIn", href: "https://www.linkedin.com/in/heramb-bhavsar" }], notes: [] },
];

// ── Interview guide: the questions we took into homes, each tied to what it tests and where it led ──
export type GuideQ = { q: string; c: string };
export const guide: { t: string; rq: string; qs: GuideQ[]; connect: string }[] = [
  { t: "Opening", rq: "Orientation, not data", connect: "Kept factual and quick, so the real questions start from the person's own home.", qs: [
    { q: "How long have you lived here, and who lives with you?", c: "Sorts owners, renters and family homes, which became the three personas." },
    { q: "What has been changed in this home so far?", c: "Shows how much people have already done, so the app starts from their current wall, not a blank room." }] },
  { t: "A · The last real decision", rq: "RQ1", connect: "Retrospective and concrete: we ask what happened, not what they would like. Past behaviour gives evidence; future questions give politeness.", qs: [
    { q: "Tell me about the last change you made to this home. Start from the beginning.", c: "The story gives the real journey map: trigger, search, vendor, doubt, install." },
    { q: "What made you decide to do it then rather than earlier or later?", c: "Triggers were festivals, guests and moving in, so the app opens with occasions, not styles." },
    { q: "Who else was involved in deciding? What did they want?", c: "Decisions were shared, which led to the share link so family can see the same design." },
    { q: "Walk me through what you did first, then next. How long did it take?", c: "Weeks went on going back and forth, so design, size and price sit on one screen." },
    { q: "Where did the budget number come from? Before or after you knew what you wanted?", c: "Budgets came first and were vague, so a GST-inclusive price shows up as soon as a design is picked." },
    { q: "What did you take to the shop or show the vendor? What happened to it?", c: "Phone photos got lost in translation, so the app sends the vendor the exact wall, size and design." },
    { q: "At what point did you feel sure? What made you sure?", c: "People felt sure only after seeing it in place, which is why the preview is on their own wall." }] },
  { t: "B · Inspiration and translation", rq: "RQ2", connect: "Tests where a saved picture stops being useful: between liking it and someone being able to build it.", qs: [
    { q: "Do you save home images anywhere? Can you show me?", c: "Most saved on Instagram and Pinterest, so a saved photo can be the starting point for a design." },
    { q: "Pick one you like. What do you like about it? What would that mean in this room?", c: "People liked a feeling, not an object, so the app picks out the vibe, not a product." },
    { q: "Have you ever shown one of these to anyone who could make it happen? What did they say?", c: "Vendors replied with their stock, not the picture, so the design is printed to order." },
    { q: "Is there something you have wanted for a long time and not done? What stopped it?", c: "Fear of a costly mistake stopped them, which is why you see it on your wall before you pay." }] },
  { t: "C · Describing feel without design words", rq: "RQ3", connect: "If people sort fast but explain slowly, they recognise what they like but can't name it.", qs: [
    { q: "If someone walked into this room, what would you want them to feel?", c: "Answers were feelings like calm or warm, so the search takes feelings as well as styles." },
    { q: "Is there a room anywhere that feels the way you want yours to feel? Describe it.", c: "Everyone pointed to a real room, so vibes are photos of real rooms, not style names." },
    { q: "What kind of home would you never want? Why?", c: "Dislikes were clearer than likes, so you can rule things out as well as pick." },
    { q: "Card sort: twelve unlabelled room photos into yes, no and not sure, then explain the piles.", c: "Fast sorting with slow explaining became the tap-to-pick vibe board in onboarding." }] },
  { t: "D · Coherence and regret", rq: "RQ4", connect: "Regret shows what a preview has to catch before money is spent.", qs: [
    { q: "Is there anything in this home that doesn't sit right with the rest? Who noticed first?", c: "Clashes showed up later, so the preview shows the new wall next to what is already in the room." },
    { q: "If you could undo one decision, which one?", c: "Regrets were mostly colour and scale, the two things the preview shows true to size." },
    { q: "When did you realise: immediately, or later?", c: "Most realised only after install, which made the before-you-pay preview the core of the app." }] },
  { t: "E · Renting", rq: "RQ5", connect: "Renters were a separate group because permission, not taste, decides for them.", qs: [
    { q: "What are you allowed to change here? How do you know?", c: "Rules were unclear and verbal, so there is a renter-safe filter that shows only removable options." },
    { q: "Have you done anything you'd have to undo when you leave?", c: "Lost deposits came up often, so removable wallpaper is a first-class option, not an extra." },
    { q: "If something could go up and come down cleanly, what would you put up?", c: "Renters wanted one big statement wall, which became the default single-wall flow." },
    { q: "How long do you expect to stay? Does that change what you'd spend?", c: "Short stays meant small budgets, so prices start low and are shown per wall." }] },
  { t: "Vendor and expert guide", rq: "RQ6 · RQ7", connect: "The vendor side of the same decision: where wrong measurements and late changes cost money.", qs: [
    { q: "Describe a customer who came in this week. What did they want and how did they say it?", c: "Customers described feelings vendors couldn't use, so the app hands vendors a finished design." },
    { q: "What do customers bring with them, and what do you do with it?", c: "Screenshots with no sizes, so every job reaches the vendor with exact measurements." },
    { q: "How do you show them what the result will look like?", c: "Mostly with a catalogue, which is the gap the on-wall preview fills." },
    { q: "How often do customers change their mind after work starts? What does it cost you?", c: "Late changes cost vendors money, so the design is locked before the job is sent." },
    { q: "Who measures, and when? What happens when the measurement is wrong?", c: "Wrong sizes meant reprints, so the wall is measured in the app from the photo and checked on site." }] },
];

// ── Strategy map: the same stakeholders by power over the decision and interest in it ──
export const strategy = [
  { k: "satisfy", t: "Meet their needs", sub: "High power · low interest", bg: "#C29102", fg: "#FFFFFF",
    who: ["Landlord", "Society", "Builder", "Home loan EMI"], how: "They can stop a change without caring how it looks. Removable wallpaper and a renter-safe filter answer the landlord before the question is asked." },
  { k: "manage", t: "Manage closely", sub: "High power · high interest", bg: "#FAE01A", fg: "#1B1A18",
    who: ["Homeowner", "Renter", "Spouse", "Parents", "Interior designer", "Contractor"], how: "They decide and pay. The design is shown on their own wall with a shareable link, so the family decides together and the quote is fixed before anyone commits." },
  { k: "monitor", t: "Keep into account", sub: "Low power · low interest", bg: "#EFEAE1", fg: "#1B1A18",
    who: ["Influencers", "Instagram", "Friends", "Manufacturer", "Distributor", "Logistics", "Printer"], how: "They shape taste and supply in the background. Vibes come from real rooms they already see, and print and delivery stay behind the scenes." },
  { k: "inform", t: "Keep informed", sub: "Low power · high interest", bg: "#FCF3B0", fg: "#1B1A18",
    who: ["Painter", "Carpenter", "Installer", "Electrician", "Wallpaper shop", "Paint shop", "Décor store", "Salesperson"], how: "They make it real and lose money on wrong sizes. Each job reaches them with the exact wall size, material and photo, so nothing is guessed on site." },
];

// ── Problem statement, split into the four parts it names ──
export const statement = {
  parts: [
    { k: "Who", t: "A person changing part of their urban Indian home", d: "Owners and renters, partial upgrades rather than full renovations." },
    { k: "Can", t: "can recognise what they want", d: "They save pictures and sort rooms fast, but can't name a style." },
    { k: "Gap", t: "but cannot translate it into decisions that fit their actual space and work together as a whole", d: "Sizes, materials and colours are chosen one at a time, with no view of the whole wall." },
    { k: "Timing", t: "and they must commit to those decisions before they can see whether they were right.", d: "Money and permission go first; seeing the result comes last." },
  ],
  hmw: "How might we let people see a decision on their own wall, at its true size and price, before they commit to it?",
};
