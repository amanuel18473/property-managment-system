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
        hostname: "trustasset-com.onrender.com",
        pathname: "/images/**",
      },
      {
        protocol: "http",
        hostname: "trustasset-com.onrender.com",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
    domains: [
      process.env.NEXT_PUBLIC_API_BASE_HOST!,
      "https://res.cloudinary.com",
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb", // or whatever limit you need
    },
  },
};

export default nextConfig;
