import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

// Address of the backend, as seen from the visitor's browser. It is baked in at build time.
// To use another one, set NEXT_PUBLIC_API_URL in this folder's .env file or on the host.
const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://axcenn-backend.onrender.com').replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  turbopack: { root: here },
  env: { NEXT_PUBLIC_API_URL: API_URL },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' }
      ]
    }];
  },
  // Links to the old .html addresses keep working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(about|services|contact|privacy|terms|[a-z-]+-recruitment).html', destination: '/:page', permanent: true }
    ];
  }
};
