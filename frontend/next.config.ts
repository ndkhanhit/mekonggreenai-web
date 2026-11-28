import type { NextConfig } from "next";

const apiBaseUrl = new URL(process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://127.0.0.1:8095");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{
      protocol: apiBaseUrl.protocol === "https:" ? "https" : "http",
      hostname: apiBaseUrl.hostname,
      port: apiBaseUrl.port,
      pathname: "/uploads/**",
    }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: "http://127.0.0.1:8095/api/v1/:path*",
      },
      {
        source: "/uploads/:path*",
        destination: "http://127.0.0.1:8095/uploads/:path*",
      },
    ];
  },
};

export default nextConfig;
