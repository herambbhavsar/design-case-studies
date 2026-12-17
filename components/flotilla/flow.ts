import type { E, FlowData, N } from "../UserFlow";
import { hv, cx, R } from "../UserFlow";

/** Flotilla user flow, rebuilt from the UI/UX deck's "User Flow" slide. */
const Y = 210, STEP = 152, W0 = 130;
const main = (id: string, t: string, i: number, opts: string[], pick = 0): N => ({ id, t, x: 16 + i * STEP, y: Y, w: W0, h: 46 + opts.length * 29, opts, pick });
const at = (id: string, t: string, i: number, y: number, kind: "ui" | "fail", dx = 0, w = W0): N => ({ id, t, x: 16 + i * STEP + dx, y, w, h: 40, kind });

const LIST: N[] = [
  main("wel", "Welcome", 0, ["Create account", "Log in"]),
  main("sign", "Sign up with Nostr", 1, ["Sign up with email", "Generate a key"]),
  main("prof", "Create profile", 2, ["Name", "Avatar", "About you"]),
  main("keys", "Keys are ready", 3, ["Download", "Get encrypted"]),
  main("home", "Home", 4, ["Add space", "Start conversation", "Explore"]),
  main("add", "Add space", 5, ["Join", "Create a space"]),
  main("join", "Join a space", 6, ["Paste invite link", "Scan QR code"]),
  main("prev", "Space preview", 7, ["Space info", "Organizer", "Rooms", "Notifications"]),
  main("in", "Inside space", 8, ["Rooms", "Voice", "Messages"]),
  // above
  at("keysF", "Keys not downloaded", 3, 130, "fail"),
  at("retryK", "Retry", 3, 60, "ui", -70, 110),
  at("joinF", "Invalid invite link", 6, 130, "fail"),
  at("retryP", "Retry pasting", 6, 60, "ui", -70, 120),
  // below
  at("login", "Log in", 1, 400, "ui"),
  at("backW", "Return to welcome", 0, 470, "ui", 40),
  at("userF", "Invalid username", 2, 420, "fail", 40),
  at("retryU", "Retry username", 2, 490, "ui"),
  at("addF", "Error", 5, 400, "fail"),
  at("qrF", "Invalid QR code", 6, 400, "fail", 30),
  at("retryQ", "Retry scanning", 6, 470, "ui", -40),
  at("dupF", "Space already joined", 7, 500, "fail"),
  at("roomN", "New room joined", 8, 500, "ui"),
  at("backH", "Return home", 5, 540, "ui"),
];
const L: Record<string, N> = Object.fromEntries(LIST.map((n) => [n.id, n]));
const B = (n: N) => n.y + n.h, CY = (n: N) => n.y + n.h / 2;

const HAPPY = ["wel", "sign", "prof", "keys", "home", "add", "join", "prev", "in"];
const chain: E[] = HAPPY.slice(1).map((id, k) => ({ d: hv(L[HAPPY[k]], L[id]), s: ["happy"] }));
const EDGES: E[] = [
  ...chain,
  // keys not downloaded → retry → back to keys
  { d: `M${cx(L.keys) + 20},${L.keys.y} V${B(L.keysF)}`, s: ["signup"] },
  { d: `M${L.keysF.x + 30},${L.keysF.y} V${B(L.retryK)}`, s: ["signup"] },
  { d: `M${L.retryK.x + 30},${B(L.retryK)} V${L.keys.y}`, s: ["signup"] },
  // returning user → log in → back to welcome
  { d: `M${cx(L.sign)},${B(L.sign)} V${L.login.y}`, s: ["signup"] },
  { d: `M${cx(L.login)},${B(L.login)} V${CY(L.backW)} H${R(L.backW)}`, s: ["signup"] },
  { d: `M${L.backW.x + 20},${L.backW.y} V${B(L.wel)}`, s: ["signup"] },
  // invalid username → retry → profile
  { d: `M${cx(L.prof) + 30},${B(L.prof)} V${L.userF.y}`, s: ["signup"] },
  { d: `M${cx(L.userF)},${B(L.userF)} V${CY(L.retryU)} H${R(L.retryU)}`, s: ["signup"] },
  { d: `M${L.retryU.x + 20},${L.retryU.y} V${B(L.prof)}`, s: ["signup"] },
  // invalid invite link → retry pasting → join
  { d: `M${cx(L.join) + 20},${L.join.y} V${B(L.joinF)}`, s: ["invite"] },
  { d: `M${L.joinF.x + 30},${L.joinF.y} V${B(L.retryP)}`, s: ["invite"] },
  { d: `M${L.retryP.x + 30},${B(L.retryP)} V${L.join.y}`, s: ["invite"] },
  // invalid QR → retry scanning
  { d: `M${cx(L.join) + 30},${B(L.join)} V${L.qrF.y}`, s: ["invite"] },
  { d: `M${cx(L.qrF)},${B(L.qrF)} V${CY(L.retryQ)} H${R(L.retryQ)}`, s: ["invite"] },
  { d: `M${L.retryQ.x + 20},${L.retryQ.y} V${B(L.join)}`, s: ["invite"] },
  // add-space error → return home
  { d: `M${cx(L.add)},${B(L.add)} V${L.addF.y}`, s: ["member"] },
  { d: `M${cx(L.addF)},${B(L.addF)} V${L.backH.y}`, s: ["member"] },
  { d: `M${L.backH.x},${CY(L.backH)} H${cx(L.home)} V${B(L.home)}`, s: ["member"] },
  // already joined → return home
  { d: `M${cx(L.prev)},${B(L.prev)} V${L.dupF.y}`, s: ["member"] },
  { d: `M${L.dupF.x},${CY(L.dupF)} H${R(L.backH) + 30} V${CY(L.backH)} H${R(L.backH)}`, s: ["member"] },
  // a new room joined from inside
  { d: `M${cx(L.in)},${B(L.in)} V${L.roomN.y}`, s: ["member"] },
];

export const FLOTILLA_FLOW: FlowData = {
  list: LIST, edges: EDGES, happy: HAPPY, w: 1400, h: 600,
  light: "#c4bcff", orange: "#5646d6", pickText: "#c9c0ff", lightText: "#1a1440",
  legend: ["Screen · chosen option outlined", "What the user sees next", "What went wrong"],
  scen: [
    { id: "happy", t: "Happy path", nodes: HAPPY, note: "Welcome → sign up → profile → keys → home → add space → join → preview → inside the space. Nine screens, one decision each." },
    { id: "signup", t: "Sign-up problems", nodes: ["wel", "sign", "prof", "keys", "keysF", "retryK", "login", "backW", "userF", "retryU"], note: "Keys not downloaded, an invalid username or a returning user: each loops back to the screen it came from, never to the start." },
    { id: "invite", t: "Bad invite", nodes: ["join", "joinF", "retryP", "qrF", "retryQ"], note: "An invalid link or a failed QR scan is caught on the join screen, with a retry right there." },
    { id: "member", t: "Errors & already joined", nodes: ["home", "add", "addF", "backH", "prev", "dupF", "in", "roomN"], note: "An add-space error or a space you're already in returns you home. Joining a new room from inside stays inside." },
  ],
};
