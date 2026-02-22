import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        // Optional: specify a pathname if needed, for pexels it's usually dynamic so we use a wildcard
        pathname: '**', 
      },
    ],
  },
};

module.exports = nextConfig;