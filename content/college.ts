/**
 * College design projects: four B.Des projects at IIITDM Jabalpur, each started with users,
 * plus the teamwork and presenting around them. Photos come from the project boards and events;
 * they ship packed in images/mad/col.json (see loadPack in content/mad.ts).
 */
import { M } from "./mad";
import type { Slide } from "./coinup";

export const C = (k: string) => M(`col/${k}.webp`);

export type Project = {
  id: string; n: string; short: string; title: string; course: string; color: string; ink: string; tint: string;
  board: string; cap?: string; extra: string; problem: string; for: string;
  figma?: string; thumb?: string; slides: string[]; stats: { v: string; t: string }[]; steps: { t: string; d: string }[]; team: string[]; link?: { t: string; href: string };
};

export const projects: Project[] = [
  {
    id: "keyboard", slides: ["fig/kb01","fig/kb02","fig/kb03","fig/kb04","fig/kb05","fig/kb06","fig/kb07","fig/kb08","fig/kb09","fig/kb10","fig/kb11","fig/kb12","fig/kb13","fig/kb14","fig/kb15"], n: "01", short: "Keyboard", title: "A keyboard you can actually clean", course: "Industrial design 1", color: "#E8590C", ink: "#FFFFFF", tint: "#FDEDE4",
    figma: "https://www.figma.com/design/HmtPtSUL2cuoR0TgPANkIO/Industrial-Design-1?node-id=0-1",
    board: "kb", extra: "kb-me", for: "Students who use laptops every day",
    problem: "Laptop keyboards collect dust in narrow gaps that normal cleaning can't reach. Keys turn sticky, and brushes, covers and cleaning slime only work for a while.",
    stats: [{ v: "8", t: "students in survey interviews" }, { v: "3", t: "existing fixes compared: brush, cover, slime" }, { v: "> phone", t: "keyboards carry more harmful microbes (PubMed Central)" }],
    steps: [
      { t: "Empathize", d: "Watched students clean, or not clean, their keyboards" },
      { t: "Research", d: "Survey interviews, a user journey and microbial contamination studies" },
      { t: "Define", d: "Existing fixes are temporary: dust comes back in days" },
      { t: "Ideate", d: "Form exploration of key shapes and spacing on paper" },
      { t: "Prototype", d: "A keyboard form built to be easy to clean" },
    ],
    team: ["Ashutosh Rana", "Heramb Bhavsar", "Eshwar Manju"],
  },
  {
    id: "onion", slides: ["fig/on01","fig/on02","fig/on03","fig/on04","fig/on05","fig/on06","fig/on07","fig/on08","fig/on09","fig/on10","fig/on11","fig/on12","fig/on13","fig/on14","fig/on15","fig/on16","fig/on17","fig/on18","fig/on19","fig/on20","fig/on21","fig/on22","fig/on23","fig/on24","fig/on25"], n: "02", short: "Onion farms", title: "Wiping morning dew off onion crops", course: "Design project · mentor Dr. Prabir Mukhopadhyay", color: "#2F7A3E", ink: "#FFFFFF", tint: "#E7F1E8",
    figma: "https://www.figma.com/design/PhwqfxhnraqAtr8EKiZbV6/DP---Agri?node-id=300-113",
    board: "on-final", cap: "Final presentation: research on the left, ideation, 3D model and a cardboard prototype on the right.", extra: "on-board", for: "Onion farmers in humid parts of Maharashtra",
    problem: "Onion farmers in humid climates lack a simple, affordable active control system to cut the hours of free water left on leaves by morning dew. That moisture breeds disease and can cost up to 40% of a crop.",
    stats: [{ v: "+5–10%", t: "expected gain in marketable bulb size" }, { v: "₹800–2,000", t: "expected saving on pesticide and fungicide" }, { v: "70–80%", t: "less manual labour and fatigue, expected" }],
    steps: [
      { t: "Empathize", d: "Field observation of fog and dew, AEIOU, interviews with farmers" },
      { t: "Research", d: "An expert interview, 3 personas, the diseases moisture causes, existing fixes" },
      { t: "Define", d: "Five whys: trapped moisture on the leaf is the root cause" },
      { t: "Ideate", d: "Sketches, then a dew-activated wiper with adjustable height and pressure" },
      { t: "Prototype", d: "3D model, materials research, a 40 mN safe wiping force, a cardboard model" },
    ],
    team: ["Ashutosh Rana", "Harshita Kamble", "Heramb Bhavsar"],
  },
  {
    id: "footwear", slides: ["fig/fw01","fig/fw02","fig/fw03","fig/fw04","fig/fw05","fig/fw06","fig/fw07","fig/fw08","fig/fw09","fig/fw10","fig/fw11"], n: "03", short: "Hostel footwear", title: "Footwear for hostel and travel life", course: "Product design · Prof. Puneet Tandon", color: "#2D4FA3", ink: "#FFFFFF", tint: "#E6ECF8",
    figma: "https://www.figma.com/design/X9ICfESbotu3Kgpv3sPD4w/dp-sem-4?node-id=0-1",
    board: "foot", extra: "foot-side", for: "Students in hostels and PGs who move often",
    problem: "People in hostels and PGs own several pairs of shoes but have nowhere to keep them, and when they travel the shoes get crushed and deformed.",
    stats: [{ v: "16/20", t: "struggle to manage their footwear" }, { v: "14/20", t: "compromise on shoes when they travel" }, { v: "15/20", t: "have had shoes damaged" }],
    steps: [
      { t: "Empathize", d: "Observed hostel rooms, corridors and packed bags" },
      { t: "Research", d: "20 users interviewed; how shoes break at toe, heel and midsole" },
      { t: "Define", d: "No single system for packing and storing shoes" },
      { t: "Ideate", d: "Three concepts, sketched and compared" },
      { t: "Prototype & test", d: "Paper and physical models; locking and base improved after testing" },
    ],
    team: ["Heramb Bhavsar", "and team"],
  },
  {
    id: "mad", slides: ["bpd:01","bpd:02","bpd:03","bpd:04","bpd:05","bpd:06","bpd:07","bpd:08","bpd:09","bpd:10","bpd:11","bpd:12","bpd:13","bpd:14","bpd:15","bpd:16"], n: "04", short: "MAD Spaces", title: "MAD Spaces: your wall, made to measure", course: "Design project (DP) · UX/UI", color: "#F4EC6B", ink: "#1B1A18", tint: "#FBF8D9",
    figma: "https://www.figma.com/design/A2H7ZD8FnqUPPYtY7Zc65N/DP-3?node-id=57-2408",
    board: "mad", extra: "mad-team", for: "Homeowners and renters finishing a room",
    problem: "People in Indian homes can't see a design on their own wall, can't measure for print, and learn the price last, so most walls stay as the builder left them.",
    stats: [{ v: "12", t: "interviews" }, { v: "8", t: "home visits" }, { v: "26", t: "survey responses" }],
    steps: [
      { t: "Empathize", d: "26 field observations in homes, shops and print workshops" },
      { t: "Research", d: "Interviews, home visits, a survey and expert talks" },
      { t: "Define", d: "Personas, a journey map and five insights" },
      { t: "Ideate", d: "MoSCoW, information architecture, wireframes" },
      { t: "Prototype & test", d: "A working prototype, tested with 15 students" },
    ],
    team: ["Heramb Bhavsar", "and team"],
    link: { t: "Open the full MAD Spaces case study", href: "/mad-spaces" },
  },
  {
    id: "money", thumb: "money-wall", slides: ["fig/mb01","fig/mb02","fig/mb03","fig/mb04","fig/mb05","fig/mb06","fig/mb07","fig/mb08","fig/mb09","fig/mb10","fig/mb11","fig/mb12","fig/mb13","fig/mb14","fig/mb15","fig/mb16","fig/mb17","fig/mb18","fig/mb19"], n: "05", short: "Money Bhai", title: "Money Bhai: financial advice for small-town India", course: "Design thinking · Business hackathon · Team Getalife", color: "#C7361B", ink: "#FFFFFF", tint: "#FBE8E3",
    figma: "https://www.figma.com/design/aJUGU2deAAELSGgSP4q7NO/Business-Hack?node-id=0-1",
    board: "money", cap: "The two people we designed for, from our hackathon deck.", extra: "money-comp", for: "People and small businesses in tier 2–3 India",
    problem: "Millions in tier 2–3 India lack accessible, trustworthy financial guidance, so they rely on informal, risky options with no safety net.",
    stats: [{ v: "82%", t: "prefer advice from a local bank agent over an app" }, { v: "89%", t: "engage better with vernacular interfaces" }, { v: "12%", t: "understand mutual funds; 78% save informally" }],
    steps: [
      { t: "Empathize", d: "User journey and empathy map of first-time savers" },
      { t: "Research", d: "Trust, language and financial-literacy gaps from national surveys" },
      { t: "Define", d: "Two personas: an entry-level employee and Vijay, a smallholder farmer" },
      { t: "Ideate", d: "Competitor analysis of Groww and ET Money: no vernacular, no voice" },
      { t: "Prototype", d: "A WhatsApp-first advisor, and round-up savings at Swiggy checkout" },
    ],
    team: ["Team Getalife", "Heramb Bhavsar"],
  },
  {
    id: "hospital", thumb: "ve-wall", slides: ["fig/ve01","fig/ve02","fig/ve03","fig/ve04","fig/ve05","fig/ve06","fig/ve07","fig/ve08","fig/ve09","fig/ve10","fig/ve11","fig/ve12","fig/ve13","fig/ve14","fig/ve15","fig/ve16","fig/ve17","fig/ve18","fig/ve19","fig/ve20","fig/ve21","fig/ve22","fig/ve23","fig/ve24","fig/ve25","fig/ve26","fig/ve27"], n: "06", short: "Hospital signage", title: "Signs a first-time visitor can follow", course: "Visual Ergonomics · Dr. Prabir Mukhopadhyay", color: "#0F7C7A", ink: "#FFFFFF", tint: "#E3F1F0",
    figma: "https://www.figma.com/design/lGfZF1TSAECq0xIWiK4WI5/visual-ergonimics?node-id=316-9",
    board: "ve-board", cap: "The kit strategy: one signage system, scaled to three sizes of hospital.", extra: "ve-u030", for: "Patients and families in Indian public hospitals",
    problem: "In public hospitals every department adds its own board, paper note or painted arrow. Nothing shares a colour, size, height or language rule, so people stop and ask the guard instead.",
    stats: [{ v: "103", t: "board designs in one kit" }, { v: "2", t: "hospitals audited on site" }, { v: "3", t: "usability tests with real readers" }],
    steps: [
      { t: "Empathize", d: "Site audits at Nashik Civil Hospital and a new private hospital in Malegaon" },
      { t: "Research", d: "Legibility standards: letter height = reading distance ÷ 150, contrast and colour in hospital light" },
      { t: "Define", d: "Who struggles most: first-time visitors, older adults, people with low literacy" },
      { t: "Ideate", d: "Seven colour families, a zone-type-serial code, 14 board sizes and bilingual type" },
      { t: "Test", d: "Full-size boards tested for legibility, symbol comprehension and wayfinding" },
    ],
    team: ["Heramb Bhavsar"],
    link: { t: "Presenter site", href: "https://claude.ai/artifact/UpCBEvRjWeDWyPb1p93jhX" },
  },
];

/** Research methods used, per project: the habit the page is about. */
export const methods = ["Field observation", "Survey", "User interviews", "Expert interview", "Personas", "Empathy map", "User journey", "Secondary research", "Comparative analysis", "Sketching", "Prototype", "Testing"];
export const used: Record<string, number[]> = {
  keyboard: [1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 0],
  onion: [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  footwear: [1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1],
  mad: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  money: [1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 1, 0],
  hospital: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1],
};

export const team = [
  { k: "team-a", t: "Walking a reviewer through our board, problem statement first" },
  { k: "team-b", t: "Working session with the team between classes" },
  { k: "sticky-a", t: "Affinity mapping our research on the wall" },
  { k: "sticky-c", t: "Sorting interview notes into themes" },
  { k: "kj", t: "Learning the K-J method we then used on every project" },
  { k: "sticky-b", t: "Clustering sticky notes into insights" },
];
export const hack = [
  { k: "team-hack", t: "A mentor reviewing our build mid-hackathon" },
  { k: "deadlines", t: "Hackathon night: the last-day push with the team" },
  { k: "can-hack", t: "Briefing the hall before “Can U Hack It”" },
  { k: "hack-a", t: "Building with the team between rounds" },
  { k: "hack-b", t: "Late-night build, laptop on the bench" },
  { k: "hack-c", t: "At the speakers' wall, IIITDM event" },
];
export const stage = [
  { k: "mad-jury", t: "Walking the jury through MAD Spaces" },
  { k: "sem-guide", t: "Presenting the Sem 5 guide to juniors" },
  { k: "tpc", t: "Speaking at the TPC orientation" },
  { k: "stage-b", t: "Presenting a product concept to the class" },
  { k: "mic", t: "Taking questions at an orientation" },
  { k: "stage-a", t: "Team presentation on stage" },
];

export const skills = [
  { t: "User research, every time", d: "Observation, surveys and interviews before any sketch, in all six projects." },
  { t: "Turning research into a problem", d: "Affinity maps, five whys and personas into one clear problem statement." },
  { t: "Working in a team", d: "Three-person teams, shared boards, split research, one story." },
  { t: "Presenting the work", d: "Juries, class reviews, hackathons and orientations." },
];

export const field = [
  { k: "ve-u023", t: "Walking a reader through the prototype sheet before the test" },
  { k: "ve-u007", t: "Readers filling in the response sheets, our short survey" },
  { k: "ve-u030", t: "Comprehension test: what does this symbol mean, with no label?" },
  { k: "ve-u012", t: "Legibility test: step back until the word can't be read" },
  { k: "ve-u047", t: "Wayfinding test: find the lab by following the boards only" },
  { k: "ve-u063", t: "Asking a reader to explain what they read, and why" },
];
export const colChapters = ["Intro", "Projects", "Field", "Team", "Presenting", "Reflect"];

export const colSlides: Slide[] = [
  { id: "cover", chapter: "Intro", kind: "col", part: "cover", secs: 20, notes: ["Four projects, one habit: talk to people first."] },
  { id: "habit", chapter: "Intro", kind: "col", part: "habit", secs: 40, label: "The common thread", title: "Every project started with users", notes: ["Read across a row: the same research methods come back in every project."] },
  ...projects.map((p) => ({ id: p.id, chapter: "Projects", kind: "col" as const, part: "project", p: p.id, secs: 60, notes: [p.problem] })),
  { id: "field", chapter: "Field", kind: "col", part: "field", secs: 40, label: "Visual Ergonomics · hospital navigation kit", title: "Interviews, surveys and usability tests", notes: ["Boards printed at full size and tested with readers in corridors, stairwells and rooms."] },
  { id: "team", chapter: "Team", kind: "col", part: "team", secs: 40, label: "Collaboration", title: "Research is a team sport", notes: ["Every board was built by three people: we split the research and wrote one story."] },
  { id: "hack", chapter: "Team", kind: "col", part: "hack", secs: 30, label: "Hackathons & events", title: "Building under a deadline", notes: [] },
  { id: "stage", chapter: "Presenting", kind: "col", part: "stage", secs: 40, label: "Presenting", title: "Standing up and explaining the work", notes: ["Juries, class reviews and events: practice at telling a design story."] },
  { id: "skills", chapter: "Reflect", kind: "col", part: "skills", secs: 30, label: "What this adds up to", title: "Four habits I bring to a team", notes: [] },
  { id: "end", chapter: "Reflect", kind: "end", dark: true, secs: 15, title: "Thank you.", text: "College design projects · B.Des, IIITDM Jabalpur",
    links: [{ t: "MAD Spaces case study", href: "/mad-spaces" }, { t: "LinkedIn", href: "https://www.linkedin.com/in/heramb-bhavsar" }], notes: [] },
];
