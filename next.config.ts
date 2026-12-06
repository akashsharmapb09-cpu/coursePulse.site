import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(__dirname),
  // PDFKit reads its standard-font AFM metrics from disk at runtime. Keep the
  // package external so its __dirname resolves inside node_modules, then
  // explicitly include those dynamically-read assets in this route's trace.
  serverExternalPackages: ['pdfkit'],
  outputFileTracingIncludes: {
    '/api/exports/[format]': ['./node_modules/pdfkit/lib/font/data/*.afm'],
  },
  experimental: { optimizePackageImports: ['lucide-react'] },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        // X-XSS-Protection is obsolete; explicitly disable the legacy filter.
        // The nonce-based CSP is the active XSS mitigation for modern browsers.
        { key: 'X-XSS-Protection', value: '0' }
      ]
    }];
  }
};
export default nextConfig;
