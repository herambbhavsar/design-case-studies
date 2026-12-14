import type { NextConfig } from "next";
// STATIC_EXPORT=1 builds a plain static copy (used for the preview link); Vercel builds normally.
const nextConfig: NextConfig = process.env.STATIC_EXPORT ? { output: "export", trailingSlash: true } : {};
export default nextConfig;
