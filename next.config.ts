import type { NextConfig } from "next";

const longLivedAssetCache = [
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      { source: "/bekgron/:path*", headers: longLivedAssetCache },
      { source: "/characters/:path*", headers: longLivedAssetCache },
      { source: "/transisi/:path*", headers: longLivedAssetCache },
      { source: "/bayangan.svg", headers: longLivedAssetCache },
      { source: "/font.otf", headers: longLivedAssetCache },
    ];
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
