import type { NextConfig } from "next";

/**
 * Next.js config для «Йога на крыше».
 *
 * Защитные HTTP-заголовки см. в async headers() ниже.
 * ВАЖНО: 'unsafe-eval' УБРАН из CSP (не нужен в продакшене).
 * 'unsafe-inline' оставлен ТОЛЬКО как dev-shortcut — в проде переведите
 * на nonce-based CSP через middleware.ts:
 *   const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
 *   res.headers.set("Content-Security-Policy", cspWithNonce(nonce));
 *   res.headers.set("x-nonce", nonce);
 */
const cspDirectives = [
  "default-src 'self'",
  "img-src 'self' data: blob: https://images.unsplash.com https://picsum.photos",
  "font-src 'self' data: https://fonts.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  // TODO nonce-based CSP для скриптов (см. middleware.ts в roadmap).
  "script-src 'self' 'unsafe-inline'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "connect-src 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: cspDirectives },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
