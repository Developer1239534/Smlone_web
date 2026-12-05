import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 95, 100],
  },
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/programs', destination: '/#programs', permanent: false },
      { source: '/programs/:slug', destination: '/#programs', permanent: false },
      { source: '/branches', destination: '/#branches', permanent: false },
      { source: '/branches/:slug', destination: '/#branches', permanent: false },
      { source: '/faq', destination: '/#faq', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
