import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "www.tailift-usa.com" },
      { protocol: "https", hostname: "www.jlg.com" },
      { protocol: "https", hostname: "dam.jlg.com" },
      { protocol: "https", hostname: "tym-infocaster.euwest01.umbraco.io" },
    ],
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
