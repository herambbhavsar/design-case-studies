import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import Prep from "@/app/prep/page";
import { Deck } from "@/components/Deck";
import { ReadView } from "@/components/ReadView";
import { Home } from "@/components/Home";
import { FlotillaView } from "@/components/FlotillaView";

type View = "/" | "/coin-up" | "/flotilla" | "/present" | "/case-study" | "/prep";
function App() {
  const [v, setV] = useState<View>("/");
  useEffect(() => {
    const on = (e: Event) => { setV((e as CustomEvent).detail as View); history.replaceState(null, "", location.pathname); window.scrollTo(0, 0); };
    window.addEventListener("nav", on);
    return () => window.removeEventListener("nav", on);
  }, []);
  if (v === "/present") return <Deck />;
  if (v === "/case-study" || v === "/coin-up") return <ReadView />;
  if (v === "/flotilla") return <FlotillaView />;
  if (v === "/prep") return <Prep />;
  return <Home />;
}
createRoot(document.getElementById("root")!).render(<App />);
