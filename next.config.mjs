/** @type {import('next').NextConfig} */
const nextConfig = {
  // URLs end in "/" (e.g. /about/), matching the canonicals and sitemap.
  trailingSlash: true,
  experimental: {
    agentFeedback: true,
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
