import type { Metadata } from "next";
import { Presenter } from "@/components/Presenter";
export const metadata: Metadata = { title: "Presenter notes · Coin Up", robots: { index: false } };
export default function Page() { return <Presenter />; }
