import bundleAnalyzer from "@next/bundle-analyzer"

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})

/** @type {import('next').NextConfig} */
const nextConfig = {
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
    ],
  },
  headers: async () => [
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
    console.log('NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL);
    return [
      {
        source: "/api/v1/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4321'}/:path*`,
      },
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
      {
        source: "/ingest/decide",
        destination: "https://us.i.posthog.com/decide",
      },
      {
        source: "/klaviyo/js/:klaviyoPublicKey",
        destination:
          "https://static.klaviyo.com/onsite/js/:klaviyoPublicKey/klaviyo.js",
      },
    ]
  },
  experimental: {
    optimizePackageImports: ["@mantine/core", "@mantine/hooks"],
    instrumentationHook: true,
    serverActions: {
      allowedOrigins: [
        process.env.NEXT_PUBLIC_BASE_URL || "",
        "mercury-uat.phonepe.com",
      ],
    },
  },
}

export default withBundleAnalyzer(nextConfig)
