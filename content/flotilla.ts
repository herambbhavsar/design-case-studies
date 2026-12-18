// ─────────────────────────────────────────────────────────────
//  Flotilla · Summer of Bitcoin 2026 proposal (Designer track).
//  Two parts: A) UX redesign of onboarding + joining a space,
//  B) a moderated interview & usability test protocol.
//  Sources: desk research deck, UX audit, UI/UX deck,
//  comparative analysis, protocol deck (all by Heramb).
// ─────────────────────────────────────────────────────────────
import { img } from "./coinup";
import type { Slide } from "./coinup";

const F = (p: string) => img(`flotilla/${p}`);
export const live = (k: string) => F(`live/${k}.webp`);
export const redesign = (k: string) => F(`new/${k}.webp`);
export const page = (k: string) => F(`pages/${k}.webp`);
export const clean = (k: string) => F(`clean/${k}.webp`);
export const src = (k: string) => F(`src/${k}.webp`);

export const flotilla = {
  title: "Flotilla",
  line: "Redesigning the first five minutes of a community app built on Nostr.",
  cover: img("home/flotilla.webp"),
  meta: [
    { label: "Role", value: "UX research & product design" },
    { label: "Program", value: "Summer of Bitcoin 2026 · Designer track" },
    { label: "Platform", value: "Android app · v1.6.4 audited" },
    { label: "Output", value: "Audit · redesign · research protocol" },
  ],
  parts: [
    { k: "A", t: "UX redesign", d: "Onboarding and joining a first space: audit of the live app, redesign, then a screen-by-screen comparison." },
    { k: "B", t: "Research protocol", d: "A moderated interview and usability test to validate who Flotilla is really for, before redesigning further." },
  ],
};

/** The promise on the website vs what a newcomer meets in the app. */
export const gap = {
  promise: "Your Community, Your Rules.",
  meets: [
    "A “Sign up with Nostr” button that sounds like Google sign-in, then generates cryptographic keys",
    "A Continue button locked until you download a key file",
    "An empty dashboard: “You haven’t joined any spaces yet”",
    "A join field that expects a relay URL you don’t have",
  ],
};

// ── 01 · Desk research ────────────────────────────────────────
export const method = [
  { t: "System understanding", x: "Knowledge base, GitHub repo and the live app. Mapped the onboarding end to end." },
  { t: "Brand & positioning", x: "Website, knowledge base and Nostr presence, compared with Discord and Telegram." },
  { t: "Community research", x: "Gitea issues, Stacker News, Nostr notes, hodlbod’s blog and podcast." },
  { t: "Users & personas", x: "Four hypothesis ICP profiles from observed behaviour across the ecosystem." },
  { t: "Insight synthesis", x: "Friction map, ICP hypothesis cards and a prioritised onboarding audit." },
];

export const sources = [
  { name: "Gitea", what: "Issues, pull requests, contributor activity", found: "Issues are mostly about UX: onboarding, navigation, invite flows. “Profile name isn’t set via onboarding” was a live priority bug, and a Usability Tests project already exists." },
  { name: "Stacker News", what: "Launch thread, Oct 2024", found: "One post, 6 comments. Bitcoin-native users were excited, but there was no follow-up discussion, so it hadn’t reached organizers outside the bubble." },
  { name: "Nostr notes", what: "Ecosystem discussion", found: "Talk about Flotilla lives almost entirely inside Nostr itself, so it is invisible to anyone outside the Bitcoin ecosystem." },
  { name: "hodlbod’s blog & podcast", what: "The founder’s own words", found: "Flotilla is framed as a “convivial tool” built from conviction rather than user validation. The founder openly says the ICP is still an open question." },
  { name: "App stores & forums", what: "Reddit, HN, Play Store", found: "Almost nothing. About 100 Android downloads: a tiny, self-selected user base of people who already believe in the protocol." },
];

export const swot = {
  s: ["Organizers own their space, data and rules", "Key-based identity makes communities censorship-resistant", "No reliance on centralized platforms"],
  w: ["Requires understanding Nostr and relays", "High technical barrier for non-Bitcoin organizers", "No validated ICP: no confirmed target user"],
  o: ["Growing frustration with Discord’s data policies", "Rise of sovereign, self-hosted community tools", "Bitcoin and Nostr ecosystem bringing new organizers"],
  t: ["Simpler centralized platforms like Discord", "Slow adoption due to relay complexity", "Staying niche if non-Nostr organizers never arrive"],
};

export const audiences = [
  { name: "Bitcoin meetup organizer", line: "Runs a real community, frustrated with Discord, no Nostr experience.", priority: "Primary target", primary: true },
  { name: "Nostr-native builder", line: "Understands the protocol, wants a community with no platform dependency.", priority: "Already here, don’t lose them" },
  { name: "Privacy-first organizer", line: "Values sovereignty, drawn to self-hosting, stops at relay setup.", priority: "One clear path gets them in" },
  { name: "Content creator", line: "Wants to own their audience, unsure how to bring non-Nostr members across.", priority: "Secondary target" },
];

export const personas = [
  { name: "Vijay", role: "The community organizer", facts: ["27 · Nashik", "Runs a 20–30 person Bitcoin meetup every month", "Uses Telegram and Discord, no Nostr experience", "No budget for hosting or cloud servers"], needs: ["One-click space creation, no relay knowledge needed", "A plain-language explanation of relays", "A default hosted option before any self-hosting decision"] },
  { name: "Aditi", role: "The Nostr-native builder", facts: ["Frontend developer, Bengaluru", "Builds side projects on Nostr", "Learns from GitHub, podcasts and Bitcoin Twitter", "Wants a community without platform dependency"], needs: ["A clear difference between spaces, rooms and relays", "An invite flow that brings non-Nostr members in", "A mobile app as good as the web app"] },
];

export const hypotheses = [
  { h: "Organizers are the primary ICP", t: "If pilot interviews confirm organizers as the core user, Flotilla gets a validated profile to design for." },
  { h: "Relay setup is the biggest drop-off", t: "If usability tests show people abandon at this step, it becomes the single highest-priority UX fix." },
  { h: "It’s a knowledge gap, not a product gap", t: "If users understand relays but still can’t set one up, the fix is better guidance, not a rebuild." },
  { h: "Flotilla has no validated ICP", t: "If interviews reveal a consistent organizer profile, Flotilla can stop building for everyone." },
  { h: "Bitcoin-natives aren’t the whole opportunity", t: "If pilot organizers come from niches beyond Bitcoin, the positioning may need to shift." },
  { h: "Trust is lost to inconsistency", t: "If the brand gets a consistent visual identity and design system, people trust the platform and engage more." },
];

// ── 02 · Audit of the live app ───────────────────────────────
export type Sev = "critical" | "major" | "good";
export type AuditScreen = { k: string; n: string; name: string; sev: Sev; tags: string[]; fails: string; rec: string; rule: { p: string; src: string; why: string } };

export const auditScore = [
  { v: "4", of: "/ 10", t: "Onboarding flow" },
  { v: "5", of: "/ 10", t: "Join a space flow" },
  { v: "7", t: "Critical findings" },
  { v: "8", t: "Major findings" },
  { v: "6", t: "Good patterns kept" },
];

export const flowA: AuditScreen[] = [
  { k: "a1", n: "S1", name: "Welcome", sev: "major", tags: ["Clear binary choice", "Tagline too vague"], fails: "“Self-hosted communities” is a developer concept, not a benefit. Nothing shows what the app does before asking for an account.", rec: "A benefit-led tagline and a faint preview of an active space behind the buttons.", rule: { p: "Match between system and the real world", src: "Nielsen heuristic 2", why: "“Self-hosted communities” is the builder's word, not the user's; the screen speaks the system's language." } },
  { k: "a2", n: "S2", name: "Sign up with Nostr", sev: "critical", tags: ["Mental-model switch", "Jargon first"], fails: "“Sign up with Nostr” sounds like Sign in with Google, but it generates keys you must keep. “Cryptographic key pairs” appears before anything is explained.", rec: "Rename to “Create your account”, lead with plain benefits, and add one line: your identity belongs to you, not us.", rule: { p: "Consistency and standards", src: "Nielsen heuristic 4 · Jakob's law", why: "It looks like Sign in with Google, so people expect Google's behaviour, then get keys to keep." } },
  { k: "a3", n: "S3", name: "Create a profile", sev: "major", tags: ["Keyboard hides the button", "Weak avatar tap target"], fails: "With the keyboard open, Create Account is hidden. The privacy warning sits at the top and creates anxiety before anything is typed.", rec: "Keep the button above the keyboard, make the whole avatar circle tappable, move the privacy note next to the field it’s about.", rule: { p: "Fitts's law", src: "Fitts, 1954", why: "The primary button is hidden by the keyboard and the avatar target is small: the action is far and tiny when it matters." } },
  { k: "a4", n: "S4", name: "Profile, scrolled", sev: "major", tags: ["No step indicator"], fails: "Nothing says whether this is step 1 of 3 or the only step. The avatar can scroll out of view while typing.", rec: "Add a step indicator and give the avatar its own visual section.", rule: { p: "Visibility of system status", src: "Nielsen heuristic 1", why: "With no step indicator the user can't tell where they are or how much is left." } },
  { k: "a5", n: "S5", name: "Your keys are ready", sev: "critical", tags: ["Continue is locked", "Best copy in the app"], fails: "Continue stays disabled until a key file is downloaded, a foreign idea on a phone. The explanation of public and private keys is the clearest in the app, but it comes too late.", rec: "Make saving strongly recommended rather than forced, add Copy to clipboard, and explain the encrypted option in one line.", rule: { p: "User control and freedom", src: "Nielsen heuristic 3", why: "A locked Continue forces a download the user may not understand, with no other way forward." } },
  { k: "a6", n: "S6", name: "You’re all set", sev: "major", tags: ["Warmest tone in the app"], fails: "A celebration that promises a dashboard full of things, right before an empty one. The next screen breaks the expectation this one sets.", rec: "Point to the first space to join right here, so the next screen is never empty.", rule: { p: "Peak–end rule", src: "Kahneman", why: "The celebration raises expectations right before the empty screen, so the ending is what people remember." } },
  { k: "a7", n: "S7", name: "Empty dashboard", sev: "critical", tags: ["Dead end", "Random profiles"], fails: "After six steps: “You haven’t joined any spaces yet.” The side panel shows random Nostr users. All momentum is lost on the most damaging screen in the app.", rec: "Replace the empty state with curated public spaces and one-tap join. The single most impactful change in the product.", rule: { p: "Help users recognise, diagnose and recover", src: "Nielsen heuristic 9 · empty states", why: "An empty state that only says “nothing here” is a dead end: it gives no next step." } },
  { k: "a8", n: "S8", name: "Discover", sev: "major", tags: ["Shows people, not spaces"], fails: "Discovery lists Nostr profiles instead of communities, as if it were a social network rather than a community platform.", rec: "Default Discover to spaces, keep people as a second tab, add topic and activity filters.", rule: { p: "Match between system and the real world", src: "Nielsen heuristic 2", why: "Discover lists people, but the user came to find communities: the content model doesn't match their goal." } },
];

export const flowB: AuditScreen[] = [
  { k: "b1", n: "S1", name: "Welcome, empty home", sev: "major", tags: ["Both options need prior knowledge"], fails: "“Add an invite link” assumes you have one; “create your own space” assumes you’re ready to run one. A curious newcomer has neither.", rec: "Add a third path, Discover spaces, and greet the user by name in sentence case.", rule: { p: "Recognition rather than recall", src: "Nielsen heuristic 6", why: "Both options need something the user must already know or have; nothing is offered to recognise and pick." } },
  { k: "b2", n: "S2", name: "Spaces list", sev: "critical", tags: ["Same space three times", "Relay URL as description"], fails: "Coracle Spaces appears three times with the same wss:// address. The product looks broken, and the relay URL reads as “this is for developers”.", rec: "Merge duplicates by relay, hide the URL in the info sheet, give every space an icon.", rule: { p: "Aesthetic and minimalist design", src: "Nielsen heuristic 8", why: "Duplicate rows and relay URLs add noise that hides the one useful choice." } },
  { k: "b3", n: "S3", name: "Add a space", sev: "major", tags: ["Clear two paths", "Implies an invite is required"], fails: "“Enter an invite link to join” hides that public spaces need none, and offers nothing to someone who has neither.", rec: "“Find a public space or enter an invite link”, with a Browse public spaces link below.", rule: { p: "Match between system and the real world", src: "Nielsen heuristic 2", why: "The copy implies an invite is required, which is false for public spaces." } },
  { k: "b4", n: "S4", name: "Join, empty field", sev: "critical", tags: ["No example", "Unlabelled QR icon"], fails: "A blank field with no placeholder, no examples and an unexplained asterisk. Without a link already copied, the user is stranded.", rec: "A placeholder example, popular-space chips, a labelled QR option and clipboard detection.", rule: { p: "Recognition rather than recall", src: "Nielsen heuristic 6", why: "A blank field with no example asks the user to recall an exact link from memory." } },
  { k: "b5", n: "S5", name: "Join, typing", sev: "major", tags: ["Keyboard covers Join", "No validation"], fails: "The Join button disappears behind the keyboard, and nothing says whether the pasted link is valid until you tap.", rec: "Keep the buttons above the keyboard and validate the link as it’s typed.", rule: { p: "Error prevention", src: "Nielsen heuristic 5", why: "No live validation, and the button hides under the keyboard, so mistakes are found only after tapping." } },
  { k: "b6", n: "S6", name: "Space preview", sev: "good", tags: ["Confirm before joining", "Notifications at the right moment"], fails: "The strongest screen in the flow, but “Favorited by” with one anonymous avatar is weak proof, and there’s no member or room count.", rec: "Add members, rooms and last activity. Keep the notifications toggle: it’s the highest-intent moment.", rule: { p: "Visibility of system status", src: "Nielsen heuristic 1 · kept", why: "A preview before joining shows what will happen; it only needs stronger proof like member count." } },
  { k: "b7", n: "S7", name: "After joining", sev: "critical", tags: ["No success feedback", "Duplicates amplified"], fails: "After joining you land back on the list, now with even more duplicates, and nothing confirms it worked.", rec: "Go straight into the space with a welcome banner. Fix deduplication as a P0.", rule: { p: "Visibility of system status", src: "Nielsen heuristic 1", why: "Nothing confirms the join worked, and the list gets worse, so the user can't trust the result." } },
  { k: "b8", n: "S8", name: "Inside the space", sev: "good", tags: ["Clear room hierarchy"], fails: "Once inside, rooms read well. But a newcomer gets no hint of what to do first.", rec: "Give first-time members a clear first action in the room.", rule: { p: "Hierarchy and grouping", src: "Gestalt proximity · kept", why: "Rooms are grouped clearly; the gap is a missing first action for newcomers." } },
];

export const diagnosis = [
  { t: "Complexity before value", d: "Both flows ask for protocol decisions before showing anything worth joining." },
  { t: "A borrowed mental model", d: "“Sign up with Nostr” borrows OAuth’s familiarity, then surprises people with a key download." },
  { t: "Empty states are the real wall", d: "The worst moments aren’t errors. They’re screens that say you have nothing." },
];

export const dropoff = [
  "60–70% of new users are likely to leave at Flow A S2 (the Nostr choice) or S5 (the key download).",
  "Flow B S4: anyone without an invite link already copied hits a dead end.",
  "Finishing onboarding into an empty dashboard is silent churn: it never shows up as a bounce.",
];

// ── 03 · Redesign ─────────────────────────────────────────────
export const problems = [
  { t: "Key anxiety", d: "What is a private key, and why does losing it lock me out for good?" },
  { t: "Relay confusion", d: "What is a relay, and how does it change my community?" },
  { t: "Profile privacy", d: "What is safe to share publicly on Nostr?" },
  { t: "Blind join", d: "An invite link shows nothing about the community before I commit." },
  { t: "Did it work?", d: "Was my account created? Are my keys actually saved?" },
  { t: "Lost after joining", d: "I’m in. Now what?" },
];

export const journey = [
  { stage: "Account creation", pain: "Unfamiliar sign-up with no email or password", fix: "Clear log in and create options, explained simply", mood: 2 },
  { stage: "Understanding keys", pain: "Unclear what keys are and why they matter", fix: "Visual key education: public vs private", mood: 1 },
  { stage: "Profile setup", pain: "Unsure what’s safe to share publicly", fix: "Privacy reminder beside the form", mood: 1 },
  { stage: "Joining a space", pain: "No preview of the community before joining", fix: "Full preview with organizer and rooms", mood: 2 },
  { stage: "Inside the community", pain: "Empty state, no idea what to do next", fix: "Guided welcome with clear next actions", mood: 3 },
];

export type Lit = { who: string; t: string };
export const rules: { t: string; d: string; screen: string; why: string; lit: Lit[] }[] = [
  { t: "Value before commitment", d: "Show why Flotilla is different before asking anyone to sign up.", screen: "a2",
    why: "Both flows ask for keys and an account before showing anything worth joining. In the think-aloud sessions, people hesitated at the key step because they didn't yet know why it was worth it.",
    lit: [
      { who: "Wroblewski, 2008", t: "Gradual engagement: let people use a product before asking them to sign up" },
      { who: "Hick, 1952", t: "Hick's law: every extra choice adds decision time" },
      { who: "Sweller, 1988", t: "Cognitive load theory: unfamiliar decisions overload working memory" },
    ] },
  { t: "Plain language", d: "“Your identity belongs to you” instead of “cryptographic key pairs”. Topic tags instead of relay URLs.", screen: "b2",
    why: "“Sign up with Nostr” borrows the meaning of Google sign-in, then surprises people with key pairs. Relay URLs read as “this is for developers”. Both caused confusion in the sessions.",
    lit: [
      { who: "Nielsen, 1994", t: "Heuristic #2: match between the system and the real world" },
      { who: "Norman, 2013", t: "The Design of Everyday Things: conceptual models" },
      { who: "Nielsen, 2000", t: "Jakob's law: users expect your product to work like the ones they already know" },
    ] },
  { t: "No empty screens", d: "A new user always has a next step: add a space, start a conversation, explore.", screen: "a7",
    why: "“You haven't joined any spaces yet” was the biggest dead end in the audit. A newcomer finishes sign-up and gets nothing to do.",
    lit: [
      { who: "Nielsen, 1994", t: "Heuristic #6: recognition rather than recall" },
      { who: "Hulick, 2014", t: "The Elements of User Onboarding: the first run should deliver value" },
      { who: "Nielsen Norman Group", t: "Empty states should explain what's missing and offer the next step" },
    ] },
  { t: "Every error has a way out", d: "Each failure comes with a way to retry, edit or go back.", screen: "b4",
    why: "A blank invite field with no example, a Continue button locked until a file downloads, and no recovery when a link fails. Each one is a wall, not a fork.",
    lit: [
      { who: "Nielsen, 1994", t: "Heuristic #9: help users recognise, diagnose and recover from errors" },
      { who: "Nielsen, 1994", t: "Heuristic #3: user control and freedom" },
      { who: "Shneiderman, 1987", t: "Golden rules: prevent errors, permit easy reversal of actions" },
    ] },
  { t: "Confirm that it worked", d: "After every important action, show clearly that it succeeded.", screen: "b6",
    why: "After joining a space there was no success state, and the list showed duplicates that looked broken. People couldn't tell whether their key was saved or the join worked.",
    lit: [
      { who: "Nielsen, 1994", t: "Heuristic #1: visibility of system status" },
      { who: "Norman, 2013", t: "Feedback: every action needs an immediate, informative result" },
      { who: "Shneiderman, 1987", t: "Golden rules: offer informative feedback, design dialogs to yield closure" },
    ] },
];

export const features = [
  { t: "Step indicator", d: "Dots show where you are in sign-up, so nobody wonders how long it takes." },
  { t: "Educate where needed", d: "Key and privacy explanations appear at the step they’re about, not up front." },
  { t: "Deliberately locked Continue", d: "Continue on the keys screen waits for the backup: losing a key locks you out for good." },
  { t: "A receipt of what’s done", d: "Profile created, keys saved, identity ready: each checked off." },
  { t: "A dashboard that’s never blank", d: "Three next actions instead of “you haven’t joined anything”." },
  { t: "Space and organizer details", d: "Members, rooms and a verified organizer before you join." },
  { t: "Success, then forward", d: "Joining ends inside the community, not back on a list." },
  { t: "Introduce yourself", d: "A first-message prompt in the room for newcomers." },
];

export const edges = [
  { name: "Keys not downloaded", msg: "The user tries to continue before the key is saved.", act: "Retry the download", back: "Go back a step" },
  { name: "Invalid username", msg: "The nickname can\u2019t be used.", act: "Retry the username", back: "Go back a step" },
  { name: "Invalid invite link", msg: "The pasted link doesn\u2019t point to a space.", act: "Retry pasting", back: "Return home" },
  { name: "QR code not read", msg: "The scan fails or the code isn\u2019t a space.", act: "Retry scanning", back: "Return home" },
  { name: "Space already joined", msg: "The link points to a space they\u2019re already in.", act: "Open the space", back: "Return home" },
];

// ── 04 · Live vs redesign ─────────────────────────────────────
export type Status = "solved" | "mostly" | "partial" | "improved";
export type Compare = { flow: "A" | "B"; n: string; name: string; live: string; next: string; status: Status; was: string; now: string; verdict?: string };

export const compareScore = [
  { v: "13", of: "/ 15", t: "Audit issues addressed" },
  { v: "10", t: "Fully solved" },
  { v: "3", t: "Partly solved" },
  { v: "2", t: "Still open" },
  { v: "5", t: "New patterns added" },
];

export const compare: Compare[] = [
  { flow: "A", n: "S1", name: "Welcome", live: "a1", next: "a1", status: "partial", was: "“Self-hosted communities”, a developer concept, and no preview of the app.", now: "A more polished, confident welcome. The tagline is unchanged, though: it still leads with how, not why.", verdict: "One miss: a benefit-led tagline would finish this screen." },
  { flow: "A", n: "S2", name: "Sign up with Nostr", live: "a2", next: "a2", status: "solved", was: "Jargon first, OAuth-style naming, then a surprise key download.", now: "Three benefits lead the screen: your keys, your identity · censorship resistant · portable identity. The why comes before the ask.", verdict: "The most important fix in onboarding." },
  { flow: "A", n: "S3", name: "Create a profile", live: "a3", next: "a3", status: "mostly", was: "No step indicator, privacy warning at the top, a weak avatar target.", now: "Step dots, a light theme for the working steps, an avatar with an obvious filled state." },
  { flow: "A", n: "S4", name: "Profile, keyboard open", live: "a4", next: "a4", status: "solved", was: "The keyboard hid Create Account.", now: "The button stays above the keyboard, and the bio shows an example of what to write." },
  { flow: "A", n: "S5", name: "Your keys are ready", live: "a5", next: "a5", status: "partial", was: "Text-only keys, a locked Continue, an unexplained encrypted option.", now: "Colour-coded keys: neutral for the public key, a warning tone for the private one.", verdict: "Continue is still locked until the key is saved, so this stays the biggest open question." },
  { flow: "A", n: "S6", name: "You’re all set", live: "a6", next: "a6", status: "solved", was: "A generic celebration right before an empty dashboard.", now: "A checklist receipt: profile created, keys saved, Nostr identity ready." },
  { flow: "A", n: "S7", name: "Dashboard", live: "a7", next: "a7", status: "solved", was: "“You haven’t joined any spaces yet”, random profiles beside it.", now: "Get started with three paths, including Explore spaces, so there’s always a way forward.", verdict: "The most impactful screen in the flow." },
  { flow: "A", n: "S8", name: "Discover → inside a space", live: "a8", next: "a8", status: "improved", was: "Discovery showed people, not communities.", now: "A breadcrumb, NEW badges on active rooms and the brand banner carried inside the app." },
  { flow: "B", n: "S1", name: "Home", live: "b1", next: "b1", status: "mostly", was: "A cold ALL-CAPS title and two options that both need prior knowledge.", now: "“Your Community, Your Rules.”, rooms visible so home never looks empty, and a + button.", verdict: "Browse could still be more prominent." },
  { flow: "B", n: "S2", name: "My spaces", live: "b2", next: "b2", status: "solved", was: "The same space three times, raw wss:// URLs.", now: "Unique cards with members, last message and topic tags. Relay URLs are gone." },
  { flow: "B", n: "S3", name: "Add a space", live: "b3", next: "b3", status: "improved", was: "Two equal options that implied an invite is required.", now: "Join a space is the highlighted path; the warm copy stays.", verdict: "A third Browse public spaces option is still missing." },
  { flow: "B", n: "S4", name: "Join a space", live: "b4", next: "b4", status: "solved", was: "A blank field, an unlabelled QR icon, no help.", now: "“Paste invite link here”, “Scan QR code instead”, and a note that the preview loads after pasting.", verdict: "The highest-friction point in the original, fixed." },
  { flow: "B", n: "S5", name: "Before joining", live: "b6", next: "b5", status: "solved", was: "One anonymous avatar as social proof, no scale.", now: "Public badge, members, room count, description, a verified organizer and the room list." },
  { flow: "B", n: "S6", name: "After joining", live: "b7", next: "b6", status: "solved", was: "Back to a broken-looking list, no confirmation.", now: "“Welcome to Coracle Spaces”, then Explore Space takes you straight in." },
  { flow: "B", n: "S7", name: "Spaces home", live: "b7", next: "b7", status: "solved", was: "Duplicates after joining.", now: "A clean, deduplicated home with the banner kept consistent." },
  { flow: "B", n: "S8", name: "Inside a room", live: "b8", next: "b8", status: "solved", was: "Dropped into a conversation with no way in.", now: "“25+ new messages”, a NEW MESSAGES divider and an “Introduce yourself” prompt.", verdict: "The best screen in the redesign." },
];

export const stillOpen = [
  "The welcome tagline still says “self-hosted”",
  "Continue on the keys screen is still locked behind the download",
  "No third “Browse public spaces” path in Add a space",
  "The two-panel layout isn’t fully solved for narrow phones",
  "Explore spaces needs a real curated directory behind it",
];

// ── 05 · Research protocol ────────────────────────────────────
export const answers = [
  { t: "ICP validation", d: "Is the Bitcoin/Nostr-adjacent community organizer really Flotilla’s ideal customer? Build an evidence-based profile of that segment." },
  { t: "Usability evidence", d: "Find the real friction in onboarding and space management, not the friction assumed from desk research." },
];

export const criteria = {
  in: ["Actively running a community space on Flotilla", "Discovered Flotilla through the Nostr ecosystem", "Completed onboarding through to an active space", "Has existing members in their community"],
  out: ["Members who never created their own space", "Organizers outside the Nostr ecosystem", "People who signed up but didn’t finish setup"],
  priority: [
    { t: "Highest value", d: "The organizer who struggled but stayed" },
    { t: "High value", d: "The organizer with active members" },
    { t: "Useful", d: "The organizer still setting up" },
  ],
};

export const session = [
  { t: "Pre-session", m: 5, d: "Consent, recording permission, background review" },
  { t: "Part A · Interview", m: 30, d: "Structured conversation across six blocks" },
  { t: "Part B · Usability test", m: 20, d: "Tasks on the live app, observed silently" },
  { t: "Debrief", m: 5, d: "Wrap up and permission to follow up" },
];

export const blocks = [
  { n: 1, t: "Warm up", m: 5, goal: "Build rapport and understand the community before asking anything about Flotilla.", listen: ["Community type: Bitcoin meetup, Nostr group, general interest", "Do they mention relays or keys unprompted?", "Main frustration with the previous platform"], flag: ["How they frame the problem they were solving"] },
  { n: 2, t: "Discovery", m: 5, goal: "How they found Flotilla, and what they thought it was before trying it.", listen: ["Channel: Nostr feed, hodlbod’s post, word of mouth, podcast", "Did the website make sense immediately?", "Hesitation: hosting, keys, Nostr knowledge"], flag: ["Found through a non-Nostr channel: explore deeply", "Understood the tagline but not the product: confirms the brand gap"] },
  { n: 3, t: "Onboarding", m: 8, core: true, goal: "The core block, never cut. Mine every detail of the real onboarding.", listen: ["The exact point of first confusion", "Do they understand relays, or just got through?", "Where they looked for help, and time to first value", "Near-quit moments"], flag: ["They asked hodlbod for help: note the exact question", "“I still don’t fully understand it but I got it working”: quote verbatim"] },
  { n: 4, t: "Usage", m: 5, goal: "Retention, real usage, and the invisible member onboarding problem.", listen: ["Actual vs expected usage", "Friction bringing members across", "Members lost at the Nostr key step"], flag: ["They wrote their own onboarding guide: the product failed them"] },
  { n: 5, t: "Pain points", m: 5, goal: "Real gaps, from the people most invested in making Flotilla work.", listen: ["How fast they answer: instant means daily frustration", "Is the blocker product, UX or knowledge?", "NPS reasoning matters more than the number"], flag: ["The same answer from several people: top finding", "NPS below 7: active churn risk"] },
  { n: 6, t: "Wrap up", m: 2, goal: "Close the loop and invite anything the questions missed. People often say the most important thing last.", listen: ["Anything they want hodlbod to hear directly"], flag: ["Permission to follow up"] },
];

export const tasks = [
  { t: "Create a room", c: "Core navigation", ok: "Room created with the right permission in under 2 minutes", fail: "Can’t find room creation, or doesn’t know what “restricted” means", hyp: "Navigation is unclear: users can’t orient" },
  { t: "Invite a member", c: "Core workflow", ok: "Invite link copied and sharing explained in under 2 minutes", fail: "Can’t find the link, or doesn’t know a Nostr account is needed", hyp: "No in-app invite flow: organizers share links by hand" },
  { t: "Ban a user", c: "Moderation", ok: "User banned in under 3 minutes", fail: "Can’t find the member list or the ban option", hyp: "Moderation tools exist but aren’t discoverable" },
  { t: "Edit space details", c: "Admin settings", ok: "Description updated in under 2 minutes", fail: "Can’t find space information, or the edit fails silently", hyp: "Admin settings are hard to find" },
  { t: "Find help", c: "Discoverability", ok: "Reaches the knowledge base or an answer in under 2 minutes", fail: "Leaves the app to search or gives up", hyp: "Help is not discoverable from inside the app" },
  { t: "Mobile experience", c: "Cross-platform", ok: "Finds their space on mobile in under 1 minute", fail: "Gets lost moving between web and mobile", hyp: "Mobile doesn’t match the web experience" },
];

export const rulesF = [
  { t: "Never lead", d: "Use no UI words in prompts: say “add someone”, not “click the Invite button”." },
  { t: "Echo, don’t answer", d: "Asked “should I click this?”, reply “what do you think clicking it would do?”" },
  { t: "Watch the mouse", d: "Cursor hesitation shows friction even when the participant is silent." },
  { t: "Timebox rigidly", d: "When a task runs over: “Let’s pause there and look at something else.”" },
];

export const after = [
  { t: "Write a 3-bullet summary", d: "Before talking to anyone" },
  { t: "Note the biggest surprise", d: "What you didn’t expect" },
  { t: "Flag hypothesis impact", d: "Confirmed, rejected or open" },
  { t: "Add quotes to the library", d: "Verbatim, tagged by theme" },
  { t: "Update probes", d: "Sharpen the next session" },
];

export const ethics = [
  { t: "Recording", d: "Only with explicit permission. Otherwise notes only." },
  { t: "Anonymity", d: "Participants are P1, P2, P3. Real names never appear." },
  { t: "Right to withdraw", d: "Stop any time; their data is left out of synthesis." },
  { t: "Data storage", d: "Recordings kept locally and deleted after synthesis." },
];

export const willWont = {
  will: ["Who the Bitcoin/Nostr-adjacent organizer is and what they need", "Where onboarding and space management really break", "Which Stage 1 hypotheses hold up", "How organizers bring members across"],
  wont: ["Whether Flotilla works for organizers outside Nostr", "Market-wide demand or numbers that need a large sample", "Long-term retention"],
  limits: [
    { t: "Sample size", d: "A small number of sessions gives direction, not statistics." },
    { t: "Self-selection", d: "Every pilot organizer already came through Nostr." },
    { t: "Single moderator", d: "One facilitator can bring bias; the rules above limit it." },
  ],
};

// ── 06 · The three decks ──────────────────────────────────────
const pages = (name: string, n: number) => Array.from({ length: n }, (_, i) => F(`decks/${name}-${String(i + 1).padStart(2, "0")}.jpg`));
export const decks = [
  { key: "research", t: "Desk research", sub: "System, brand, community, personas and hypotheses", pages: pages("research", 23), pdf: "https://drive.google.com/file/d/1sy4nari2KVT-7LPRsWE_0PbdSR3LoJUh/view" },
  { key: "redesign", t: "UI/UX redesign", sub: "Problems, journey, flows, wireframes, final screens and edge cases", pages: pages("redesign", 26), pdf: "https://drive.google.com/file/d/1sFgS46tYFIHiiXpwq2wbE2mC6jUqwmPU/view" },
  { key: "protocol", t: "Research protocol", sub: "Interview and usability test protocol for ICP validation", pages: pages("protocol", 46), pdf: "https://drive.google.com/file/d/1xYNzm8GdW_at6z0gfR-NCOQ--1r3jeDG/view" },
];
export const docs = [
  { t: "UX audit of the live app", pdf: "https://drive.google.com/file/d/1TRFqIVRuI3XgfQXM7STHfkAwXQsKnrL-/view" },
  { t: "Live vs redesign comparison", pdf: "https://drive.google.com/file/d/11rWus5D6b3waC4f3kDFRvk9u_pH17qeX/view" },
];

export const next = [
  { t: "Weeks 1–3", d: "Run 3–5 moderated sessions with pilot organizers" },
  { t: "Weeks 4–5", d: "Synthesis: themes, hypotheses, a validated ICP, a friction map" },
  { t: "Weeks 6–8", d: "Top UX fixes and an onboarding direction backed by evidence" },
  { t: "Weeks 9–10", d: "Handoff: final report, ICP documentation, design brief" },
];

// ═════════════════════════════════════════════════════════════
//  Slides: the same system as Coin Up (read view + present mode)
// ═════════════════════════════════════════════════════════════

export const stages = [
  { t: "Empathize", q: "Who is Flotilla really for, and where do they get stuck?", out: "4 audiences, 2 personas, 6 hypotheses",
    methods: ["System understanding", "Brand & positioning audit", "Community research: Gitea, Stacker News, Nostr", "hodlbod's blog & podcast", "Proto-personas"] },
  { t: "Define", q: "What exactly breaks in the live app?", out: "16-screen audit, 6 problem moments, a journey map",
    methods: ["Heuristic audit: Nielsen's 10", "Severity scoring", "Drop-off prediction", "Problem framing", "Journey mapping"] },
  { t: "Ideate", q: "How might a newcomer get in without learning the protocol first?", out: "Flows with failure paths, 5 rules, 15 paper screens",
    methods: ["User flows + edge cases", "Five design rules", "Paper wireframes", "Microcopy in plain words"] },
  { t: "Prototype", q: "What does that look like on screen?", out: "16 hi-fi screens, then v2 built in code",
    methods: ["High-fidelity screens", "Edge-case states", "Clickable prototype", "v2: a coded UI kit"] },
  { t: "Iterate", q: "Did it fix what the audit found, and what would prove it?", out: "Live vs redesign review, a research protocol",
    methods: ["Comparative analysis: 13/15", "Fix the open gaps in v2", "Interview & usability protocol", "Founder sign-off before testing"] },
];

export const v2fixes = [
  { gap: "The welcome tagline still says “self-hosted”", fix: "“Chat for communities you own. No ads, no algorithms.”" },
  { gap: "Continue on the keys screen is locked until a file downloads", fix: "“I'll save it later” unlocks Continue with the risk spelled out, and the receipt flags it" },
  { gap: "No third “Browse public spaces” path", fix: "Browse public spaces added to the Add a Space sheet, and offered again on the join screen" },
  { gap: "Room for the space rail was tight on narrow phones", fix: "The rail and My Spaces drawer stay; meta lines shortened so nothing wraps" },
  { gap: "Explore spaces had no curated directory behind it", fix: "Explore spaces is the highlighted dashboard path, with a strip of popular spaces under it" },
];

export type Feature = { name: string; spot: string; what: string; why: string; principle: string; rejected?: string; trace: string[] };
import type { ScreenId } from "@/components/flotilla/ui";
export const screenNames: Record<ScreenId, string> = { welcome: "Welcome", account: "Sign up with Nostr", profile: "Create a profile", keys: "Your keys are ready", ready: "You are all set", home: "Dashboard", add: "Add a space", join: "Join a space", preview: "About to join", joined: "Joined", room: "Inside the room", spaces: "Space home", drawer: "My spaces", explore: "Explore spaces" };

export const decisions: { id: ScreenId; name: string; goal: string; features: Feature[] }[] = [
  { id: "welcome", name: "Welcome", goal: "Same screen, clearer promise and a clearer first step.", features: [
    { name: "A benefit, not a mechanism", spot: "tagline", what: "“Chat for communities you own. No ads, no algorithms.”", why: "“Self-hosted communities” explains how it works to developers. Newcomers decide on why.", principle: "Value before commitment", rejected: "The chat app built for self-hosted communities", trace: ["A1 · Tagline too vague", "Research · Tone–product mismatch"] },
    { name: "Create comes first", spot: "create", what: "The two buttons stay; Create an account takes the purple, Log in goes dark.", why: "Someone who just installed the app is almost always new. The primary button should be theirs.", principle: "One decision per screen", trace: ["A1 · Clear binary choice (kept)"] },
    { name: "Legal you can read", spot: "legal", what: "The consent line grows from 9px to 11.5px with shorter wording.", why: "Consent text people can't read isn't consent, and tiny grey text looked unfinished.", principle: "Accessibility", trace: ["A1 · Unreadable legal text"] },
  ] },
  { id: "account", name: "Sign up with Nostr", goal: "Keep the screen; make the explanation readable and the key path secondary.", features: [
    { name: "An intro people can read", spot: "intro", what: "The 9px protocol paragraph becomes two plain sentences at 13px.", why: "“Cryptographic key pairs” in tiny type was the first thing users met.", principle: "Plain language", rejected: "Flotilla is built using the Nostr protocol, which gives users control over their digital identity using cryptographic key pairs", trace: ["A2 · Jargon first", "H3 · Knowledge gap"] },
    { name: "Benefits card (kept)", spot: "benefits", what: "Your keys, censorship resistance and portability stay exactly as designed.", why: "The why comes before the ask. This was already right.", principle: "Value before commitment", trace: ["A2 · Benefits first (kept)"] },
    { name: "Generate a key, marked advanced", spot: "advanced", what: "Same button, with an “advanced” label.", why: "Nostr-native builders still need it; newcomers shouldn't have to weigh it against email.", principle: "Progressive disclosure", trace: ["A2 · CTA hierarchy", "Persona · Aditi"] },
  ] },
  { id: "profile", name: "Create a profile", goal: "Keep the form; stop the keyboard from hiding the next step.", features: [
    { name: "Buttons ride on the keyboard", spot: "sticky", what: "Go back and Create Account sit directly above the keyboard.", why: "In the earlier version the keyboard covered Create Account the moment you typed.", principle: "Never hide the next step", trace: ["A4 · Keyboard hides the button"] },
    { name: "The whole avatar is the button", spot: "avatar", what: "The circle and its label are one tap target.", why: "Only the small + badge looked tappable.", principle: "Obvious affordances", trace: ["A3 · Weak avatar tap target"] },
    { name: "Inline confirmation", spot: "nickname", what: "“Looks good!” sits under the field in green, with what the name is for.", why: "Grey “Looks good!” read like a placeholder.", principle: "Confirm that it worked", trace: ["A4 · Inline validation (kept)"] },
  ] },
  { id: "keys", name: "Your keys are ready", goal: "Protect the key without trapping anyone behind a locked button.", features: [
    { name: "Two keys, two tones (kept)", spot: "privkey", what: "Neutral public key, amber private key, both copyable or masked.", why: "Colour says which one is secret before anyone reads.", principle: "Colour carries risk", trace: ["A5 · Best copy in the app (kept)"] },
    { name: "Encrypted, explained", spot: "save", what: "“Download an encrypted version · locked with a password”.", why: "Users couldn't tell what “encrypted version” meant or why they'd want it.", principle: "Plain language", trace: ["A5 · Encrypted option unexplained"] },
    { name: "A way past Continue", spot: "later", what: "“I'll save it later” unlocks Continue and replaces the warning with the real risk.", why: "A Continue that stays grey until a file downloads was the biggest predicted drop-off.", principle: "Every block has a way out", rejected: "Continue locked until a download", trace: ["A5 · Continue is locked", "Compare · still open in SoB"] },
  ] },
  { id: "ready", name: "You are all set", goal: "Keep the receipt; make it honest.", features: [
    { name: "Receipt (kept)", spot: "receipt", what: "Profile, keys and identity, each checked off.", why: "Proof that each step worked, before the dashboard.", principle: "Confirm that it worked", trace: ["A6 · Receipt (kept)"] },
    { name: "A skipped key stays visible", spot: "keystate", what: "If the key was skipped, that row turns amber with Save now.", why: "“Later” only works if the product remembers it for you.", principle: "Every block has a way out", trace: ["A5 · Continue is locked"] },
  ] },
  { id: "home", name: "Dashboard", goal: "Keep GET STARTED; lead newcomers to the one path that needs nothing.", features: [
    { name: "Explore is the highlighted path", spot: "explore", what: "The purple card moves from Start a conversation to Explore spaces.", why: "A newcomer has no invite link and nobody to message yet. Explore is the only path open to everyone.", principle: "No empty screens", rejected: "Start a conversation highlighted", trace: ["B1 · Both options need prior knowledge", "Compare · No browse path"] },
    { name: "Proof there's something to explore", spot: "directory", what: "A strip of popular spaces replaces “You can always access these later”.", why: "Seeing real communities makes the next tap obvious.", principle: "Value before commitment", trace: ["A7 · Dead end", "A8 · Shows people, not spaces"] },
  ] },
  { id: "add", name: "Add a space", goal: "Keep the sheet; add the missing third door.", features: [
    { name: "Browse public spaces", spot: "browse", what: "A third option between Join and Create.", why: "Both original options assumed you already had a link or wanted to run a space.", principle: "Every block has a way out", trace: ["B3 · Implies an invite is required"] },
  ] },
  { id: "join", name: "Join a space", goal: "Keep the screen; make pasting the easiest step.", features: [
    { name: "Clipboard detection", spot: "clip", what: "If a link is already copied, a banner offers to paste it.", why: "Most people arrive from a link someone sent them.", principle: "Reduce effort", trace: ["B4 · Blank field"] },
    { name: "Validated as you paste", spot: "field", what: "The field names the space and confirms the link before Preview.", why: "The earlier field gave no feedback until Join, and then failed.", principle: "Confirm that it worked", trace: ["B5 · No validation", "B4 · No example"] },
    { name: "No link? Browse", spot: "browse", what: "Browse is offered again under the QR button.", why: "Anyone without a link was stranded here.", principle: "Every block has a way out", trace: ["Flow B S4 · Dead end"] },
  ] },
  { id: "preview", name: "About to join", goal: "Keep the preview; replace the address with facts.", features: [
    { name: "Tags and activity, not wss://", spot: "facts", what: "Topic tags under the name, and “12 active now” next to members and rooms.", why: "A relay address reads as “this is for developers”.", principle: "Plain language", trace: ["B2 · Relay URL as description", "B6 · Space info is sparse"] },
    { name: "Verified organizer (kept)", spot: "organizer", what: "hodlbod with the NIP-05 check.", why: "In this ecosystem, trust comes from people, not from a relay address.", principle: "Human trust signals", trace: ["B6 · Strongest screen (kept)"] },
    { name: "Notifications (kept)", spot: "notify", what: "The toggle stays at the highest-intent moment.", why: "It's the one live pattern worth keeping.", principle: "Keep what works", trace: ["B6 · Strongest screen (kept)"] },
  ] },
  { id: "room", name: "Inside the room", goal: "End inside the community with a first thing to do.", features: [
    { name: "Where the new part starts (kept)", spot: "divider", what: "The red NEW MESSAGES divider and the unread bar.", why: "A newcomer lands in the middle of a conversation.", principle: "Orientation", trace: ["B8 · No way in for a newcomer"] },
    { name: "Introduce yourself, with a button", spot: "intro", what: "The prompt becomes a card with a Write action above the composer.", why: "A member who posts once is far more likely to come back.", principle: "Guide to the first action", trace: ["B8 · Lost after joining"] },
  ] },
  { id: "drawer", name: "My spaces", goal: "The drawer was the strongest pattern; keep it and tidy it.", features: [
    { name: "Side drawer (kept)", spot: "drawer", what: "Opened from the logo or the rail, with the current space expanded.", why: "One tap from any space to any other, without leaving the room.", principle: "Keep what works", trace: ["B2 · Drawer (kept)"] },
    { name: "A meta line that fits", spot: "card", what: "“1.8k members · 7 rooms” on one line, tags at the end.", why: "“1840 members” wrapped onto two lines and pushed the tags out.", principle: "Visual polish", trace: ["B2 · Wrapping meta text"] },
  ] },
];

/** Topic divider slides (black, one title) are left out: they only labelled sections in Figma. */
const DIVIDERS: Record<string, number[]> = { research: [3, 12, 15, 19], redesign: [3, 6, 9, 13, 20, 22, 24], protocol: [2, 9, 14, 17, 25, 35, 43] };
const deckPages = (name: string, n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => !DIVIDERS[name]?.includes(k)).map((k) => F(`decks/${name}-${String(k).padStart(2, "0")}.jpg`));
const RS = deckPages("research", 23), RD = deckPages("redesign", 26), PR = deckPages("protocol", 46);

export const flotillaChapters = ["Intro", "Empathize", "Define", "Ideate", "Prototype", "Iterate", "Reflect"];

export const flotillaSlides: Slide[] = [
  { id: "cover", chapter: "Intro", kind: "flotilla", part: "cover", secs: 30, notes: ["Flotilla: a community app on Nostr. Two parts: a UX redesign of the first five minutes, and a research protocol to validate it."] },
  { id: "process", chapter: "Intro", kind: "flotilla", part: "process", secs: 50, label: "Design approach", title: "Empathize, define, ideate, prototype, then iterate",
    notes: ["Click each stage. The loop matters: the comparison and the protocol feed back into define and ideate."] },
  { id: "gap", chapter: "Intro", kind: "flotilla", part: "gap", secs: 40, label: "The gap", title: "The brand promises ownership. The first five minutes ask for a protocol.",
    notes: ["Left: what the website says. Right: four moments from the live app."] },

  // Empathize
  { id: "community", chapter: "Empathize", kind: "community", secs: 60, label: "Community research", title: "Listening where Flotilla is actually discussed",
    sources: [
      { name: "Gitea issues", image: src("gitea"), icon: "git", caption: "Issues are mostly UX: onboarding, navigation, invite flows. A Usability Tests project already exists." },
      { name: "Stacker News", image: src("stacker"), icon: "chat", caption: "One launch thread, 6 comments. Excitement, then no follow-up." },
      { name: "hodlbod's podcast & blog", image: src("podcast"), bg: "linear-gradient(90deg,#4c4293,#934fda)", icon: "mic", caption: "Built from conviction, not validation. The founder says the ICP is still open." },
      { name: "Website & app", image: src("website"), icon: "globe", caption: "A strong tagline, but no clear journey and no consistent visual language." },
    ],
    found: [
      { t: "Almost no talk outside Nostr", d: "No Reddit, HN or app-store reviews, and about 100 Android downloads: a small, self-selected base." },
      { t: "Friction is UX, not bugs", d: "Onboarding, relay setup and space creation, with no guided path for non-technical organizers." },
      { t: "The value is real", d: "Owning your community is compelling. Active contributors show growing trust." },
    ],
    notes: ["Point at the Gitea screenshot: the issues are UX issues.", "The silence outside Nostr is itself the finding."],
    ask: [{ q: "Did you talk to real users?", a: "Yes: think-aloud sessions with 15 college students, from Web3 developers and Nostr users to people new to Web3, who used the live app as newcomers. That shaped the six friction points. The community research itself was desk research, and Part B is the protocol for testing with the real target: community organizers." }] },
  { id: "audiences", chapter: "Empathize", kind: "cards", secs: 40, label: "Who walks through the door", title: "Four audiences, one front door",
    items: [
      { tag: "Primary target", title: "Bitcoin meetup organizer", text: "Runs a real community, frustrated with Discord, no Nostr experience." },
      { tag: "Already here", title: "Nostr-native builder", text: "Understands the protocol, wants a community with no platform dependency." },
      { tag: "One clear path gets them in", title: "Privacy-first organizer", text: "Values sovereignty, drawn to self-hosting, stops at relay setup." },
      { tag: "Secondary", title: "Content creator", text: "Wants to own their audience, unsure how to bring non-Nostr members across." },
    ], notes: ["The meetup organizer is the primary target: the largest group not yet inside, with the problem but not the knowledge."] },
  { id: "personas", chapter: "Empathize", kind: "personas", secs: 60, label: "Proto-personas", title: "Designing for Vijay, without losing Aditi", targetLabel: "Primary target", levelLabel: "Nostr experience",
    people: [
      { name: "Vijay", role: "The community organizer", image: src("vijay"), level: 0.12, target: true, facts: ["27", "Nashik", "Runs a 20–30 person Bitcoin meetup", "Telegram & Discord"],
        needs: ["One-click space creation, no relay knowledge", "A plain explanation of relays", "A hosted default before any self-hosting choice", "A step-by-step path to a first active community"],
        profile: [["Occupation", "Local Bitcoin meetup organizer"], ["Literacy", "Knows Bitcoin basics, no Nostr"], ["Budget", "None for hosting or servers"], ["Frustration", "Discord's data policies and bans"]],
        behaviours: ["Runs a monthly meetup", "Organizes on Telegram today", "Learns by asking people, not reading docs"] },
      { name: "Aditi", role: "The Nostr-native builder", image: src("aditi"), level: 0.85, facts: ["22", "Bengaluru", "Frontend developer", "Builds on Nostr"],
        needs: ["A clear difference between spaces, rooms and relays", "An invite flow for non-Nostr members", "A mobile app as good as the web"],
        profile: [["Occupation", "Frontend developer at a startup"], ["Literacy", "Advanced: Nostr, self-hosting"], ["Learns from", "GitHub, podcasts, Bitcoin Twitter"], ["Wants", "A community without platform dependency"]],
        behaviours: ["Builds side projects on Nostr", "Reads the docs and the code", "Brings friends who aren't on Nostr yet"] },
    ], notes: ["Toggle Design for. Vijay is the target; Aditi must not be lost, so her key path stays, marked advanced."] },
  { id: "swot", chapter: "Empathize", kind: "matrix", secs: 40, label: "Product analysis", title: "Strong values, a high wall",
    cols: ["Strength", "Weakness it creates", "Opportunity"],
    rows: [
      ["Organizers own space, data and rules", "Requires understanding Nostr and relays", "Frustration with Discord's data policies"],
      ["Key-based identity is censorship-resistant", "High barrier for non-Bitcoin organizers", "Rise of sovereign, self-hosted tools"],
      ["No centralized platform dependency", "No validated ICP: no confirmed target user", "A growing Bitcoin & Nostr ecosystem"],
    ], notes: ["Read each row left to right: every strength comes with the weakness it causes."] },
  { id: "hypotheses", chapter: "Empathize", kind: "hypotheses", secs: 60, label: "Insight synthesis", title: "Six hypotheses to test, not conclusions",
    items: [
      { id: "H1", problem: "Nobody knows who Flotilla is really for", hmw: "If pilot interviews confirm organizers as the core user, Flotilla gets a validated profile to design for.", in: "Protocol · ICP validation" },
      { id: "H2", problem: "Relay setup looks like the biggest drop-off", hmw: "If usability tests show people abandon here, it becomes the single highest-priority fix.", in: "Protocol · Task 1" },
      { id: "H3", problem: "People may understand relays but still fail", hmw: "If so, the fix is better guidance, not a rebuild.", in: "Redesign · plain language" },
      { id: "H4", problem: "The product builds for everyone", hmw: "If interviews show a consistent organizer profile, Flotilla can stop building for everyone.", in: "Protocol · Blocks 1–2" },
      { id: "H5", problem: "Bitcoin-natives may not be the whole market", hmw: "If organizers come from beyond Bitcoin, positioning has to shift.", in: "Out of scope · next phase" },
      { id: "H6", problem: "Trust is lost to inconsistency", hmw: "If the brand gets one visual language and a design system, people trust it more.", in: "v2 · UI kit" },
    ], notes: ["Click to stick the hypothesis on each problem."] },
  { id: "deck-research", chapter: "Empathize", kind: "decks", secs: 30, label: "Presentation 1 · Desk research", title: "User & community research",
    grid: RS, pages: RS.map((image) => ({ image, week: "Desk research" })), pdf: decks[0].pdf, notes: ["The full deck, playing. Click for the next slide."] },

  // Define
  { id: "auditscore", chapter: "Define", kind: "flotilla", part: "auditscore", secs: 50, label: "Audit of the live app", title: "Both flows front-load the protocol before delivering value",
    notes: ["Android v1.6.4, Nielsen's 10 heuristics, 16 screens. Heat map: red is critical."] },
  { id: "audit", chapter: "Define", kind: "flotilla", part: "audit", secs: 120, label: "Screen by screen", title: "Where the live app loses people",
    notes: ["Click through Flow A, then Flow B. Each screen: what fails, then the assumed solution."], ask: [{ q: "Why only two flows?", a: "They are the first five minutes: becoming a member, and joining a first community. That's where newcomers decide." }] },
  { id: "journey", chapter: "Define", kind: "journey", secs: 60, label: "User journey", title: "Confidence drops while people learn about keys", note: "From the UI/UX deck · hover a stage to follow it down the rows.",
    stages: [
      { name: "Account creation", pain: "Unfamiliar sign-up with no email or password", fix: "Clear log in and create options, explained simply", mood: 0.45, feel: "Unsure", act: "Tapping Log in or Create account", touch: "Welcome · Sign up" },
      { name: "Understanding keys", pain: "Unclear what keys are and why they matter", fix: "Visual key education: public vs private", mood: 0.15, feel: "Anxious", act: "Reading the value props and key explanation", touch: "Sign up · Keys" },
      { name: "Profile setup", pain: "Unsure what is safe to share publicly", fix: "Privacy reminder beside the form, avatar upload", mood: 0.3, feel: "Cautious", act: "Filling nickname, about you, avatar", touch: "Profile" },
      { name: "Joining a space", pain: "No preview of the community before joining", fix: "Full preview with organizer and room list", mood: 0.62, feel: "Curious", act: "Pasting the invite, reviewing details, joining", touch: "Join · Preview" },
      { name: "Inside the community", pain: "Empty state, no idea what to do next", fix: "Guided welcome with clear next actions", mood: 0.88, feel: "Confident", act: "Exploring rooms, reading, introducing themselves", touch: "Space · Room" },
    ], notes: ["The dip is keys and profile: that's where the redesign spends most of its care."] },
  { id: "problems", chapter: "Define", kind: "flotilla", part: "frictions", secs: 60, label: "The problem · think-aloud sessions", title: "Six moments where new users lost confidence",
    statement: "How might a newcomer join a first community on Flotilla without having to learn Nostr first?",
    source: "We ran think-aloud sessions with 15 college students using the live app for the first time. The mix was deliberate: Discord and Reddit users, some with Bitcoin knowledge, Web3 developers, a few active on Nostr, and some who knew little about Web3. The maintainer wasn't sure who Flotilla's ideal user is, and he had already piloted with maintainers and community members, so we kept the group broad. All were educated and app-savvy, like our proto-personas. Each friction below is a moment where they stopped, hesitated or asked a question.",
    items: [
      { screen: "a5", title: "Key anxiety: what is a private key, and why does losing it lock me out?", answer: "Two keys in two tones, saving that works on a phone, and a way out with the risk spelled out." },
      { screen: "b2", title: "Relay confusion: what is a relay, and how does it change my community?", answer: "Relay URLs disappear from first-run screens. Spaces show topic tags and members." },
      { screen: "a3", title: "Profile privacy: what's safe to share publicly on Nostr?", answer: "A privacy note under the field it's about, not a warning above the form." },
      { screen: "b5", title: "Blind join: the invite link shows nothing before I commit", answer: "A full preview: members, rooms, a verified organizer, then join." },
      { screen: "a6", title: "Did it work? Was my account created, my key saved?", answer: "A receipt that checks each step off, and flags a skipped key." },
      { screen: "b8", title: "Lost after joining: I'm in. Now what?", answer: "Land inside the room with a divider and an Introduce yourself prompt." },
    ], notes: ["Observed, not assumed: think-aloud sessions with 15 college students, a deliberate mix from Web3 developers to people new to Web3.", "Click each friction for its design answer."],
    ask: [{ q: "How did you find these?", a: "Think-aloud sessions with 15 college students using the live app as new users. I kept a mix: Discord and Reddit users, Bitcoin-aware people, Web3 developers, some active on Nostr and some new to Web3, because the maintainer wasn't sure of the ideal user yet and had already piloted with maintainers and community members. We'll pin the ideal user down through interviews and the protocol later. Where they stopped, hesitated or asked a question became a friction point." }] },
  { id: "matrix", chapter: "Define", kind: "matrix", secs: 50, label: "From finding to answer", title: "Every answer traces back to a finding",
    cols: ["Audit finding", "Why it hurts", "Design answer"],
    rows: [
      ["“Sign up with Nostr”", "Sounds like OAuth, then surprises with keys", "Create your account + three benefits"],
      ["Continue locked until download", "A wall on phones and shared devices", "Save options + a way out, with the risk shown"],
      ["Empty dashboard", "Momentum dies after six steps", "Three paths + a curated directory"],
      ["Blank invite field", "No link means a dead end", "Clipboard detection, validation, browse instead"],
      ["Back to a duplicated list", "No proof the join worked", "Land in the room, confirmed"],
    ], notes: [] },
  { id: "stats", chapter: "Define", kind: "stats", secs: 30, label: "Why it matters", title: "Onboarding is where products are won or lost", note: "Secondary research, as cited in the UI/UX deck · used to frame the problem, not as my own findings.",
    items: [
      { value: 72, label: "abandon onboarding", detail: "of users abandon an app during onboarding if it needs too many steps or feels unclear.", source: "UserGuiding, Onboarding Statistics, 2024", type: "Industry report" },
      { value: 50, label: "better retention", detail: "improvement in retention when onboarding guides users to a first meaningful action quickly.", source: "Amra & Elma, Mobile App Retention Statistics, 2025", type: "Industry report" },
    ], notes: [] },

  // Ideate
  { id: "flow", chapter: "Ideate", kind: "flotilla", part: "flow", secs: 70, label: "User flow", title: "Every decision point, including when things fail",
    notes: ["Play the happy path, then each failure tab: every error loops back to the screen it came from."] },
  { id: "evolution", chapter: "Ideate", kind: "evolution", secs: 45, label: "Interface design", title: "Paper first, then high fidelity",
    tabs: [{ name: "Wireframes", image: src("wireframes") }, { name: "Hi-fi · Onboarding", image: src("hifi-a") }, { name: "Hi-fi · Join a space", image: src("hifi-b") }],
    notes: ["Fifteen paper screens first, because paper is cheap to change. Then both flows in high fidelity."] },
  { id: "rules", chapter: "Ideate", kind: "flotilla", part: "rules", secs: 50, label: "Principles", title: "Five rules for every screen", notes: ["Each rule comes from an audit finding. Hover a rule to see it on the Summer of Bitcoin screens."] },
  { id: "edges", chapter: "Ideate", kind: "edges", secs: 50, label: "Edge cases", title: "Every failure has a way back", sheet: "Flotilla · error sheet",
    items: [
      { name: "Keys not downloaded", message: "Your key isn't saved yet. Without it you can't get back into this account.", action: "Save my key", back: "Save your key" },
      { name: "Invalid username", message: "That nickname can't be used. Try letters and numbers.", action: "Edit nickname", back: "Profile" },
      { name: "Invalid invite link", message: "This link doesn't point to a space. It may be mistyped or expired.", action: "Paste again", back: "Join a space" },
      { name: "QR code not read", message: "We couldn't read that code. Hold steady, or paste the link instead.", action: "Scan again", back: "Join a space" },
      { name: "Space already joined", message: "You're already a member of Coracle Spaces.", action: "Open the space", back: "Home" },
    ], notes: [] },
  { id: "deck-uiux", chapter: "Ideate", kind: "decks", secs: 30, label: "Presentation 2 · UI/UX", title: "First community onboarding & joining",
    grid: RD, pages: RD.map((image) => ({ image, week: "UI/UX redesign" })), pdf: decks[1].pdf, notes: [] },

  // Prototype
  { id: "compare", chapter: "Prototype", kind: "flotilla", part: "compare", secs: 90, label: "Live app vs Summer of Bitcoin redesign", title: "Did the redesign fix what the audit found?",
    notes: ["Drag the slider on a few screens. Be honest about the partial ones: the keys screen is the big open one."] },
  { id: "v2", chapter: "Prototype", kind: "flotilla", part: "v2", secs: 40, label: "Iteration · v2", title: "Then I fixed the five gaps the review left open", notes: ["v2 was built for this case study, after the program."] },
  { id: "decisions", chapter: "Prototype", kind: "flotilla", part: "decisions", secs: 300, label: "Design decisions · v2", title: "Your SoB screens, kept, with each fix tied to a finding", notes: ["Scroll: the phone stays, the spotlight moves to each decision."] },
  { id: "components", chapter: "Prototype", kind: "flotilla", part: "components", secs: 50, label: "Components", title: "One small system, from atoms to organisms", notes: [] },
  { id: "proto", chapter: "Prototype", kind: "flotilla", part: "proto", secs: 120, label: "Prototype", title: "Try the whole flow", text: "The v2 screens, clickable: sign up, save or skip the key, find a space, paste the invite, preview, join.", notes: ["Let them click. Try skipping the key to show the warning and the flagged receipt."] },

  // Iterate (Part B)
  { id: "why", chapter: "Iterate", kind: "flotilla", part: "why", secs: 50, label: "Part B · Research protocol", title: "Before designing further, find out who it's really for",
    notes: ["The protocol fixes how every session runs, before the first one. The founder signs it off."] },
  { id: "session", chapter: "Iterate", kind: "flotilla", part: "session", secs: 40, label: "Session structure", title: "One hour, the same for every participant", notes: [] },
  { id: "blocks", chapter: "Iterate", kind: "flotilla", part: "blocks", secs: 60, label: "Part A · Interview", title: "Six blocks. Block 3 is never cut.", notes: ["Click a block on the bar."] },
  { id: "tasks", chapter: "Iterate", kind: "flotilla", part: "tasks", secs: 50, label: "Part B · Usability test", title: "Six tasks on the live app, observed in silence", notes: ["Tap a card to flip it: failure, and the hypothesis it tests."] },
  { id: "scope", chapter: "Iterate", kind: "flotilla", part: "scope", secs: 40, label: "After every session", title: "Synthesis within 30 minutes, and an honest scope", notes: [] },
  { id: "deck-protocol", chapter: "Iterate", kind: "decks", secs: 30, label: "Presentation 3 · Protocol", title: "Moderated interview & usability test protocol",
    grid: PR, pages: PR.map((image) => ({ image, week: "Research protocol" })), pdf: decks[2].pdf, notes: [] },

  // Reflect
  { id: "learnings", chapter: "Reflect", kind: "cards", secs: 50, label: "What I learned", title: "Four things I'd carry into the next product",
    items: [
      { title: "Translate the protocol, don't hide it", text: "Nostr's ideas are the value. The job was to say them in plain words, at the right step." },
      { title: "Empty states are the real wall", text: "The worst moments weren't errors. They were screens that said you have nothing." },
      { title: "It's a brand problem as much as UX", text: "The tagline promised simplicity the product didn't deliver. Both had to change." },
      { title: "A redesign isn't proof", text: "Everything here is a direction until real organizers use it. That's why Part B exists." },
    ], foot: "Next: run 3–5 sessions with pilot organizers, then turn confirmed friction into fixes.", notes: [] },
  { id: "end", chapter: "Reflect", kind: "end", secs: 20, title: "Thank you.", text: "Flotilla · onboarding, joining a first space, and the research to prove it.",
    links: [{ t: "Full case study", href: "https://custom-portfolio-multidisciplinary.vercel.app/work/flotilla" }, { t: "LinkedIn", href: "https://www.linkedin.com/in/heramb-bhavsar" }], notes: [] },
];

/** Audit scores, point by point: each point earned or lost is one finding from the audit. */
export const scorePoints: { f: string; score: number; pts: { ok: boolean; t: string; at: string }[] }[] = [
  { f: "Flow A · Onboarding", score: 4, pts: [
    { ok: true, t: "Clear choice between Log in and Create an account", at: "A1" },
    { ok: true, t: "Key explanation copy is clear and honest", at: "A5" },
    { ok: true, t: "Friendly, non-technical tone on the done screen", at: "A6" },
    { ok: true, t: "Profile setup is short and progressive", at: "A3" },
    { ok: false, t: "“Sign up with Nostr” reads like Google sign-in, then shows key pairs", at: "A2" },
    { ok: false, t: "The keyboard hides Create Account", at: "A3" },
    { ok: false, t: "Continue stays locked until a key file downloads", at: "A5" },
    { ok: false, t: "The encrypted option is never explained", at: "A5" },
    { ok: false, t: "Empty dashboard: “You haven't joined any spaces yet”", at: "A7" },
    { ok: false, t: "Browse Spaces leads nowhere useful", at: "A7" },
  ] },
  { f: "Flow B · Join a space", score: 5, pts: [
    { ok: true, t: "Two clear paths: join or create", at: "B1" },
    { ok: true, t: "Friendly copy: “work, play, and hang out”", at: "B3" },
    { ok: true, t: "A preview before you commit to joining", at: "B6" },
    { ok: true, t: "Notifications are offered at the right moment", at: "B6" },
    { ok: true, t: "QR scanning is offered as an alternative", at: "B4" },
    { ok: false, t: "The same space is listed three times", at: "B2" },
    { ok: false, t: "Relay URLs shown instead of descriptions", at: "B2" },
    { ok: false, t: "Blank invite field with no example", at: "B4" },
    { ok: false, t: "No validation feedback on the link", at: "B5" },
    { ok: false, t: "No success state after joining", at: "B7" },
  ] },
];
export const findingLists: { k: "critical" | "major" | "good"; t: string; items: { t: string; at: string }[] }[] = [
  { k: "critical", t: "Critical", items: [
    { t: "“Sign up with Nostr” switches to cryptographic keys", at: "A2" },
    { t: "Continue is disabled", at: "A5" },
    { t: "A forced key download blocks progress", at: "A5" },
    { t: "Empty dashboard with no guidance", at: "A7" },
    { t: "Browse Spaces goes nowhere useful", at: "A7" },
    { t: "Three identical Coracle Spaces in the list", at: "B2 · B8" },
    { t: "Blank invite field with no example", at: "B4" },
  ] },
  { k: "major", t: "Major", items: [
    { t: "Tagline too vague", at: "A1" },
    { t: "CTA hierarchy is wrong", at: "A2" },
    { t: "The keyboard blocks the CTA", at: "A3" },
    { t: "Avatar upload is unclear", at: "A3" },
    { t: "People shown instead of spaces", at: "A8" },
    { t: "Relay URL used as the description", at: "B2" },
    { t: "No validation feedback", at: "B5" },
    { t: "No success confirmation after joining", at: "B7" },
  ] },
  { k: "good", t: "Good patterns", items: [
    { t: "Clear binary choice on welcome", at: "A1" },
    { t: "Key explanation copy is solid", at: "A5" },
    { t: "Friendly tone and one clear CTA", at: "A6" },
    { t: "Two clear paths to a space", at: "B1" },
    { t: "Friendly “work, play, hang out” copy", at: "B3" },
    { t: "Confirmation preview, with notifications opt-in", at: "B6" },
  ] },
];
