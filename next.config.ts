import type { NextConfig } from "next";

const PUBLIC_CACHE = [
  {
    key: "Cache-Control",
    value: "public, max-age=345600, stale-while-revalidate=604800",
  },
];

const IMMUTABLE_CACHE = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const nextConfig: NextConfig = {
  // a lockfile in the home folder would otherwise be picked as the workspace root
  turbopack: { root: __dirname },
  // lets the dev server answer when it's opened through an ngrok tunnel
  allowedDevOrigins: ["clique-prenatal-dizziness.ngrok-free.dev"],
  async redirects() {
    return [{ source: "/components", destination: "/", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:dir(logos|assets|fonts)/:path*",
        headers: PUBLIC_CACHE,
      },
      // rename a video when replacing it, browsers will never refetch the same url
      { source: "/componentdemos/:path*", headers: IMMUTABLE_CACHE },
    ];
  },
};

export default nextConfig;
