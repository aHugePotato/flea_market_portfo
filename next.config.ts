import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: [
    '192.168.*.*'
  ],
  images: {
    remotePatterns: [new URL(`${process.env.R2_URL}**`)],
  },
};

export default nextConfig;
