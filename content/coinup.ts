// ─────────────────────────────────────────────────────────────
//  Coin Up interview deck. Every slide's words, notes and likely
//  questions live here. Present mode and read mode both use it.
// ─────────────────────────────────────────────────────────────

// Asset base: "/" on the real site; "" in the single-page preview (set before the app loads).
const BASE: string = (globalThis as { __ASSET_BASE?: string }).__ASSET_BASE ?? "/";
const I = (n: string) => `${BASE}images/coin-up/${n}.webp`;

export type QA = { q: string; a: string };

type Base = {
  id: string;
  chapter: string;
  label?: string;
  title?: string;
  /** What to say, in order. Shown in presenter notes only. */
  notes: string[];
  /** Questions the panel may ask here, with an honest answer. */
  ask?: QA[];
  /** Rough time to spend, in seconds. */
  secs: number;
};

export type Decision = {
  question: string;
  options: { label: string; text: string; verdict: string; chosen?: boolean }[];
  why: string[];
  tradeoff: string;
  evidence: string;
  image: string;
};

export type Slide = Base &
  (
    | { kind: "cover"; headline: string; intro: string; meta: { label: string; value: string }[] }
    | { kind: "statement"; text: string; sub?: string }
    | { kind: "process"; stages: { name: string; days: number; text: string }[] }
    | { kind: "problems"; intro: string; items: { title: string; text: string; answer: string }[] }
    | { kind: "stats"; items: { value: number; label: string; text: string; source: string }[]; caveat: string }
    | { kind: "people"; motivation: string[]; pains: { title: string; text: string }[] }
    | { kind: "journey"; stages: { name: string; pain: string; fix: string; does: string; mood: number }[] }
    | { kind: "matrix"; cols: { title: string; text: string }[]; rows: [string, string, string][] }
    | { kind: "evolution"; tabs: { name: string; text: string; image: string }[] }
    | { kind: "decision"; d: Decision }
    | { kind: "prototype"; text: string }
    | { kind: "edges"; text: string; items: { name: string; when: string; message: string; action: string; back: string }[] }
    | { kind: "tech"; text: string }
    | { kind: "features"; items: { name: string; text: string; image: string }[] }
    | { kind: "cards"; items: { title: string; text: string }[]; foot?: string }
    | { kind: "end"; text: string }
  );

export const project = {
  slug: "coin-up",
  title: "Coin Up",
  tagline: "Mobile wallet · a first Lightning payment that feels safe",
  cover: I("cover"),
  film: { src: `${BASE}videos/coinup-1080.mp4`, srcMobile: `${BASE}videos/coinup-720.mp4`, poster: `${BASE}videos/coinup-poster.jpg` },
  behance: "https://www.behance.net/gallery/256743707/COIN-UP-UI-UX-First-lightning-payment",
};

export const slides: Slide[] = [
  // ── Intro ──────────────────────────────────────────────
  {
    id: "cover",
    chapter: "Intro",
    kind: "cover",
    secs: 40,
    headline: "Making a scary first payment simple and trustworthy",
    intro:
      "Coin Up is a Bitcoin wallet concept that walks a new user through their first Lightning payment, one clear step at a time, and shows them it worked.",
    meta: [
      { label: "Role", value: "UX research & UI design" },
      { label: "Program", value: "Summer of Bitcoin · Design Track 2026" },
      { label: "Platform", value: "Mobile wallet, iOS & Android" },
      { label: "Time", value: "7 working days" },
    ],
    notes: [
      "Introduce yourself in one line: UX designer who makes work simple.",
      "Say what this is: a Summer of Bitcoin design-track challenge, a first Lightning payment.",
      "Promise the structure: problem, research, the decisions and why, then a live demo.",
    ],
    ask: [
      { q: "Was this a real product or a concept?", a: "A concept built for the Summer of Bitcoin design track. The research and edge cases were real; the wallet is not shipped." },
    ],
  },
  {
    id: "why",
    chapter: "Intro",
    kind: "statement",
    secs: 40,
    label: "The challenge",
    text: "Sending money you can’t take back is nerve-racking the first time.",
    sub: "Challenge: help a new user confidently complete their first Lightning payment, keeping it simple, trustworthy and easy to understand.",
    notes: [
      "This is the emotional core of the whole project. Pause after the sentence.",
      "Bitcoin payments are irreversible. There is no 'undo' and no bank to call.",
      "So my real design goal wasn't speed. It was confidence.",
    ],
  },
  {
    id: "process",
    chapter: "Intro",
    kind: "process",
    secs: 45,
    label: "Methodology",
    title: "Seven days, five stages",
    stages: [
      { name: "Problem exploration", days: 1, text: "Common challenges people face when sending Bitcoin for the first time: Lightning vs on-chain, fees, and not knowing if it worked." },
      { name: "Flow & wallet analysis", days: 2, text: "Studied how existing Bitcoin wallets structure payment flows, confirmations and Lightning, to find shared patterns and usability gaps." },
      { name: "Behaviour understanding", days: 1, text: "Focused on new and casual wallet users who just want a simple way to pay: what confuses them, what makes them make mistakes." },
      { name: "Interface & communication", days: 2, text: "Designed the screens to explain Bitcoin actions in plain language, with clear feedback and familiar interactions." },
      { name: "Final design", days: 1, text: "Pulled the insights together into one flow that puts clarity, trust and simplicity first." },
    ],
    notes: [
      "Click through the stages. Point out that analysis and interface got the most time: two days each.",
      "Research came before any screen.",
    ],
    ask: [
      { q: "Why only one day for research on behaviour?", a: "It was a time-boxed challenge. I leaned on secondary research and wallet analysis; real usability testing is the first thing I'd add." },
    ],
  },

  // ── Problem ────────────────────────────────────────────
  {
    id: "problems",
    chapter: "Problem",
    kind: "problems",
    secs: 60,
    label: "Problems",
    title: "Six moments where a first payment goes wrong",
    intro: "During a first Lightning payment, people hit interaction problems that cause confusion, mistakes or a loss of trust. Tap one to see the design answer.",
    items: [
      { title: "Network selection confusion", text: "Users struggle to understand when to use Lightning and when to use on-chain.", answer: "Separate Lightning and on-chain balances on home, plus a ‘What should I pick?’ card right where the choice happens." },
      { title: "Sensitive data visibility", text: "The wallet balance should be easy to hide in public places.", answer: "An eye toggle on the balance card hides and shows the balance in one tap." },
      { title: "Transaction labelling", text: "People want to add notes to payments for later reference.", answer: "An ‘Add note’ row on the review screen, saved with the transaction." },
      { title: "Payment failure understanding", text: "If a payment fails, users need a clear explanation and a next step.", answer: "Every failure (invalid QR, no route, node down, low balance) gets a plain message and a way back." },
      { title: "Payment proof & receipt", text: "Users may need transaction details or a receipt as proof.", answer: "The success screen shows the transaction ID with copy, a receipt link and ‘Save address’." },
      { title: "Payment confirmation trust", text: "Users need clear confirmation that the payment actually arrived.", answer: "A live ‘Finding route’ status, then a success screen with all the details." },
    ],
    notes: [
      "Don't read all six. Tap two: network confusion and confirmation trust; they drive the biggest decisions.",
      "Each problem maps to a feature you'll show later. That's the point of this slide: nothing in the UI is decoration.",
    ],
  },
  {
    id: "stats",
    chapter: "Problem",
    kind: "stats",
    secs: 45,
    label: "Secondary research",
    title: "Why this matters",
    items: [
      { value: 52, label: "Transaction anxiety", text: "of first-time crypto users report feeling anxious about sending funds because transactions are irreversible.", source: "Coinbase User Research Report, 2022" },
      { value: 64, label: "Lightning Network growth", text: "increase in Lightning Network capacity over two years, showing fast adoption for quicker Bitcoin payments.", source: "Bitcoin Visuals / Lightning Network data, 2024" },
      { value: 76, label: "Crypto usability gap", text: "of new crypto users find wallets hard to use in their first transaction, due to confusing interfaces and no guidance.", source: "Binance Global Crypto User Survey, 2023" },
    ],
    caveat: "Figures from published secondary sources, as cited in the original case study.",
    notes: [
      "Lead with 76%: most new users struggle with their first transaction. That's the gap.",
      "52% anxiety explains WHY: irreversibility.",
      "64% says the timing is right: Lightning is growing, so more first-timers are coming.",
    ],
    ask: [
      { q: "Where are these numbers from? Did you verify them?", a: "They're secondary research figures from the reports cited on the slide. I used them to frame the problem, not as my own findings. (Re-check each source link before the interview.)" },
    ],
  },
  {
    id: "people",
    chapter: "Problem",
    kind: "people",
    secs: 45,
    label: "Community research",
    title: "What people want, and what hurts",
    motivation: [
      "Fast, low-cost Bitcoin payments without waiting for long confirmations.",
      "A simple, guided experience to complete their first Lightning payment with confidence.",
    ],
    pains: [
      { title: "Network confusion", text: "They can’t tell Lightning and on-chain apart." },
      { title: "Transaction anxiety", text: "Fear of sending to the wrong address, a mistake that can’t be undone." },
      { title: "No clear feedback", text: "Lightning is instant, so people aren’t sure the payment actually arrived." },
    ],
    notes: [
      "Three pains, and every decision later answers one of them.",
      "The third one is counter-intuitive: instant payments feel LESS trustworthy because nothing seems to happen.",
    ],
    ask: [
      { q: "Who did you talk to?", a: "This was community research: forums, wallet reviews and Bitcoin community discussions, not formal interviews. Be honest that live interviews and testing are the next step." },
    ],
  },

  // ── Research ───────────────────────────────────────────
  {
    id: "journey",
    chapter: "Research",
    kind: "journey",
    secs: 75,
    label: "User journey",
    title: "Confidence drops before it rises",
    stages: [
      { name: "Wallet discovery", does: "Exploring the wallet, checking balance and options", pain: "Limited Bitcoin knowledge, confusing wallet interfaces", fix: "Simple wallet UI with clear primary actions", mood: 0.45 },
      { name: "Understanding Lightning", does: "Reading Lightning information and guidance", pain: "Unclear Lightning vs on-chain differences", fix: "Short explanations for Lightning, in context", mood: 0.15 },
      { name: "Preparing payment", does: "Scanning a QR code or choosing a contact", pain: "Fear of sending to the wrong address", fix: "QR scanning and trusted saved contacts", mood: 0.25 },
      { name: "Sending payment", does: "Entering the amount and confirming", pain: "Uncertain fees, routing and success", fix: "A transparent review screen before sending", mood: 0.55 },
      { name: "Confirmation", does: "Viewing confirmation and saving the receipt", pain: "Unsure if the payment completed instantly", fix: "A clear success screen with payment details", mood: 0.9 },
    ],
    notes: [
      "Click the lowest point: 'Understanding Lightning'. This is where users drop off.",
      "That's why learning support sits inside the flow, not in a help page.",
      "Then click Confirmation: the design goal is to end on the highest point.",
    ],
  },
  {
    id: "foundation",
    chapter: "Research",
    kind: "matrix",
    secs: 60,
    label: "Product analysis",
    title: "Every decision point has a risk, and a trust moment",
    cols: [
      { title: "Decision points", text: "Where the user must choose how to continue." },
      { title: "Risk points", text: "Where an irreversible mistake can happen." },
      { title: "Trust & learning moments", text: "Where the design builds confidence." },
    ],
    rows: [
      ["Network selection", "Wrong network chosen", "Transaction review screen"],
      ["Recipient selection", "Wrong recipient address", "Payment processing feedback"],
      ["Amount confirmation", "Wrong payment amount", "Success confirmation & receipt"],
    ],
    notes: [
      "This is my analysis framework. Read one row across: a decision, the risk, and what protects the user.",
      "I used these three lists to decide where the interface needs guidance and where it should stay out of the way.",
    ],
  },
  {
    id: "evolution",
    chapter: "Research",
    kind: "evolution",
    secs: 60,
    label: "Interface design",
    title: "From flow to pixels",
    tabs: [
      { name: "User flow", text: "How a Lightning payment moves through the wallet, from choosing the network and recipient to confirming, with the decision points, risks and reassurance moments marked.", image: I("user-flow") },
      { name: "Wireframes", text: "Paper sketches of the ten-step send flow, to test the order of steps with as little friction as possible before opening a design tool.", image: I("wireframes") },
      { name: "Hi-fi", text: "The refined flow as a polished interface: clear hierarchy and consistent patterns from network selection to confirmation.", image: I("hifi-strip") },
    ],
    notes: [
      "Switch the tabs: flow, then paper, then final. Same steps, more fidelity.",
      "Paper first because it's cheap to change the ORDER of steps.",
    ],
  },

  // ── Decisions ──────────────────────────────────────────
  {
    id: "d-balance",
    chapter: "Decisions",
    kind: "decision",
    secs: 60,
    label: "Decision 1 · Home",
    title: "One balance, or two?",
    d: {
      question: "Should home show one total balance, or split Lightning and on-chain?",
      options: [
        { label: "One combined balance", text: "Simplest-looking home screen.", verdict: "Hides the very difference users are confused about, so the confusion surfaces later, mid-payment." },
        { label: "Total on top, networks below", text: "Total balance on the card, Lightning and on-chain listed separately.", verdict: "Chosen. Users see they have two kinds of money before they ever have to choose between them.", chosen: true },
      ],
      why: [
        "Network confusion was the #1 pain point.",
        "Teaching the difference passively on home means the choice later feels familiar, not new.",
        "Quick actions (Receive, Send, Swap) stay prominent, so the home is still simple.",
      ],
      tradeoff: "A slightly busier home screen. I kept it calm with one card, one row of actions and a short list.",
      evidence: "Journey stage ‘Understanding Lightning’ had the lowest confidence.",
      image: I("home-screens"),
    },
    notes: ["Click each option first, then reveal the chosen one. Let the panel guess if they want.", "The 'why' links straight back to the journey's lowest point."],
    ask: [{ q: "Isn't showing two balances more complex?", a: "Slightly, but it moves the learning to a calm moment (looking at home) instead of a stressful one (mid-payment)." }],
  },
  {
    id: "d-network",
    chapter: "Decisions",
    kind: "decision",
    secs: 60,
    label: "Decision 2 · Network",
    title: "Explain the choice where it happens",
    d: {
      question: "How do we help a first-timer pick Lightning, on-chain or Liquid?",
      options: [
        { label: "A help article or onboarding tour", text: "Explain networks once, up front.", verdict: "People skip tours and forget them by the time they need the information." },
        { label: "A guidance card on the choice screen", text: "‘What should I pick?’ sits above the three options, and can be dismissed.", verdict: "Chosen. Help appears at the exact decision point, and experienced users close it once.", chosen: true },
      ],
      why: [
        "Network selection is the first decision point and the first risk point.",
        "Contextual learning: teach in the interface, not before it.",
        "Dismissible, so it doesn’t slow down people who already know.",
      ],
      tradeoff: "Still an extra choice in the flow. Auto-detecting the network from a pasted invoice could remove it later.",
      evidence: "‘Clear network selection’ and ‘guided decision support’ came straight from the problem list.",
      image: I("select-network"),
    },
    notes: ["Key phrase: 'teach at the moment of need'.", "Mention the trade-off yourself before they ask: auto-detect is a good next step."],
    ask: [{ q: "Why not auto-detect the network from the invoice or address?", a: "Good point, and it's my next iteration. A Lightning invoice and an on-chain address look different, so the wallet can pre-select the network. I kept the explicit choice here because the brief was about first-timers understanding what they're doing." }],
  },
  {
    id: "d-recipient",
    chapter: "Decisions",
    kind: "decision",
    secs: 50,
    label: "Decision 3 · Recipient",
    title: "Never make people type an address",
    d: {
      question: "How should people enter who they’re paying?",
      options: [
        { label: "A text field for the address", text: "Type or paste a long string.", verdict: "Long addresses are impossible to check by eye, and one wrong character loses the money." },
        { label: "Scan, saved contacts, or paste", text: "A QR scanner, saved addresses with names, and a search/paste bar.", verdict: "Chosen. Each route removes typing, and saved names let people recognise the person instead of reading a string.", chosen: true },
      ],
      why: ["Wrong recipient is a risk point, and the mistake can’t be undone.", "Recognition over recall: ‘Harsh wallet 1’ is easier to check than ‘2XbE…bke’.", "Repeat payments get faster."],
      tradeoff: "Saved contacts need managing, so the success screen offers ‘Save address’ at the moment it’s useful.",
      evidence: "Pain point: fear of sending to the wrong address.",
      image: I("qr-recipient"),
    },
    notes: ["Name the heuristic: recognition over recall.", "Point out the loop: success screen → save address → faster next time."],
  },
  {
    id: "d-amount",
    chapter: "Decisions",
    kind: "decision",
    secs: 50,
    label: "Decision 4 · Amount",
    title: "Let people think in their own currency",
    d: {
      question: "Should the amount be in sats or dollars?",
      options: [
        { label: "Sats only", text: "The native Bitcoin unit.", verdict: "Beginners can’t judge what ‘5,000 sats’ is worth, so they can’t tell if they’re making a mistake." },
        { label: "Dollars only", text: "Familiar to everyone.", verdict: "Bitcoin users who think in sats get slowed down." },
        { label: "Swappable, both always visible", text: "One big value, the other underneath, with a swap icon and a Max button.", verdict: "Chosen. Beginners check value in dollars, Bitcoin users transact in sats, and both always see both.", chosen: true },
      ],
      why: ["‘Wrong payment amount’ is a risk point.", "Showing both values lets anyone sanity-check the amount.", "Max fills the full balance without manual maths."],
      tradeoff: "Two numbers on screen, so the secondary one is smaller and in the accent colour.",
      evidence: "Learning: support beginners without slowing down experienced users.",
      image: I("amount-review"),
    },
    notes: ["Try it live in the prototype later: the swap button works.", "Serve both audiences without making either one worse off."],
  },
  {
    id: "d-swipe",
    chapter: "Decisions",
    kind: "decision",
    secs: 60,
    label: "Decision 5 · Confirm",
    title: "Make the irreversible step deliberate",
    d: {
      question: "How should the user confirm a payment that can’t be undone?",
      options: [
        { label: "A ‘Send’ button", text: "One tap, like most apps.", verdict: "Too easy to tap by accident, and it feels like any other button." },
        { label: "A confirmation pop-up", text: "‘Are you sure?’", verdict: "People click through dialogs on autopilot, so it adds a step without adding thought." },
        { label: "Swipe to approve, after a full review", text: "Network, fee, time and note are shown, then a swipe gesture sends.", verdict: "Chosen. A swipe can’t happen by accident and signals that this action is different.", chosen: true },
      ],
      why: ["The one step that can’t be undone deserves a different interaction.", "The review screen puts network, fee and estimated time right above the swipe.", "Familiar pattern from unlocking a phone."],
      tradeoff: "Swipes are harder for some motor and screen-reader users, so an accessible fallback (a hold-to-confirm button) is needed.",
      evidence: "Trust moment: the transaction review screen.",
      image: I("tx-notes"),
    },
    notes: ["This is the strongest 'why' story. Slow down here.", "Raise the accessibility trade-off yourself. Panels love it when you see your own design's weakness."],
    ask: [{ q: "Isn't swipe bad for accessibility?", a: "Yes, on its own it can be. The fix is an alternative like hold-to-confirm, and making the slider work with screen readers. I'd add that before shipping." }],
  },
  {
    id: "d-status",
    chapter: "Decisions",
    kind: "decision",
    secs: 50,
    label: "Decision 6 · After sending",
    title: "Instant still needs feedback",
    d: {
      question: "Lightning payments take a second. What should the user see?",
      options: [
        { label: "Jump straight to ‘Done’", text: "It’s fast, so skip the wait.", verdict: "Feels like nothing happened. People don’t trust it and check again or pay twice." },
        { label: "Live status, then a proof screen", text: "‘Finding route · you can safely close this screen’, then success with the transaction ID, receipt and Save address.", verdict: "Chosen. Shows the system is working, then gives proof the user can keep.", chosen: true },
      ],
      why: ["Pain point: unsure if the payment completed.", "Visibility of system status (Nielsen #1).", "‘You can safely close this screen’ removes the fear of interrupting it."],
      tradeoff: "A deliberate pause in a ‘fast’ product. It stays short and has real meaning: routing is happening.",
      evidence: "The journey ends on its highest point only if the confirmation is clear.",
      image: I("post-payment"),
    },
    notes: ["Name the heuristic: visibility of system status.", "The microcopy 'you can safely close this screen' is a small detail that answers a big fear."],
  },

  // ── Demo ───────────────────────────────────────────────
  {
    id: "prototype",
    chapter: "Demo",
    kind: "prototype",
    secs: 120,
    label: "Live prototype",
    title: "Try the first payment",
    text: "This prototype is built in code, not in Figma. Send a payment, swap dollars and sats, hide the balance, or switch on a failure to see how the wallet recovers.",
    notes: [
      "Do one happy path: Send → Lightning → Harsh wallet 1 → type an amount → swap → Review → add note → swipe.",
      "Then turn on 'No route found' and send again to show recovery.",
      "Offer the mouse to the panel: 'Want to try it?'",
    ],
    ask: [{ q: "Why build it in code?", a: "To show the interactions properly: swipe, live status and error states are hard to fake in static frames. And I build what I design." }],
  },
  {
    id: "edges",
    chapter: "Demo",
    kind: "edges",
    secs: 60,
    label: "Edge cases",
    title: "Every failure has a way back",
    text: "For each failure I defined the problem, the message and the screen the user returns to, so nobody gets stuck halfway.",
    items: [
      { name: "Invalid QR / address", when: "The scanned code or pasted address isn’t valid.", message: "This QR code isn’t a valid address. Try scanning again or paste the address.", action: "Scan again", back: "Select recipient" },
      { name: "Insufficient balance", when: "The amount is more than the balance on that network.", message: "You don’t have enough on Lightning. Lower the amount or use Max.", action: "Edit amount", back: "Amount entry" },
      { name: "No route found", when: "The network can’t find a path to the recipient.", message: "We couldn’t find a route right now. Try again in a little while, or switch network.", action: "Try again", back: "Home, or change network" },
      { name: "Node unavailable", when: "The recipient’s Lightning node is offline.", message: "The recipient can’t receive right now. Your money hasn’t left your wallet.", action: "Back to home", back: "Home" },
      { name: "User cancels", when: "The user backs out before swiping.", message: "Payment cancelled. Nothing was sent.", action: "Back to home", back: "Home" },
    ],
    notes: [
      "The most important words on this slide: 'Your money hasn't left your wallet.' That's what an anxious user needs to hear.",
      "Each case: what went wrong, what to do, where you go.",
    ],
  },

  // ── Technical ──────────────────────────────────────────
  {
    id: "tech",
    chapter: "Technical",
    kind: "tech",
    secs: 90,
    label: "Technical explanation",
    title: "How Lightning shaped the interface",
    text: "Lightning is a second layer on top of Bitcoin. Payments travel through a chain of channels between nodes instead of waiting for a block. That one technical fact explains half of the design.",
    notes: [
      "Toggle on-chain vs Lightning first: speed, fees, what the user sees.",
      "Then press 'Send through the network' and watch the route. Then break a node: that's why 'No route' and 'Node unavailable' exist as edge cases.",
      "Close with: I designed for the technology's real failure modes, not just the happy path.",
    ],
    ask: [
      { q: "Explain Lightning simply.", a: "Two people open a channel by locking Bitcoin on-chain once. After that they can pay each other instantly and cheaply. Payments to others hop through connected channels. If no connected path has enough money, there's no route." },
      { q: "What's an invoice and why do they expire?", a: "A Lightning invoice is a payment request with an amount and a code from the receiver. It has an expiry so old requests can't be paid by mistake. That's why 'invalid / expired invoice' is an edge case." },
    ],
  },

  // ── Outcome ────────────────────────────────────────────
  {
    id: "features",
    chapter: "Outcome",
    kind: "features",
    secs: 60,
    label: "Small features, big trust",
    title: "Details that make it feel safe",
    items: [
      { name: "Privacy toggle", text: "The eye icon hides or shows the balance in public places.", image: I("home-screens") },
      { name: "Contextual learning", text: "Helpful cards explain Bitcoin basics and network choice right inside the wallet.", image: I("learning-cards") },
      { name: "Quick address selection", text: "Saved addresses make repeat payments faster and reduce the risk of a wrong address.", image: I("qr-recipient") },
      { name: "Swappable value + Max", text: "Switch between USD and sats; Max fills the full available balance.", image: I("amount-review") },
      { name: "Swipe confirmation", text: "Swipe to approve, so payments are intentional.", image: I("swipe") },
      { name: "Transaction notes", text: "A note on each payment, to remember what it was for.", image: I("tx-notes") },
      { name: "Live status & proof", text: "Real-time ‘Finding route’, then the transaction ID, receipt and Save address.", image: I("post-payment") },
    ],
    notes: ["Go quickly here: the panel has seen most of this in the demo.", "Each feature adds clarity without making the interface heavier."],
  },
  {
    id: "learnings",
    chapter: "Outcome",
    kind: "cards",
    secs: 50,
    label: "Learnings",
    title: "What this taught me",
    items: [
      { title: "Bitcoin UX is technical", text: "Wallets involve networks, routing and fees. The job is to translate them, not hide them." },
      { title: "Trust is designed", text: "Clear confirmations, transaction details and feedback states build confidence when real money is involved." },
      { title: "Guided flows work", text: "Mapping the full journey showed how step-by-step flows make complex systems easier." },
      { title: "Teach inside the interface", text: "Education should happen naturally in the flow, without burying people in technical terms." },
      { title: "Design past the happy path", text: "Failed payments, invalid invoices and low balance are part of the experience." },
      { title: "First-timers and experts", text: "Help beginners feel confident while still supporting experienced users." },
    ],
    notes: ["Pick two learnings that match the company you're interviewing with, and say them in your own words."],
  },
  {
    id: "next",
    chapter: "Outcome",
    kind: "cards",
    secs: 45,
    label: "What I’d do next",
    title: "If this were going to ship",
    items: [
      { title: "Test with first-timers", text: "Five people who’ve never sent Bitcoin, one task: send your first payment. Measure completion, time and where they hesitate." },
      { title: "Auto-detect the network", text: "Pre-select Lightning or on-chain from what’s pasted or scanned, and keep the guidance card for when it’s unclear." },
      { title: "Accessible confirm", text: "A hold-to-confirm alternative to swipe, and full screen-reader support." },
      { title: "Fees in plain words", text: "Show fees in dollars as well as sats, before the review screen." },
    ],
    foot: "Honest status: a concept, not tested with real users yet.",
    notes: ["Being honest about what wasn't done builds more trust than over-claiming.", "These are proposals; only say the ones you agree with."],
    ask: [{ q: "How would you measure success?", a: "First-payment completion rate, time to complete, how many people open the guidance card, and support questions about 'did my payment go through'." }],
  },
  {
    id: "end",
    chapter: "Outcome",
    kind: "end",
    secs: 30,
    title: "Thank you",
    text: "Happy to go deeper into any decision, the research, or the prototype.",
    notes: ["Invite questions. Keep the prototype slide one key-press away (press O for the overview)."],
  },
];

export const chapters = Array.from(new Set(slides.map((s) => s.chapter)));
export const totalSecs = slides.reduce((a, s) => a + s.secs, 0);
