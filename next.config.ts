import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project. A stray package-lock.json in a
  // parent directory otherwise makes Next infer the wrong root.
  turbopack: {
    root: __dirname,
  },
  skipTrailingSlashRedirect: true,
  experimental: {
    viewTransition: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.17track.net" },
      { protocol: "https", hostname: "cdn.brandfetch.io" },
      { protocol: "https", hostname: "blog.parceler.com" },
      { protocol: "https", hostname: "secure.gravatar.com" },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      {
        source: "/tools/tracking-number-checker",
        destination: "/tools/tracking-number-format-detector",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/wp-content/:path*",
        destination: "https://blog.parceler.com/wp-content/:path*",
      },
      {
        source: "/wp-includes/:path*",
        destination: "https://blog.parceler.com/wp-includes/:path*",
      },
      {
        source: "/wp-admin/:path*",
        destination: "https://blog.parceler.com/wp-admin/:path*",
      },
    ];
  },
};

export default nextConfig;
