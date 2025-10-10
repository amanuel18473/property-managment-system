import type { NextConfig } from "next";

const API_HOST = process.env.NEXT_PUBLIC_API_BASE_HOST ?? "";
module.exports = {
  images: {
    domains: ["images.unsplash.com", "sobharealty.com"],
  },
};
const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: API_HOST,
        pathname: "/images/**",
      },
      
      {
        protocol: "http",
        hostname: API_HOST,
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: API_HOST,
        pathname: "/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
};

export default nextConfig;
