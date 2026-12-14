"use client";
// Preview-only stand-in for next/link: switches views inside the single page.
export default function Link({ href, children, ...rest }: { href: string; children: React.ReactNode; [k: string]: unknown }) {
  return (
    <a href={"#" + href.replace(/^\//, "")} {...rest}
      onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("nav", { detail: href })); }}>
      {children}
    </a>
  );
}
