// ─────────────────────────────────────────────────────────────
//  Coin Up · 3-week Summer of Bitcoin design process.
//  On-screen text is kept minimal; the presenter carries the story
//  (notes + likely questions per section).
// ─────────────────────────────────────────────────────────────

const BASE: string = (globalThis as { __ASSET_BASE?: string }).__ASSET_BASE ?? "/";
export const img = (p: string) => `${BASE}images/${p}`;
const W1 = (n: string) => img(`w1/${n}.jpg`);
const W2 = (n: string) => img(`w2/${n}.jpg`);
const W3 = (n: string) => img(`w3/${n}.jpg`);

export type QA = { q: string; a: string };
/** Evidence tags shown on design decisions: where the decision came from. */
export type Trace = "T1" | "T2" | "T3" | "H1" | "H2" | "H4" | "H5" | "H6" | "P1" | "P2" | "P3";
export const TRACE: Record<Trace, { short: string; long: string; week: string }> = {
  T1: { week: "Week 1", short: "Security ↔ usability", long: "Benchmark: wallets trade security transparency for ease" },
  T2: { week: "Week 1", short: "No in-flow education", long: "Benchmark: learning lives outside the task flow" },
  T3: { week: "Week 1", short: "Assumed knowledge", long: "Benchmark: beginners are left out" },
  H1: { week: "Week 2", short: "Progressive disclosure", long: "Hypothesis: basic → advanced without diluting control" },
  H2: { week: "Week 2", short: "Actionable errors", long: "Hypothesis: failed payments need clear recovery" },
  H4: { week: "Week 2", short: "Transition anxiety", long: "Hypothesis: users moving from custodial feel unsafe" },
  H5: { week: "Week 2", short: "Guided step flows", long: "Hypothesis: step-by-step flows reduce friction" },
  H6: { week: "Week 2", short: "Micro-education", long: "Hypothesis: contextual tooltips build Lightning confidence" },
  P1: { week: "Week 3", short: "Network confusion", long: "Pain point: Lightning vs on-chain is unclear" },
  P2: { week: "Week 3", short: "Irreversibility fear", long: "Pain point: wrong address, no undo" },
  P3: { week: "Week 3", short: "No feedback", long: "Pain point: instant payment feels like nothing happened" },
};

type Base = {
  id: string;
  chapter: string;
  label?: string;
  title?: string;
  notes: string[];
  ask?: QA[];
  secs: number;
  /** Small source line under a section (replaces the Coin Up default). */
  note?: string;
};

export type Pin = { t: string; good?: boolean };
export type Step = { name: string; image: string; pins: Pin[] };
export type Wallet = { key: string; name: string; category: string; icon: string; hero: string; color: string; scores: number[]; overall: string; why: string; steps: Step[]; rationale?: { good: string[]; bad: string[] }[] };

export type Slide = Base &
  (
    | { kind: "cover"; headline: string; meta: { label: string; value: string }[] }
    | { kind: "brief"; challenge: string; goals: { icon: string; t: string; d?: string; in?: string }[] }
    | { kind: "arc"; weeks: { name: string; phase: string; verb: string; methods: { t: string; d?: number }[] }[] }
    | { kind: "wallets" }
    | { kind: "teardown" }
    | { kind: "scores"; criteria: string[] }
    | { kind: "tradeoff"; takeaways: { t: string; rec: string }[] }
    | { kind: "community"; sources: { name: string; image: string; icon?: string; caption?: string; bg?: string }[]; stats?: { v: number; t: string }[]; count?: number; countLabel?: string; found?: { t: string; d: string }[] }
    | { kind: "personas"; targetLabel?: string; levelLabel?: string; literacyLabel?: string; people: { name: string; role: string; image: string; level: number; facts: string[]; needs: string[]; target?: boolean; profile?: [string, string][]; literacy?: string; behaviours?: string[] }[] }
    | { kind: "hypotheses"; items: { id: Trace | "H3"; problem: string; hmw: string; in?: string }[] }
    | { kind: "stats"; items: { value: number; label: string; detail?: string; source: string; type?: string }[] }
    | { kind: "problems"; statement: string; items: { title: string; answer: string }[]; source?: string }
    | { kind: "journey"; stages: { name: string; pain: string; fix: string; mood: number; feel?: string; act?: string; touch?: string }[] }
    | { kind: "matrix"; cols: string[]; rows: [string, string, string][] }
    | { kind: "flow" }
    | { kind: "evolution"; tabs: { name: string; image: string }[] }
    | { kind: "screens"; items: { name: string; image: string; principle: string; instead: string; chose: string; trace: Trace[] }[] }
    | { kind: "decisions" }
    | { kind: "components" }
    | { kind: "decks"; grid: string[]; pages: { image: string; week: string }[]; pdf?: string; ratio?: "a4"; stats?: { v: string; t: string }[]; figma?: string }
    | { kind: "edges"; sheet?: string; items: { name: string; message: string; action: string; back: string }[] }
    | { kind: "prototype"; text: string }
    | { kind: "tech"; text: string }
    | { kind: "cards"; items: { title: string; text: string; tag?: string }[]; foot?: string }
    | { kind: "fit"; bridges: { from: string; image: string; to: string; principle: string; at: string }[]; role: { ask: string; proof: string; at: string[] }[]; why: { title: string; proof: string }[]; honest: string }
    | { kind: "film" }
    | { kind: "end"; text: string; dark?: boolean; links?: { t: string; href: string }[] }
    | { kind: "flotilla"; part: string; [k: string]: unknown }
    | { kind: "mad"; part: string; [k: string]: unknown }
    | { kind: "col"; part: string; [k: string]: unknown }
  );

export const project = {
  slug: "coin-up",
  title: "Coin Up",
  tagline: "3-week Bitcoin wallet UX process · benchmark → research → first Lightning payment",
  cover: W3("home"),
  film: { src: `${BASE}videos/coinup-1080.mp4`, srcMobile: `${BASE}videos/coinup-720.mp4`, poster: `${BASE}videos/coinup-poster.jpg` },
  behance: "https://www.behance.net/gallery/256743707/COIN-UP-UI-UX-First-lightning-payment",
};

// ── Week 1 benchmark data (from the SOB week 1 Figma) ─────────
export const wallets: Wallet[] = [
  {
    key: "wos", name: "Wallet of Satoshi", category: "Custodial", icon: W1("wos-icon"), hero: W1("wos-splash"), color: "#f5b400",
    scores: [4, 3, 3, 3], overall: "3/5",
    rationale: [
      { good: ["Minimal steps to a working wallet", "One clear Start button", "Send and Receive dominate the home screen", "Familiar email login, no keys to manage"], bad: ["No guided walkthrough for first use"] },
      { good: ["Clean visual layout", "Clear primary actions", "Sets an expectation of ease from the splash"], bad: ["System behaviour and Lightning never explained", "Little feedback on security and data handling"] },
      { good: ["Works without any setup knowledge", "Low technical effort to back up by email", "No keys or seed phrase to understand"], bad: ["No beginner education", "Technical concepts left unexplained"] },
      { good: ["Minimal interface", "Simple, shallow navigation", "Large, obvious tap targets for core actions"], bad: ["No contextual help", "Security settings buried in the menu"] },
    ],
    why: "Stream's onboarding failed, so WoS represented custodial",
    steps: [
      { name: "Splash", image: W1("wos-splash"), pins: [{ t: "Sets expectation of ease", good: true }, { t: "Passive screen, no value" }] },
      { name: "Start", image: W1("wos-start"), pins: [{ t: "One clear CTA", good: true }, { t: "No idea what happens next" }] },
      { name: "Dashboard", image: W1("wos-home"), pins: [{ t: "Send / Receive dominant", good: true }, { t: "Lightning never explained" }] },
      { name: "Menu", image: W1("wos-menu"), pins: [{ t: "Security buried in menu" }, { t: "Unfamiliar icon" }] },
      { name: "Login", image: W1("wos-login"), pins: [{ t: "Familiar email pattern", good: true }, { t: "Why log in? Not explained" }] },
      { name: "Recovery", image: W1("wos-email"), pins: [{ t: "Low technical effort", good: true }, { t: "Users may skip recovery" }] },
    ],
  },
  {
    key: "aqua", name: "Aqua", category: "On-chain self-custody", icon: W1("aqua-icon"), hero: W1("aqua-dashboard"), color: "#00c2f3",
    scores: [3, 3, 3, 3], overall: "3.5/5",
    rationale: [
      { good: ["Structured, step-by-step wallet creation", "Clear create or restore decision", "Predictable navigation"], bad: ["Multi-step setup with security friction", "Longer time-to-value than a custodial wallet"] },
      { good: ["Clear action hierarchy", "System feedback when the wallet is created", "Savings vs spending split is easy to read"], bad: ["Security concepts not explained", "Some technical terms not simplified"] },
      { good: ["Guided steps carry new users through setup", "Naming the wallet builds a sense of ownership", "Positive confirmation after creation"], bad: ["Expects users to understand key ownership", "Seed backup can be skipped without warning"] },
      { good: ["Visually clean, structured screens", "Consistent layout across steps", "Readable balances and labels"], bad: ["High cognitive load for non-technical users", "No progressive learning or product tour"] },
    ],
    why: "More balanced than Blue Wallet and Blockchain.com",
    steps: [
      { name: "Loading", image: W1("aqua-loading"), pins: [{ t: "Strong brand", good: true }, { t: "Passive waiting state" }] },
      { name: "Vision", image: W1("aqua-vision"), pins: [{ t: "Abstract, not task-focused" }] },
      { name: "Create / restore", image: W1("aqua-create"), pins: [{ t: "Clear decision", good: true }, { t: "No recommendation for new users" }] },
      { name: "Name wallet", image: W1("aqua-name"), pins: [{ t: "Ownership via personalisation", good: true }, { t: "Purpose of naming unclear" }] },
      { name: "Created", image: W1("aqua-created"), pins: [{ t: "Positive feedback", good: true }, { t: "Seed backup is skippable" }] },
      { name: "Dashboard", image: W1("aqua-dashboard"), pins: [{ t: "Savings vs spending structure", good: true }, { t: "No product tour" }] },
      { name: "Account", image: W1("aqua-jan3-login"), pins: [{ t: "Why sign up? Unclear" }] },
    ],
  },
  {
    key: "zeus", name: "Zeus", category: "Lightning", icon: W1("zeus-icon"), hero: W1("zeus-entry"), color: "#ff9d00",
    scores: [2, 2, 1, 2], overall: "2/5",
    rationale: [
      { good: ["Powerful functionality once set up", "Lightning and on-chain clearly split on the dashboard"], bad: ["Multi-step technical node setup before any payment", "Slow, unpredictable onboarding (peers, sync)", "No guided path for beginners"] },
      { good: ["Strong system transparency while the node starts", "Sync progress is visible"], bad: ["Jargon: node, peers, block height, tip", "Weak explanation of what the system is doing", "No recommended next step on alerts"] },
      { good: ["Clear risk warning before backup"], bad: ["Assumes knowledge of node architecture", "No beginner education or onboarding support", "Unknown navigation icons", "High cognitive load for new users"] },
      { good: ["Detailed control for advanced users", "Memorable, distinctive identity"], bad: ["Not beginner-friendly", "Overwhelming settings and complex structure", "Oversized modals with little guidance"] },
    ],
    why: "Bold visual identity: does the UX hold up?",
    steps: [
      { name: "Entry", image: W1("zeus-entry"), pins: [{ t: "Memorable identity", good: true }, { t: "No beginner path" }] },
      { name: "Peers", image: W1("zeus-peers"), pins: [{ t: "Unpredictable duration" }] },
      { name: "Node start", image: W1("zeus-starting"), pins: [{ t: "System transparency", good: true }, { t: "Jargon: node, peers" }] },
      { name: "Alert", image: W1("zeus-battery"), pins: [{ t: "Oversized modal" }, { t: "No recommended action" }] },
      { name: "Sync", image: W1("zeus-sync"), pins: [{ t: "Progress visible", good: true }, { t: "Block height, tip?" }] },
      { name: "Dashboard", image: W1("zeus-dashboard"), pins: [{ t: "Lightning / on-chain split", good: true }, { t: "Unknown nav icons" }] },
      { name: "Config", image: W1("zeus-config"), pins: [{ t: "Overwhelming settings" }] },
      { name: "Backup", image: W1("zeus-backup-warning"), pins: [{ t: "Clear risk warning", good: true }] },
    ],
  },
];


// ── Screen-by-screen design decisions ─────────────────────
// box = [x, y, w, h] in % of the screen image: where the feature sits.
export type Feature = { name: string; box: [number, number, number, number]; what: string; why: string; principle: string; rejected?: string; trace: Trace[] };
export type ScreenD = { name: string; image: string; goal: string; features: Feature[] };
export const decisions: ScreenD[] = [
  {
    name: "Home", image: W3("home"), goal: "Orient a first-timer: what do I have, what can I do?",
    features: [
      { name: "Balance card with privacy toggle", box: [2.5, 9.7, 95, 26.4], what: "Total balance in USD, one-tap eye icon hides it.", why: "People open wallets in public. Hiding the balance must be instant, not buried in settings.", principle: "User control & privacy", rejected: "Privacy setting inside Settings", trace: ["P1"] },
      { name: "Primary actions", box: [4, 36.7, 92, 8], what: "Receive · Send · Swap as equal, large targets.", why: "Kept the one pattern every benchmarked wallet got right: the main task is one tap away.", principle: "Fitts's law · clear primary action", trace: ["T1"] },
      { name: "In-flow learning card", box: [4, 46.2, 91.5, 11.9], what: "“Introduction to Bitcoin”, dismissible.", why: "Week 1 showed learning lives in help centres no one opens. Here it sits where the user already is, and closes in one tap.", principle: "Progressive disclosure", rejected: "External help centre", trace: ["T2", "H1", "H6"] },
      { name: "Balance split by network", box: [4, 63.4, 92, 23.3], what: "On-chain and Lightning listed separately with sats + USD.", why: "Network confusion was the #1 pain point. Showing two kinds of money at a calm moment makes the later choice feel familiar.", principle: "Mental model building", rejected: "One combined balance", trace: ["P1", "T3"] },
    ],
  },
  {
    name: "Select network", image: W3("network"), goal: "Make the first decision point understandable.",
    features: [
      { name: "“What should I pick?” guidance", box: [4.5, 19.5, 92, 11.9], what: "Micro-explanation right above the options.", why: "Help appears at the exact moment of doubt, then can be dismissed by experts.", principle: "Contextual micro-education", rejected: "Onboarding tour", trace: ["H6", "T2"] },
      { name: "Three explicit options", box: [4.5, 31.7, 92, 22.6], what: "Lightning · On-chain · Liquid with consistent icons.", why: "An explicit choice teaches what the user is doing; icons match the home screen so the model carries over.", principle: "Consistency & standards", rejected: "Hidden auto-selection", trace: ["P1", "H5"] },
      { name: "Search / paste shortcut", box: [4, 11.8, 92, 8], what: "Experienced users can paste and skip ahead.", why: "Beginners get guidance, experts aren't slowed down: one flow serves Aditi and Vijay.", principle: "Flexibility & efficiency", trace: ["H1"] },
    ],
  },
  {
    name: "Select recipient", image: W3("recipient"), goal: "Remove the fear of sending to the wrong address.",
    features: [
      { name: "Saved addresses with names", box: [4.5, 25.1, 91, 30.3], what: "Initial avatars + human names for past recipients.", why: "A name is checkable at a glance; a 40-character address is not. One wrong character loses money.", principle: "Recognition over recall", rejected: "Typing the address", trace: ["P2"] },
      { name: "Paste field", box: [4, 11.8, 92, 8], what: "Paste an address or invoice directly.", why: "Copy-paste is how people actually move addresses; typing is the risk.", principle: "Error prevention", trace: ["P2"] },
      { name: "Scan shortcut", box: [85, 6.4, 13, 6.4], what: "QR scanner always in the top-right.", why: "Scanning removes typing entirely; same position on every send screen.", principle: "Consistency · error prevention", trace: ["P2"] },
    ],
  },
  {
    name: "Scan QR", image: W3("scan"), goal: "Capture the recipient without typing.",
    features: [
      { name: "Camera frame", box: [4, 28.2, 90, 41], what: "Large guide frame over the live camera.", why: "Clear target area makes scanning succeed first time; an invalid code gets a recovery sheet.", principle: "Affordance · error prevention", trace: ["P2", "H2"] },
      { name: "Full-width Cancel", box: [3, 86, 91.5, 8], what: "Large escape at the bottom, in thumb reach.", why: "The user must always be able to back out of a camera view.", principle: "User control & freedom", trace: ["H5"] },
    ],
  },
  {
    name: "Enter amount", image: W3("amount"), goal: "Avoid the wrong amount.",
    features: [
      { name: "Primary value + live conversion", box: [15, 24.2, 70, 12.5], what: "Big amount in sats, USD underneath, swap icon.", why: "Beginners judge value in dollars, Bitcoin users think in sats. Both always visible lets anyone sanity-check.", principle: "Match between system & real world", rejected: "Sats only", trace: ["T3"] },
      { name: "Balance pill + Max", box: [21.5, 52, 58, 8], what: "Available balance shown, Max fills it.", why: "The limit is visible before the mistake, and Max removes manual maths.", principle: "Visibility of constraints", trace: ["P2"] },
      { name: "Numeric keypad", box: [3, 62, 94, 22.5], what: "Custom keypad, digits only.", why: "Invalid input is impossible; big keys reduce mis-taps.", principle: "Error prevention · Fitts's law", trace: ["H5"] },
      { name: "Continue only when valid", box: [4, 84.4, 92, 7.9], what: "Button stays disabled at 0 or over balance.", why: "The system blocks the error instead of reporting it later.", principle: "Constraints", trace: ["H2"] },
    ],
  },
  {
    name: "Review", image: W3("review"), goal: "Full visibility before the irreversible step.",
    features: [
      { name: "Sheet keeps context", box: [0, 0, 100, 30], what: "Review slides up over the dimmed amount screen.", why: "The user never loses where they came from; one step back is obvious.", principle: "Context preservation", trace: ["H5"] },
      { name: "Amount as hero", box: [30, 38.5, 40, 14], what: "Network icon + amount largest on screen.", why: "The one number that matters most gets the strongest hierarchy.", principle: "Visual hierarchy", trace: ["P2"] },
      { name: "Transparent details", box: [4, 55.6, 92, 22.3], what: "To · Network · Fee · Est. time, with fee info icon.", why: "No surprises: Lightning shows 'Instant', fees are explained inline instead of hidden.", principle: "Visibility of system status", rejected: "Fees after sending", trace: ["H4", "T1", "H6"] },
      { name: "Swipe to approve", box: [3, 85.5, 92, 9.6], what: "A swipe, not a tap, sends the payment.", why: "The only irreversible action gets a deliberate gesture that can't happen by accident. Trade-off: needs a hold-to-confirm fallback for accessibility.", principle: "Error prevention for irreversible actions", rejected: "Send button / confirm pop-up", trace: ["H4", "P2"] },
    ],
  },
  {
    name: "Add note", image: W3("review-note"), goal: "Give the payment context.",
    features: [
      { name: "Optional note", box: [4, 79.4, 92, 5.5], what: "“First Bitcoin Payment”, saved with the transaction.", why: "Users wanted to remember what a payment was for; optional so it never blocks the flow.", principle: "User control", trace: ["H5"] },
      { name: "Swipe completion state", box: [3, 85.5, 92, 9.6], what: "Track fills orange as you swipe.", why: "Continuous feedback shows the gesture is working and almost done.", principle: "Feedback", trace: ["P3"] },
    ],
  },
  {
    name: "Sending", image: W3("sending"), goal: "Instant must still feel real.",
    features: [
      { name: "Live status", box: [28, 65.8, 40, 19], what: "Animated plane + “Sending…”", why: "Lightning is so fast it can feel like nothing happened. A short, meaningful status builds trust.", principle: "Visibility of system status", rejected: "Jump straight to done", trace: ["P3"] },
      { name: "“You can safely close this screen”", box: [17, 84.6, 61, 4], what: "One line of reassurance.", why: "Answers the anxious question before it's asked: will leaving break my payment?", principle: "Reassuring microcopy", trace: ["H4"] },
    ],
  },
  {
    name: "Success", image: W3("success"), goal: "End on the highest point of the journey.",
    features: [
      { name: "Clear success state", box: [16, 22.4, 65, 34.6], what: "Large check + “Payment successfully sent”.", why: "The journey map ends here: confidence should peak, so the confirmation is unmistakable.", principle: "Closure", rejected: "Small toast", trace: ["P3"] },
      { name: "Proof: Tx ID + receipt", box: [5, 63.8, 90, 11], what: "Copy the ID, open the receipt.", why: "Users need proof of payment; it's one tap, not buried in history.", principle: "Recoverability · trust", trace: ["H4"] },
      { name: "Save address", box: [3, 77.9, 92, 8], what: "Save this recipient for next time.", why: "Closes the loop: the next payment uses recognition (saved name) instead of an address.", principle: "Learnability over time", trace: ["P2"] },
    ],
  },
];

export const slides: Slide[] = [
  // ── Intro ───────────────────────────────────────────────
  {
    id: "cover", chapter: "Intro", kind: "cover", secs: 40,
    headline: "Designing a first Lightning payment people can trust",
    meta: [
      { label: "Programme", value: "Summer of Bitcoin · Design" },
      { label: "Duration", value: "3 weeks" },
      { label: "Role", value: "UX research · UI design" },
      { label: "Output", value: "Wallet concept + prototype" },
    ],
    notes: [
      "One line about you: a UX designer who makes complex work simple.",
      "Three weeks, three assignments, one story: benchmark, understand, design.",
      "Promise a live prototype at the end.",
    ],
  },
  {
    id: "film", chapter: "Intro", kind: "film", secs: 60,
    notes: ["Let the film run while you introduce the project; Full screen plays it with sound."],
  },
  {
    id: "brief", chapter: "Intro", kind: "brief", secs: 40,
    label: "Design brief", title: "First Lightning payment",
    challenge: "Help a first-time user complete a Lightning payment with confidence.",
    goals: [
      { icon: "book", t: "Understandable", d: "Plain words, and Lightning explained at the moment it matters.", in: "“What should I pick?” card" },
      { icon: "steps", t: "Predictable", d: "One decision per screen, so the next step is never a surprise.", in: "Network → recipient → amount → review" },
      { icon: "shield", t: "Trustworthy", d: "Show exactly what will happen before it happens.", in: "Review screen with fee and time" },
      { icon: "lock", t: "Secure & in control", d: "Nothing sends by accident, and every error has a way back.", in: "Swipe to send · recovery sheets" },
    ],
    notes: [
      "Bitcoin payments are irreversible. The design goal isn't speed, it's confidence.",
      "Four success criteria from the brief: understand Lightning, predictable steps, transparent feedback, keep security and control.",
    ],
  },
  {
    id: "arc", chapter: "Intro", kind: "arc", secs: 50,
    label: "Process", title: "Three weeks, one double diamond",
    weeks: [
      { name: "Week 1", phase: "Discover", verb: "Benchmark", methods: [{ t: "Cognitive walkthrough" }, { t: "Flow documentation" }, { t: "Screenshot annotation" }, { t: "Heuristic scoring" }, { t: "Comparative evaluation" }] },
      { name: "Week 2", phase: "Discover → Define", verb: "Understand", methods: [{ t: "Product analysis", d: 2 }, { t: "Brand & messaging", d: 1 }, { t: "Community research", d: 2 }, { t: "Proto-personas", d: 1 }, { t: "Insight synthesis", d: 1 }] },
      { name: "Week 3", phase: "Develop → Deliver", verb: "Design", methods: [{ t: "Problem framing", d: 1 }, { t: "Flow & wallet analysis", d: 2 }, { t: "Behaviour mapping", d: 1 }, { t: "Interface & microcopy", d: 2 }, { t: "Hi-fi + prototype", d: 1 }] },
    ],
    notes: [
      "Click each week. Week 1 diverges wide (three wallet types), week 2 narrows to real users, week 3 converges on one flow.",
      "Point out: every week's output became the next week's input.",
    ],
  },


  // ── Week 1 · Discover: competitive benchmark ────────────
  {
    id: "wallets", chapter: "Discover", kind: "wallets", secs: 50,
    label: "Week 1 · Competitive benchmark", title: "One wallet per custody model",
    notes: [
      "Three categories: custodial, on-chain self-custody, Lightning, one wallet each.",
      "Method: fresh install, no prior account, no real funds, observed as a first-time user.",
      "Hover or tap each card to see why it was picked.",
    ],
    ask: [
      { q: "Was this tested with users?", a: "No, it was an expert review: a cognitive walkthrough as a first-time user on fresh installs, plus heuristic scoring. Real users came in week 2 through community research." },
    ],
  },
  {
    id: "teardown", chapter: "Discover", kind: "teardown", secs: 120,
    label: "Week 1 · Cognitive walkthrough", title: "Onboarding, screen by screen",
    notes: [
      "Pick one wallet per tab, click two or three screens. Green = what works, red = friction.",
      "Wallet of Satoshi: instant access, zero education.",
      "Aqua: security-first, but seed backup can be skipped.",
      "Zeus: system transparency, but jargon everywhere (peers, node, block height).",
    ],
  },
  {
    id: "scores", chapter: "Discover", kind: "scores", secs: 50,
    label: "Week 1 · Heuristic scoring", title: "Usability scorecard",
    criteria: ["Ease of use", "Clarity", "Assumed knowledge", "Accessibility"],
    notes: [
      "Scored out of 5 on four criteria. Higher assumed-knowledge score = fewer assumptions.",
      "Zeus scores lowest on assumed knowledge (1/5): it expects you to know node infrastructure.",
    ],
  },
  {
    id: "tradeoff", chapter: "Discover", kind: "tradeoff", secs: 60,
    label: "Week 1 · Synthesis", title: "The security–usability trade-off",
    takeaways: [
      { t: "Balance security & usability", rec: "Progressive disclosure for security" },
      { t: "Education sits outside the flow", rec: "Contextual tooltips in task flows" },
      { t: "Beginners are assumed experts", rec: "Beginner / advanced modes" },
    ],
    notes: [
      "Drag the slider: WoS sits at usability, Zeus at control, Aqua in between.",
      "Every wallet relies on the user to go and learn. That insight (T2) shaped Coin Up most.",
    ],
  },  {
    id: "deck-w1", chapter: "Discover", kind: "decks", figma: "https://www.figma.com/design/qlSw9Qv4C2qwXAuOrgclXT/SOB-week-1", secs: 30,
    label: "Week 1 · As presented", title: "Bitcoin wallet first-time UX analysis",
    grid: [img("decks/grid/w1-01.jpg"), img("decks/grid/w1-02.jpg"), img("decks/grid/w1-03.jpg"), img("decks/grid/w1-04.jpg"), img("decks/grid/w1-05.jpg"), img("decks/grid/w1-06.jpg"), img("decks/grid/w1-07.jpg"), img("decks/grid/w1-08.jpg"), img("decks/grid/w1-09.jpg"), img("decks/grid/w1-10.jpg"), img("decks/grid/w1-11.jpg"), img("decks/grid/w1-12.jpg"), img("decks/grid/w1-13.jpg"), img("decks/grid/w1-14.jpg"), img("decks/grid/w1-15.jpg"), img("decks/grid/w1-16.jpg"), img("decks/grid/w1-17.jpg"), img("decks/grid/w1-18.jpg"), img("decks/grid/w1-19.jpg"), img("decks/grid/w1-20.jpg"), img("decks/grid/w1-21.jpg"), img("decks/grid/w1-22.jpg"), img("decks/grid/w1-23.jpg"), img("decks/grid/w1-24.jpg"), img("decks/grid/w1-25.jpg"), img("decks/grid/w1-26.jpg"), img("decks/grid/w1-27.jpg"), img("decks/grid/w1-28.jpg"), img("decks/grid/w1-29.jpg"), img("decks/grid/w1-30.jpg"), img("decks/grid/w1-31.jpg"), img("decks/grid/w1-32.jpg")],
    pdf: img("../decks/coinup-w1.pdf"),
    pages: [
      { image: img("decks/stack/w1-01.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-02.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-03.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-04.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-05.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-06.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-07.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-08.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-09.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-10.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-11.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-12.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-13.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-14.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-15.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-16.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-17.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-18.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-19.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-20.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-21.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-22.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-23.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-24.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-25.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-26.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-27.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-28.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-29.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-30.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-31.jpg"), week: "Week 1 · Benchmark" },
      { image: img("decks/stack/w1-32.jpg"), week: "Week 1 · Benchmark" },
    ],
    notes: ["The Week 1 deck exactly as presented.", "Scroll: its key pages land one on another."],
  },


  // ── Week 2 · Discover → Define: user research ───────────
  {
    id: "community", chapter: "Research", kind: "community", secs: 60,
    label: "Week 2 · Community research", title: "Listening where users already talk",
    sources: [
      { name: "GitHub issues", image: W2("github-hq") },
      { name: "Reddit threads", image: W2("reddit-hq") },
      { name: "Blogs & press", image: W2("press-hq") },
    ],
    stats: [
      { v: 84, t: "value self-custody & control" },
      { v: 72, t: "hit friction in setup" },
      { v: 60, t: "accept complexity for power" },
    ],
    notes: [
      "Instead of surveys, I analysed 30+ public discussions: GitHub issues, Reddit, blog interviews.",
      "Why: unprompted, real problems, not answers shaped by my questions.",
      "Percentages are the share of those discussions showing each theme.",
    ],
    ask: [
      { q: "Why no interviews or surveys?", a: "Time-boxed weekly assignment. Community analysis gave real, unprompted behaviour from 30+ discussions. Moderated testing with first-time users is my first next step." },
      { q: "How did you get the percentages?", a: "I tagged each of the 30+ discussions by theme (affinity mapping) and counted how many showed each theme." },
    ],
  },
  {
    id: "personas", chapter: "Research", kind: "personas", secs: 60,
    label: "Week 2 · Proto-personas", title: "Who are we designing for?",
    people: [
      { name: "Vijay", role: "Urban Lightning enthusiast", image: W2("vijay"), level: 0.9, facts: ["26 · Bengaluru", "Software engineer", "Runs a home node"],
        profile: [["Age", "26"], ["Location", "Bengaluru · Tier-1"], ["Education", "B.Tech, Computer Science"], ["Occupation", "Software engineer"], ["Income", "₹12–18 LPA"], ["Spends on", "Rent, SIPs, crypto, tech subscriptions"]],
        literacy: "Advanced: understands Bitcoin custody, runs an Umbrel node at home",
        behaviours: ["Actively invests in Bitcoin", "Runs a Lightning node", "Avoids custodial exchanges"],
        needs: ["Stable remote node connectivity", "Advanced channel & liquidity visibility", "Secure Tor access from mobile", "Real-time transaction diagnostics"] },
      { name: "Aditi", role: "Self-custody explorer", image: W2("aditi"), level: 0.45, facts: ["27 · Pune", "Financial analyst", "Just left an exchange"],
        profile: [["Age", "27"], ["Location", "Pune · Tier-2"], ["Education", "B.Com graduate"], ["Occupation", "Financial analyst, private firm"], ["Income", "₹7–10 LPA (seasonal)"], ["Spends on", "Rent, family support, SIPs, small Bitcoin buys"]],
        literacy: "Intermediate: knows Bitcoin fundamentals, still learning private keys and Lightning",
        behaviours: ["Recently moved funds from an exchange to a hardware wallet", "Worried about custodial risk and exchange freezes", "Learns from Bitcoin Twitter, YouTube and online communities"],
        needs: ["Clear step-by-step node connection guidance", "Simple explanation of Lightning and channels", "Confidence-building onboarding for self-custody", "Transparent error messages during setup"], target: true },
    ],
    notes: [
      "Research-based personas built from the community patterns, not interviews.",
      "Vijay is who Zeus serves today. Aditi is the growth audience: she's the person Coin Up is designed for.",
      "Click 'Design for' to switch.",
    ],
    ask: [{ q: "Are these real people?", a: "No, they're research-based proto-personas synthesised from the community patterns. The photos are stock images." }],
  },
  {
    id: "hypotheses", chapter: "Research", kind: "hypotheses", secs: 70,
    label: "Week 2 · Insight → HMW", title: "Six hypotheses",
    items: [
      { id: "H1", problem: "Feels too technical", hmw: "Basic → advanced mode", in: "Dismissible guidance cards" },
      { id: "H2", problem: "Failed payments are unclear", hmw: "Actionable error guidance", in: "Error sheets with a way back" },
      { id: "H3", problem: "Power users want channel data", hmw: "Liquidity dashboards", in: "Out of scope for first payment" },
      { id: "H4", problem: "Anxiety leaving custodial", hmw: "Self-custody readiness", in: "Review screen + swipe" },
      { id: "H5", problem: "Setup is a struggle", hmw: "Guided step-by-step flows", in: "One decision per screen" },
      { id: "H6", problem: "Lightning concepts unclear", hmw: "Micro-education in context", in: "“What should I pick?” card" },
    ],
    notes: [
      "Flip each card: problem → 'If we…' hypothesis → where it shows up in Coin Up.",
      "H3 is deliberately out of scope: it serves Vijay, not a first payment.",
    ],
  },  {
    id: "deck-w2", chapter: "Research", kind: "decks", figma: "https://www.figma.com/design/WEa56ukA54BWBOkobjwCcZ/SOB-week-2", secs: 30,
    label: "Week 2 · As presented", title: "Zeus: user research & personal finance",
    grid: [img("decks/grid/w2-01.jpg"), img("decks/grid/w2-02.jpg"), img("decks/grid/w2-03.jpg"), img("decks/grid/w2-04.jpg"), img("decks/grid/w2-05.jpg"), img("decks/grid/w2-06.jpg"), img("decks/grid/w2-07.jpg"), img("decks/grid/w2-08.jpg"), img("decks/grid/w2-09.jpg"), img("decks/grid/w2-10.jpg"), img("decks/grid/w2-11.jpg"), img("decks/grid/w2-12.jpg"), img("decks/grid/w2-13.jpg"), img("decks/grid/w2-14.jpg"), img("decks/grid/w2-15.jpg"), img("decks/grid/w2-16.jpg"), img("decks/grid/w2-17.jpg")],
    pdf: img("../decks/coinup-w2.pdf"),
    pages: [
      { image: img("decks/stack/w2-01.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-02.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-03.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-04.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-05.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-06.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-07.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-08.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-09.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-10.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-11.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-12.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-13.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-14.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-15.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-16.jpg"), week: "Week 2 · Understand" },
      { image: img("decks/stack/w2-17.jpg"), week: "Week 2 · Understand" },
    ],
    notes: ["The Week 2 deck exactly as presented.", "Scroll: its key pages land one on another."],
  },


  // ── Week 3 · Define ─────────────────────────────────────
  {
    id: "stats", chapter: "Define", kind: "stats", secs: 40,
    label: "Week 3 · Desk research", title: "Why the first payment",
    items: [
      { value: 52, label: "transaction anxiety", detail: "of first-time crypto users feel anxious sending funds, because a transaction can't be reversed.", source: "Coinbase User Research Report, 2022", type: "User research report" },
      { value: 64, label: "Lightning capacity growth", detail: "increase in Lightning Network capacity over two years: adoption for faster, cheaper Bitcoin payments.", source: "Bitcoin Visuals · Lightning Network data, 2024", type: "Public network data" },
      { value: 76, label: "struggle with first transaction", detail: "of new crypto users find wallets hard to use on their first transaction: confusing interfaces, no guidance.", source: "Binance Global Crypto User Survey, 2023", type: "Global user survey" },
    ],
    notes: ["Secondary research to frame the problem: anxiety, growth, usability gap.", "Re-check the three sources before the interview."],
    ask: [{ q: "Where are these numbers from?", a: "Published secondary sources, cited on the slide. Used to frame the problem, not as my own findings." }],
  },
  {
    id: "problems", chapter: "Define", kind: "problems", secs: 60,
    label: "Week 3 · Problem definition", title: "Six friction points",
    statement: "How might we help a first-time user send a Lightning payment and know it worked?",
    items: [
      { title: "Network confusion", answer: "Separate balances + guidance card" },
      { title: "Balance in public", answer: "One-tap privacy toggle" },
      { title: "No payment context", answer: "Transaction notes" },
      { title: "Silent failures", answer: "Error sheet + way back" },
      { title: "No proof", answer: "Tx ID, receipt, save address" },
      { title: "Did it arrive?", answer: "Live status → success" },
    ],
    notes: ["Read the HMW out loud. Tap two problems to reveal the design answer.", "Nothing in the UI is decoration: every element maps to one of these."],
  },
  {
    id: "journey", chapter: "Define", kind: "journey", secs: 60,
    label: "Week 3 · Journey map", title: "Confidence dips before it rises",
    stages: [
      { name: "Wallet Discovery", pain: "Limited Bitcoin knowledge, confusing wallet interfaces", fix: "Simple wallet UI with clear primary actions", mood: 0.45, feel: "Curious but unsure", act: "Exploring wallet, checking balance and options", touch: "Home" },
      { name: "Understanding Lightning", pain: "Unclear Lightning vs on-chain differences", fix: "Short explanations for Lightning network usage", mood: 0.12, feel: "Confused", act: "Reading Lightning information and guidance", touch: "Learning card · Network guidance" },
      { name: "Preparing Payment", pain: "Fear of sending to wrong address", fix: "QR scanning and trusted contact selection", mood: 0.25, feel: "Cautious", act: "Scanning QR code or choosing contact", touch: "Recipient · Scan · Saved" },
      { name: "Sending Payment", pain: "Uncertain fees, routing, and success", fix: "Transparent review screen before sending", mood: 0.5, feel: "Reassured", act: "Entering amount and confirming payment", touch: "Amount · Review · Swipe" },
      { name: "Payment Confirmation", pain: "Unsure if payment completed instantly", fix: "Clear success screen with payment details", mood: 0.88, feel: "Confident", act: "Viewing confirmation and saving receipt", touch: "Sending · Success" },
    ],
    notes: ["Click the lowest point: understanding Lightning. That's the drop-off moment.", "Design goal: end on the highest emotional point."],
  },
  {
    id: "matrix", chapter: "Define", kind: "matrix", secs: 50,
    label: "Week 3 · Task analysis", title: "Decision · risk · trust",
    cols: ["Decision point", "Risk point", "Trust moment"],
    rows: [
      ["Network", "Wrong network", "Review screen"],
      ["Recipient", "Wrong address", "Processing feedback"],
      ["Amount", "Wrong amount", "Success + receipt"],
    ],
    notes: ["Hover each row. Every decision carries an irreversible risk, and the design adds a trust moment to protect it."],
  },

  // ── Develop → Deliver ───────────────────────────────────
  {
    id: "flow", chapter: "Design", kind: "flow", secs: 70,
    label: "User flow · Week 3", title: "Happy path, then every exit",
    notes: [
      "Press Play: the happy path draws, one decision per screen.",
      "Then switch on failure paths: each one returns the user to a safe screen.",
    ],
  },
  {
    id: "evolution", chapter: "Design", kind: "evolution", secs: 45,
    label: "Fidelity", title: "Sketch → screen",
    tabs: [
      { name: "Low-fi sketches", image: img("coin-up/wireframes-full.jpg") },
      { name: "Hi-fi flow", image: img("coin-up/hifi-strip.webp") },
    ],
    notes: ["Paper first: cheap to change the order of steps.", "Same 10 steps, more fidelity."],
  },
  {
    id: "decisions", chapter: "Design", kind: "decisions", secs: 360,
    label: "UI design decisions", title: "Screen by screen, feature by feature",
    notes: [
      "Scroll slowly: the phone stays pinned and the feature being discussed lights up.",
      "For each feature say: what it does, why (the evidence), the principle, and what you rejected.",
      "Strongest stories: balance split (P1), guidance card (T2/H6), saved names (recognition over recall), swipe to approve (irreversible action).",
      "Raise the swipe accessibility trade-off yourself.",
    ],
    ask: [
      { q: "Isn't swipe bad for accessibility?", a: "On its own, yes. It needs a hold-to-confirm alternative and screen-reader support. I'd add that before shipping." },
      { q: "Why not auto-detect the network?", a: "Good next step: invoices and addresses identify the network. I kept an explicit choice because the brief was about first-timers understanding what they do." },
      { q: "How did you decide the order of screens?", a: "One decision per screen, ordered by the task analysis: network → recipient → amount → review. Paper wireframes let me test the order cheaply first." },
    ],
  },
  {
    id: "components", chapter: "Design", kind: "components", secs: 50,
    label: "Design system", title: "Atoms → molecules → screens",
    notes: ["Hover a component to see where it's used.", "Built once, reused across all 9 screens: consistency is a trust signal in finance."],
  },
  {
    id: "edges", chapter: "Design", kind: "edges", secs: 50,
    label: "Error states", title: "Every failure has a way back",
    items: [
      { name: "Invalid QR", message: "This QR isn’t a valid invoice.", action: "Scan again", back: "Recipient" },
      { name: "Insufficient balance", message: "Not enough on Lightning.", action: "Edit amount", back: "Amount" },
      { name: "No route found", message: "No path right now. Your money hasn’t left.", action: "Try again", back: "Home / network" },
      { name: "Node unavailable", message: "Recipient is offline. Nothing was sent.", action: "Back home", back: "Home" },
      { name: "User cancels", message: "Payment cancelled. Nothing was sent.", action: "Back home", back: "Home" },
    ],
    notes: ["Key microcopy: 'Your money hasn't left your wallet.'", "Each case: what went wrong, what to do, where you go (from hypothesis H2)."],
  },  {
    id: "deck-w3", chapter: "Design", kind: "decks", figma: "https://www.figma.com/design/n9s7c4UvWziJZBtR8633yU/SOB-Week-3", secs: 30,
    label: "Week 3 · As presented", title: "Coin Up: the first Lightning payment",
    grid: [img("decks/grid/w3-01.jpg"), img("decks/grid/w3-02.jpg"), img("decks/grid/w3-03.jpg"), img("decks/grid/w3-04.jpg"), img("decks/grid/w3-05.jpg"), img("decks/grid/w3-06.jpg"), img("decks/grid/w3-07.jpg"), img("decks/grid/w3-08.jpg"), img("decks/grid/w3-09.jpg"), img("decks/grid/w3-10.jpg"), img("decks/grid/w3-11.jpg"), img("decks/grid/w3-12.jpg"), img("decks/grid/w3-13.jpg"), img("decks/grid/w3-14.jpg"), img("decks/grid/w3-15.jpg"), img("decks/grid/w3-16.jpg"), img("decks/grid/w3-17.jpg"), img("decks/grid/w3-18.jpg"), img("decks/grid/w3-19.jpg"), img("decks/grid/w3-20.jpg")],
    pdf: img("../decks/coinup-w3.pdf"),
    pages: [
      { image: img("decks/stack/w3-01.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-02.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-03.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-04.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-05.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-06.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-07.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-08.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-09.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-10.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-11.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-12.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-13.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-14.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-15.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-16.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-17.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-18.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-19.jpg"), week: "Week 3 · Design" },
      { image: img("decks/stack/w3-20.jpg"), week: "Week 3 · Design" },
    ],
    notes: ["The Week 3 deck exactly as presented.", "Scroll: its key pages land one on another."],
  },

  {
    id: "prototype", chapter: "Build", kind: "prototype", secs: 120,
    label: "Live prototype", title: "Try the first payment",
    text: "Clickable, on the final Figma screens. Switch on a failure to see recovery.",
    notes: [
      "Happy path: Send → Lightning → Harsh wallet 1 → amount → swap → review → note → swipe.",
      "Then turn on 'No route found' and send again.",
      "Offer the mouse to the panel.",
    ],
  },
  {
    id: "tech", chapter: "Build", kind: "tech", secs: 80,
    label: "Technical understanding", title: "How Lightning shaped the UI",
    text: "Payments hop through channels between nodes, so routes can fail.",
    notes: ["Toggle on-chain vs Lightning, then send. Take nodes offline to show why 'No route' exists.", "I designed for the technology's real failure modes."],
    ask: [{ q: "Explain Lightning simply.", a: "Two people lock Bitcoin in a channel once, then pay each other instantly. Payments to others hop through connected channels; if no path has enough liquidity, there's no route." }],
  },

  // ── Outcome ────────────────────────────────────────────
  {
    id: "learnings", chapter: "Reflect", kind: "cards", secs: 50,
    label: "Reflection", title: "What three weeks taught me",
    items: [
      { tag: "Week 1", title: "Benchmark before you design", text: "Patterns and gaps across custody models" },
      { tag: "Week 2", title: "Communities reveal real pain", text: "Issues beat surface UI reviews" },
      { tag: "Week 2", title: "Personas set scope", text: "Aditi, not Vijay, shaped the flow" },
      { tag: "Week 3", title: "Trust is designed", text: "Review, status, proof" },
      { tag: "Week 3", title: "Teach in the flow", text: "Micro-education at the decision point" },
      { tag: "Week 3", title: "Design the exits", text: "Failures are part of the journey" },
    ],
    notes: ["Pick the two that matter most to this company."],
  },

  {
    id: "youtube", chapter: "Reflect", kind: "fit", secs: 90,
    label: "Coin Up → YouTube UX internship", title: "Why this project fits the role",
    bridges: [
      { from: "A first Lightning payment", image: W3("home"), to: "A creator's first upload or first Short", principle: "One decision per screen for first-timers", at: "flow" },
      { from: "Review before an irreversible send", image: W3("review"), to: "Review visibility and audience before publishing", principle: "Prevent the error before it happens", at: "decisions" },
      { from: "“No route” sheet with a way back", image: W3("sending"), to: "An upload that fails on patchy data and resumes", principle: "Every error ends in a next step", at: "edges" },
      { from: "“What should I pick?” in plain words", image: W3("network"), to: "Studio analytics explained for a new creator", principle: "Teach in context, not in a manual", at: "hypotheses" },
      { from: "₹ next to sats, a QR habit from UPI", image: W3("amount"), to: "Budget phones, mixed languages, familiar patterns", principle: "Design from what people already know", at: "personas" },
    ],
    role: [
      { ask: "User flows, wireframes, visual specs, prototypes", proof: "Flow, sketches, 7 screens, clickable prototype", at: ["flow", "evolution", "decisions", "prototype"] },
      { ask: "Use and contribute to a design system", proof: "Atoms → molecules → organisms, reused on every screen", at: ["components"] },
      { ask: "User-centred research", proof: "Wallet walkthroughs, 30+ community threads, proto-personas", at: ["teardown", "community", "personas"] },
      { ask: "Present designs and reasoning", proof: "A why, a principle and a rejected option for every decision", at: ["decisions", "deck-w3"] },
      { ask: "Interaction & motion", proof: "Swipe to send, live states, failure paths", at: ["prototype", "edges"] },
    ],
    why: [
      { title: "I design for the first time", proof: "Coin Up and Flotilla are both about a person's first, nervous step." },
      { title: "I think in systems", proof: "Design systems for Project DRP. and Just Add, plus a tool that makes on-brand designs without a designer." },
      { title: "I take work all the way to real", proof: "5+ years with real clients, budgets and deadlines. Built MAD CRM. Times of India recognition for Bhagat Tarachand." },
    ],
    honest: "Coin Up is built on desk and community research and isn't user-tested yet. Research at scale is exactly what I want to learn at YouTube.",
    notes: [
      "Walk the bridges: same user problem, different product.",
      "Click a role line to jump back to the proof on this page.",
      "End on the honest gap: it shows self-awareness and what you want to learn.",
    ],
  },

  {
    id: "end", chapter: "Reflect", kind: "end", secs: 30,
    title: "Thank you",
    text: "Happy to go deeper into any step.",
    notes: ["Invite questions. Press O to jump to any section."],
  },
];

export const chapters = Array.from(new Set(slides.map((s) => s.chapter)));
export const totalSecs = slides.reduce((a, s) => a + s.secs, 0);
