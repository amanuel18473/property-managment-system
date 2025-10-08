import type { NextConfig } from "next";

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
        hostname: "process.env.NEXT_PUBLIC_API_BASE_HOST!",
        pathname: "/images/**",
      },
      {
        protocol: "http",
        hostname: "process.env.NEXT_PUBLIC_API_BASE_HOST!",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb", // or whatever limit you need
    },
  },
};

export default nextConfig;
