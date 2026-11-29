import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    inlineCss: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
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
  async redirects() {
    return [
      { source: "/categories", destination: "/topics", permanent: true },
      {
        source: "/categories/ai-and-creation",
        destination: "/topics/ai-videos",
        permanent: true,
      },
      {
        source: "/categories/remote-work",
        destination: "/topics/remote-work",
        permanent: true,
      },
      {
        source: "/categories/automation",
        destination: "/topics/automation",
        permanent: true,
      },
      {
        source: "/categories/digital-skills",
        destination: "/topics/freelancing",
        permanent: true,
      },
      {
        source: "/categories/tools-and-resources",
        destination: "/topics/ai-videos",
        permanent: true,
      },
      {
        source: "/categories/money-and-opportunities",
        destination: "/topics/payments",
        permanent: true,
      },
      {
        source: "/categories/:slug",
        destination: "/topics",
        permanent: true,
      },
      { source: "/playbook", destination: "/start-here", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/insights/:slug.md",
        destination: "/insights/:slug/md",
      },
    ];
  },
};

export default nextConfig;
