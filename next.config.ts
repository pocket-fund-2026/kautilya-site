import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typescript: {
    // SplashCursor.tsx uses legacy JS patterns (function constructors with `this`)
    // that are intentionally @ts-nocheck'd
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  transpilePackages: ['three'],
  async headers() {
    // Year-long `immutable` caching is only safe for production builds, where script/style file names are fingerprinted.
    // In `next dev` the chunk names stay the same when you edit code, so the browser would keep serving stale JS
    // (hydration errors, old UI). Cache rules therefore apply only in production.
    const isProd = process.env.NODE_ENV === 'production';
    const immutableCacheRules = isProd
      ? [
          {
            source: '/images/(.*)',
            headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
          },
          {
            source: '/(.*)\\.(ico|svg|png|jpg|jpeg|gif|webp|avif|woff|woff2|ttf|eot|otf)',
            headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
          },
          {
            source: '/(.*)\\.(js|css)',
            headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
          },
        ]
      : [];
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options',      value: 'nosniff' },
          { key: 'X-Frame-Options',              value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection',             value: '1; mode=block' },
          { key: 'Referrer-Policy',              value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',           value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
          { key: 'Strict-Transport-Security',    value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-DNS-Prefetch-Control',       value: 'on' },
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
        ],
      },
      ...immutableCacheRules,
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=3600' },
          { key: 'Content-Type',  value: 'application/xml; charset=utf-8' },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, s-maxage=86400' },
        ],
      },
    ];
  },
  // /blog/<slug>.md serves the same Markdown as `Accept: text/markdown` on /blog/<slug> (see app/md-render).
  async rewrites() {
    return [
      { source: '/blog/:slug([a-z0-9-]+).md', destination: '/md-render/blog/:slug' },
      // Google Ads landing page: a static file so it has no site nav or popups.
      { source: '/sell-your-business', destination: '/sell-your-business.html' },
    ];
  },
  async redirects() {
    return [
      { source: '/sell-your-business.html', destination: '/sell-your-business', permanent: true },
      // Ad clicks that land on the homepage go to the seller page (Google adds one of these tags; query is kept).
      // Delete these three if a campaign for buyers should use the homepage.
      ...['gclid', 'gbraid', 'wbraid'].map((key) => ({
        source: '/', has: [{ type: 'query' as const, key }], destination: '/sell-your-business', permanent: false,
      })),
      { source: '/newsletter/how-to-buy-a-business-with-no-money-down', destination: '/blog/how-to-buy-a-business-with-no-money-down', permanent: true },
      // Domain redirects (apex/old hosts to www.kautilya-pe.com) are handled in Vercel project settings.
      // Careers moved off-domain to the hiring funnel (hirepeanalyst.com).
      // Temporary (307) on purpose: the JobPosting structured data and ~60 careers
      // keywords still live in app/careers/ and are NOT yet ported to hirepeanalyst.
      // Flip `permanent: true` once that page carries its own JobPosting schema.
      { source: '/careers', destination: 'https://hirepeanalyst.com/', permanent: false },
      { source: '/blog/jsw-energy-ksk-mahanadi-acquisition-creditors-kept-26-percent', destination: '/newsletter/jsw-energy-ksk-mahanadi-acquisition-creditors-kept-26-percent', permanent: true },
      // Consolidated duplicate buy-side guide (cannibalized the newer one for the same queries).
      { source: '/blog/what-is-buy-side-ma-advisory', destination: '/blog/buy-side-m-a-advisory-what-it-is-and-how-it-works', permanent: true },
      { source: '/blog/pharma-business-valuation-india-jb-chemicals', destination: '/newsletter/torrent-jb-chemicals-pharma-valuation', permanent: true },
      // Old/mistyped URLs Google still has indexed or discovered (they 404ed). Each goes to the closest live page.
      { source: '/newsletter/chryscapital-chryscapital-novartis-india-acquisition-explained', destination: '/newsletter/chryscapital-novartis-india-acquisition-explained', permanent: true },
      { source: '/stories/2023-review', destination: '/stories/review', permanent: true },
      { source: '/stories/off-market-acquisition-targets', destination: '/stories/borderless', permanent: true },
      { source: '/story-borderless', destination: '/stories/borderless', permanent: true },
      { source: '/story-dino-games', destination: '/stories/dino-games', permanent: true },
      { source: '/story-runify', destination: '/stories/runify', permanent: true },
      { source: '/story-edition-zero', destination: '/stories/edition-zero', permanent: true },
      { source: '/story-pocket-fund', destination: '/stories/pocket-fund', permanent: true },
      { source: '/story-college-startups', destination: '/stories/college-startups', permanent: true },
      { source: '/story-pocket-deals', destination: '/stories/pocket-deals', permanent: true },
      { source: '/story-deal-sourcing', destination: '/stories/deal-sourcing', permanent: true },
      { source: '/story-diamonds', destination: '/stories/diamonds', permanent: true },
      { source: '/story-search-funds', destination: '/stories/search-funds', permanent: true },
      { source: '/story-200k-deals', destination: '/stories/200k-deals', permanent: true },
      { source: '/story-smartprompt', destination: '/stories/smartprompt', permanent: true },
      { source: '/story-inspire3', destination: '/stories/inspire3', permanent: true },
    ];
  },
};

export default nextConfig;
