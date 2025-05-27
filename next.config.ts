import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: [
      process.env.NEXT_PUBLIC_API_MACHINERY!,
      process.env.NEXT_PUBLIC_API_BASE_URL!,
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb", // or whatever limit you need
    },
  },
};

export default nextConfig;
