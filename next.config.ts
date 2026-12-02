import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Other lockfiles above this worktree would otherwise be picked as the root.
  turbopack: { root: import.meta.dirname },
};

export default config;
