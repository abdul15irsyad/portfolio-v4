const { withSentryConfig } = require('@sentry/nextjs/config');

// NEXT_PUBLIC_ENV is the canonical environment flag (also used by Sentry).
// APP_ENV is kept as a fallback for deployments that only set that one.
const appEnv = process.env.NEXT_PUBLIC_ENV ?? process.env.APP_ENV;
const isProduction = appEnv === 'production';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  ...(isProduction
    ? [
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains',
        },
      ]
    : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  env: {
    APP_ENV: process.env.APP_ENV,
  },
  reactStrictMode: true,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  images: {
    remotePatterns: isProduction
      ? [
          {
            protocol: 'https',
            hostname: 'irsyadabdul.my.id',
          },
        ]
      : [
          {
            protocol: 'http',
            hostname: 'localhost',
            port: '4000',
          },
        ],
  },
};

module.exports = withSentryConfig(nextConfig, {
  org: 'project-abdul',
  project: 'portfolio-v4',
  // Source maps are only uploaded when SENTRY_AUTH_TOKEN is set (e.g. in CI).
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: true,
  telemetry: false,
  hideSourceMaps: true,
});
