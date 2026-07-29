// next.config.ts
import { type NextConfig } from 'next';

/**
 * @type {NextConfig}
 */
const nextConfig: NextConfig = {
  // Enable the App Router (app directory) – default in Next 15
  reactStrictMode: true,

  // Allow loading images from any domain (adjust as needed)
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  // Experimental features can be added here if needed
  // e.g., output: 'standalone',
};

export default nextConfig;
