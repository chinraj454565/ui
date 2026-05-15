import path from "node:path";
import { fileURLToPath } from "node:url";
import bundleAnalyzer from "@next/bundle-analyzer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const standalone = process.env.BUILD_STANDALONE === "1";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(standalone && {
    output: "standalone",
  }),
  distDir: process.env.DIST_DIR || ".next",
  images: {
    remotePatterns: [
      {
        hostname: "medusa-public-images.s3.eu-west-1.amazonaws.com",
      },
      {
        hostname: "localhost",
      },
      {
        hostname: "www.sephora.com",
      },
      {
        hostname: "bb2-admin.ashwinsrivastava.com",
      },
      {
        hostname: "beautybarn.in",
      },
      {
        hostname: "bbskinai.ashwinsrivastava.com",
      },
      {
        hostname: "beautybarn-new.blr1.cdn.digitaloceanspaces.com",
      },
      {
        hostname: "eu2.contabostorage.com",
      },
      {
        hostname: "beautybarn.blr1.digitaloceanspaces.com",
      },
      {
        hostname: "bb-asset.blr1.cdn.digitaloceanspaces.com",
      },
    ],
  },
  headers: async () =>
    process.env.NODE_ENV === "development"
      ? []
      : [
          {
            source: "/_next/static/(.*)",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=31536000, immutable",
              },
            ],
          },
        ],
  productionBrowserSourceMaps: false,
  swcMinify: true,
  rewrites: async () => {
    if (process.env.NODE_ENV !== "development") return [];
    const backend = process.env.BACKEND_URL;
    if (!backend) return [];
    return [
      {
        source: "/api/v1/:path*",
        destination: `${backend}/:path*`,
      },
      {
        source: "/klaviyo/js/:klaviyoPublicKey",
        destination:
          "https://static.klaviyo.com/onsite/js/:klaviyoPublicKey/klaviyo.js",
      },
    ];
  },
  experimental: {
    ...(standalone && {
      outputFileTracingRoot: __dirname,
    }),
    optimizePackageImports: ["@mantine/core", "@mantine/hooks"],
    instrumentationHook: true,
    serverActions: {
      allowedOrigins: [
        process.env.NEXT_PUBLIC_BASE_URL || "",
        "mercury-uat.phonepe.com",
      ],
    },
  },
};

export default withBundleAnalyzer(nextConfig);
