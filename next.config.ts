import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { agentUpgrade: "security" },
  poweredByHeader: false,
  images: { qualities: [90] },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.regnskapslosen.no" }],
        destination: "https://regnskapslosen.no/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "regnskapslosen.vercel.app" }],
        destination: "https://regnskapslosen.no/:path*",
        permanent: true,
      },
      { source: "/favicon.ico", destination: "/brand/mark.webp", permanent: false },
      { source: "/personvernerklaering", destination: "/personvern", permanent: true },
    ];
  },
};

export default nextConfig;
