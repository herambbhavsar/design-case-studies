// ─────────────────────────────────────────────────────────────
//  Flotilla · Summer of Bitcoin 2026 proposal (Designer track).
//  Two parts: A) UX redesign of onboarding + joining a space,
//  B) a moderated interview & usability test protocol.
//  Sources: desk research deck, UX audit, UI/UX deck,
//  comparative analysis, protocol deck (all by Heramb).
// ─────────────────────────────────────────────────────────────
import { img } from "./coinup";

const F = (p: string) => img(`flotilla/${p}`);
export const live = (k: string) => F(`live/${k}.webp`);
export const redesign = (k: string) => F(`new/${k}.webp`);
export const page = (k: string) => F(`pages/${k}.webp`);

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
  { t: "System understanding", d: "1 day", x: "Knowledge base, GitHub repo and the live app. Mapped the onboarding end to end." },
  { t: "Brand & positioning", d: "0.5 day", x: "Website, knowledge base and Nostr presence, compared with Discord and Telegram." },
  { t: "Community research", d: "1.5 days", x: "Gitea issues, Stacker News, Nostr notes, hodlbod’s blog and podcast." },
  { t: "Users & personas", d: "1 day", x: "Four hypothesis ICP profiles from observed behaviour across the ecosystem." },
  { t: "Insight synthesis", d: "1 day", x: "Friction map, ICP hypothesis cards and a prioritised onboarding audit." },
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
export type AuditScreen = { k: string; n: string; name: string; sev: Sev; tags: string[]; fails: string; rec: string };

export const auditScore = [
  { v: "4.5", of: "/ 10", t: "Onboarding flow" },
  { v: "5.5", of: "/ 10", t: "Join a space flow" },
  { v: "7", t: "Critical findings" },
  { v: "8", t: "Major findings" },
  { v: "6", t: "Good patterns kept" },
];

export const flowA: AuditScreen[] = [
  { k: "a1", n: "S1", name: "Welcome", sev: "major", tags: ["Clear binary choice", "Tagline too vague"], fails: "“Self-hosted communities” is a developer concept, not a benefit. Nothing shows what the app does before asking for an account.", rec: "A benefit-led tagline and a faint preview of an active space behind the buttons." },
  { k: "a2", n: "S2", name: "Sign up with Nostr", sev: "critical", tags: ["Mental-model switch", "Jargon first"], fails: "“Sign up with Nostr” sounds like Sign in with Google, but it generates keys you must keep. “Cryptographic key pairs” appears before anything is explained.", rec: "Rename to “Create your account”, lead with plain benefits, and add one line: your identity belongs to you, not us." },
  { k: "a3", n: "S3", name: "Create a profile", sev: "major", tags: ["Keyboard hides the button", "Weak avatar tap target"], fails: "With the keyboard open, Create Account is hidden. The privacy warning sits at the top and creates anxiety before anything is typed.", rec: "Keep the button above the keyboard, make the whole avatar circle tappable, move the privacy note next to the field it’s about." },
  { k: "a4", n: "S4", name: "Profile, scrolled", sev: "major", tags: ["No step indicator"], fails: "Nothing says whether this is step 1 of 3 or the only step. The avatar can scroll out of view while typing.", rec: "Add a step indicator and give the avatar its own visual section." },
  { k: "a5", n: "S5", name: "Your keys are ready", sev: "critical", tags: ["Continue is locked", "Best copy in the app"], fails: "Continue stays disabled until a key file is downloaded, a foreign idea on a phone. The explanation of public and private keys is the clearest in the app, but it comes too late.", rec: "Make saving strongly recommended rather than forced, add Copy to clipboard, and explain the encrypted option in one line." },
  { k: "a6", n: "S6", name: "You’re all set", sev: "major", tags: ["Warmest tone in the app"], fails: "A celebration that promises a dashboard full of things, right before an empty one. The next screen breaks the expectation this one sets.", rec: "Point to the first space to join right here, so the next screen is never empty." },
  { k: "a7", n: "S7", name: "Empty dashboard", sev: "critical", tags: ["Dead end", "Random profiles"], fails: "After six steps: “You haven’t joined any spaces yet.” The side panel shows random Nostr users. All momentum is lost on the most damaging screen in the app.", rec: "Replace the empty state with curated public spaces and one-tap join. The single most impactful change in the product." },
  { k: "a8", n: "S8", name: "Discover", sev: "major", tags: ["Shows people, not spaces"], fails: "Discovery lists Nostr profiles instead of communities, as if it were a social network rather than a community platform.", rec: "Default Discover to spaces, keep people as a second tab, add topic and activity filters." },
];

export const flowB: AuditScreen[] = [
  { k: "b1", n: "S1", name: "Welcome, empty home", sev: "major", tags: ["Both options need prior knowledge"], fails: "“Add an invite link” assumes you have one; “create your own space” assumes you’re ready to run one. A curious newcomer has neither.", rec: "Add a third path, Discover spaces, and greet the user by name in sentence case." },
  { k: "b2", n: "S2", name: "Spaces list", sev: "critical", tags: ["Same space three times", "Relay URL as description"], fails: "Coracle Spaces appears three times with the same wss:// address. The product looks broken, and the relay URL reads as “this is for developers”.", rec: "Merge duplicates by relay, hide the URL in the info sheet, give every space an icon." },
  { k: "b3", n: "S3", name: "Add a space", sev: "major", tags: ["Clear two paths", "Implies an invite is required"], fails: "“Enter an invite link to join” hides that public spaces need none, and offers nothing to someone who has neither.", rec: "“Find a public space or enter an invite link”, with a Browse public spaces link below." },
  { k: "b4", n: "S4", name: "Join, empty field", sev: "critical", tags: ["No example", "Unlabelled QR icon"], fails: "A blank field with no placeholder, no examples and an unexplained asterisk. Without a link already copied, the user is stranded.", rec: "A placeholder example, popular-space chips, a labelled QR option and clipboard detection." },
  { k: "b5", n: "S5", name: "Join, typing", sev: "major", tags: ["Keyboard covers Join", "No validation"], fails: "The Join button disappears behind the keyboard, and nothing says whether the pasted link is valid until you tap.", rec: "Keep the buttons above the keyboard and validate the link as it’s typed." },
  { k: "b6", n: "S6", name: "Space preview", sev: "good", tags: ["Confirm before joining", "Notifications at the right moment"], fails: "The strongest screen in the flow, but “Favorited by” with one anonymous avatar is weak proof, and there’s no member or room count.", rec: "Add members, rooms and last activity. Keep the notifications toggle: it’s the highest-intent moment." },
  { k: "b7", n: "S7", name: "After joining", sev: "critical", tags: ["No success feedback", "Duplicates amplified"], fails: "After joining you land back on the list, now with even more duplicates, and nothing confirms it worked.", rec: "Go straight into the space with a welcome banner. Fix deduplication as a P0." },
  { k: "b8", n: "S8", name: "Inside the space", sev: "good", tags: ["Clear room hierarchy"], fails: "Once inside, rooms read well. But a newcomer gets no hint of what to do first.", rec: "Give first-time members a clear first action in the room." },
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

export const rules = [
  { t: "Value before commitment", d: "Show why Flotilla is different before asking anyone to sign up.", screen: "a2" },
  { t: "Plain language", d: "“Your identity belongs to you” instead of “cryptographic key pairs”. Topic tags instead of relay URLs.", screen: "b2" },
  { t: "No empty screens", d: "A new user always has a next step: add a space, start a conversation, explore.", screen: "a7" },
  { t: "Every error has a way out", d: "Each failure comes with a way to retry, edit or go back.", screen: "b4" },
  { t: "Confirm that it worked", d: "After every important action, show clearly that it succeeded.", screen: "b6" },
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
