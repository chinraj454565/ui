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
    loader: "custom",
    loaderFile: "./src/libs/imageLoader.ts",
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
    qualities: [50, 70, 75, 100],
  },
  
  productionBrowserSourceMaps: false,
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
    serverActions: {
      allowedOrigins: [
        process.env.NEXT_PUBLIC_BASE_URL || "",
        "mercury-uat.phonepe.com",
      ],
    },
    ...(standalone && {
      outputFileTracingRoot: __dirname,
    }),
    optimizePackageImports: ["@mantine/core", "@mantine/hooks"],
  },
};

export default withBundleAnalyzer(nextConfig);
