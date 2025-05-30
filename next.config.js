/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'trustasset-com.onrender.com',
        pathname: '/images/**',
      },
      {
        protocol: 'http',
        hostname: 'trustasset-com.onrender.com',
        pathname: '/images/**',
      }
    ],
  },
}

module.exports = nextConfig 