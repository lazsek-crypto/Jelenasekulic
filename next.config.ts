import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // EN and ME have separate root layouts, so the 404 page lives in global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
