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
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      }
    ],
  },
}

module.exports = nextConfig 