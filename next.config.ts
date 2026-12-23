import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Real bottle photos (PNG/WebP cut-outs) get served as AVIF/WebP.
    // Placeholder SVGs are served as-is by next/image automatically.
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
