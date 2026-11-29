/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV === 'development';
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://xyqo-home.onrender.com';
const apiOrigin = new URL(apiUrl).origin;

// Next.js injecte des scripts et des styles inline (hydratation, next/font, JSON-LD) :
// 'unsafe-inline' reste nécessaire sans nonce. 'unsafe-eval' et ws: ne servent qu'au serveur de dev (HMR).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  `connect-src 'self' ${apiOrigin}${isDev ? ' ws: wss:' : ''}`,
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: apiUrl,
  },
  eslint: {
    dirs: ['app', 'components', 'content', 'lib', 'tests'],
  },
  async headers() {
    const rules = [{ source: '/:path*', headers: securityHeaders }];
    if (isDev) {
      // CORS pour le développement local uniquement.
      rules.push({
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      });
    }
    return rules;
  },
};

module.exports = nextConfig;
