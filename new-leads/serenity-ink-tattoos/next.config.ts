import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // node_modules is a symlink to ../business-model/node_modules (business-model)
  // or ../../business-model/node_modules (new-leads/<slug>) — a shared install
  // across all cold-call sites. Turbopack refuses to resolve modules outside
  // its detected project root unless told the real root.
  turbopack: {
    root: path.join(__dirname, "..", ".."),
  },
};

export default nextConfig;

