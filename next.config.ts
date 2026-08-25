import type { NextConfig } from "next";

// Origins allowed to call the ISN proxy routes cross-origin.
// The web app is same-origin and never needs these; only the Capacitor iOS
// shell does, because it serves the UI from capacitor://localhost.
const NATIVE_ORIGINS = ["capacitor://localhost", "ionic://localhost"];

const corsHeaders = (origin: string) => ({
  source: "/api/:path*",
  has: [{ type: "header" as const, key: "origin", value: origin }],
  headers: [
    { key: "Access-Control-Allow-Origin", value: origin },
    { key: "Access-Control-Allow-Methods", value: "GET,POST,OPTIONS" },
    { key: "Access-Control-Allow-Headers", value: "Content-Type" },
    { key: "Access-Control-Max-Age", value: "86400" },
    { key: "Vary", value: "Origin" },
  ],
});

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      ...NATIVE_ORIGINS.map(corsHeaders),
    ];
  },
};

export default nextConfig;
