import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { defaultLocale, locales } from "./src/i18n/locales";

const withMDX = createMDX();
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Partial Prerendering: each page is prerendered to a static shell, and data
  // is cached where it is read, with `"use cache"` and `cacheLife`. Every page
  // of this site is static (`ensureStatic` in `app/[locale]/(home)/layout.tsx`).
  cacheComponents: true,
  // A `<Link>` prefetches one App Shell per route, shared by every link to it.
  partialPrefetching: true,
  async redirects() {
    return [
      // The site had a docs section. Each project's docs now live on its own site.
      { source: "/docs", destination: "/projects", permanent: true },
      { source: "/docs/:path*", destination: "/projects", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Framing is same-origin only: `frame-ancestors` for browsers that
          // read CSP, `X-Frame-Options` for the rest. No script CSP: it would
          // need a nonce for Next's inline scripts, which no static page has.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          // HTTPS only, for two years. Not in development, which is HTTP.
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Strict-Transport-Security", value: "max-age=63072000" }]
            : []),
        ],
      },
    ];
  },
  async rewrites() {
    // `.md` URLs and languages are routed by `src/proxy.ts`.
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/favicon.ico", destination: "/icon.png" },
        // `app/[locale]/layout.tsx` is the root layout, so every URL renders
        // in a language. A path the proxy skips (it has a file extension,
        // such as `/missing.png`) and no file answers would reach `[locale]`
        // with a first segment that is not a language; it gets the default
        // language's 404 page instead. Runs after `public/`, before `[locale]`.
        {
          source: `/:first((?!(?:${[...locales, "_next"].join("|")})(?:/|$))[^/]+)/:rest*`,
          destination: `/${defaultLocale}/:first/:rest*`,
        },
      ],
      fallback: [],
    };
  },
  serverExternalPackages: ["@takumi-rs/core"],
};

export default withNextIntl(withMDX(config));
