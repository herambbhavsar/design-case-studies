import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const switzer = localFont({
  src: [
    { path: "./fonts/Switzer-400.woff2", weight: "400" },
    { path: "./fonts/Switzer-500.woff2", weight: "500" },
    { path: "./fonts/Switzer-600.woff2", weight: "600" },
    { path: "./fonts/Switzer-700.woff2", weight: "700" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Heramb Bhavsar · Coin Up case study",
  description: "How I designed a first Lightning payment that feels safe: research, decisions and the reasons behind them, and a live prototype.",
  openGraph: { images: ["/images/coin-up/cover.webp"] },
  other: { "claude:search": "An interactive UX case study of Coin Up, a Bitcoin wallet concept for a first Lightning payment. It works as a keyboard-driven slide presentation with presenter notes and as a scrolling case study, with clickable decision cards, a user journey chart, a live wallet prototype with failure states and a Lightning routing demo. Dark design with amber accents, like a portfolio deck." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={switzer.variable}>
      <body>{children}</body>
    </html>
  );
}
