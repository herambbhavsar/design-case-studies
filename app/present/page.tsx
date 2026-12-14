import type { Metadata } from "next";
import { Deck } from "@/components/Deck";
export const metadata: Metadata = { title: "Present · Coin Up" };
export default function Page() { return <Deck />; }
