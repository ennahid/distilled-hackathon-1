import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project (a stray lockfile lives higher up).
  turbopack: {
    root: __dirname,
  },
  // Hide the floating dev overlay so the dev view matches the design.
  devIndicators: false,
};

export default nextConfig;
