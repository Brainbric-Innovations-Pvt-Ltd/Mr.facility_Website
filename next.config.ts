import type { NextConfig } from "next";

// const nextConfig: NextConfig = {};

// Owner, 2 Dec: security headers on every page of the public website (the site stays indexable by search
// engines; AI training is refused with noai / noimageai)
const SECURITY_HEADERS = [
  { key: "X-Robots-Tag", value: "noai, noimageai" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // VPS deployment: `next build` emits .next/standalone (a minimal server.js + traced node_modules)
  // that the Dockerfile copies into a small runtime image.
  output: "standalone",
  poweredByHeader: false, // no "X-Powered-By: Next.js"
  productionBrowserSourceMaps: false, // no readable source code in the browser
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
