import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["127.0.0.1"],
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
