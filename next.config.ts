import type { NextConfig } from "next";

// Static export: the site has no server features, so it deploys as plain
// assets (Cloudflare Workers static assets, see wrangler.jsonc).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
