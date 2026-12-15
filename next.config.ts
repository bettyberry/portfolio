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

  async headers() {
    return [
      {
        source: '/Betelhem_Tekle_CV.pdf',
        headers: [
          {
            key: 'Content-Disposition',
            value: 'attachment; filename="Betelhem_Tekle_CV.pdf"',
          },
          {
            key: 'Content-Type',
            value: 'application/pdf',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: '/resume.pdf',
        destination: '/Betelhem_Tekle_CV.pdf',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
