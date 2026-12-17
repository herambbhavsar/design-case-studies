import type { Metadata } from "next";
import { FlotillaPresent } from "@/components/flotilla/deck";
export const metadata: Metadata = { title: "Present · Flotilla" };
export default function Page() { return <FlotillaPresent />; }
