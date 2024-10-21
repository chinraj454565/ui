/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				hostname: 'medusa-public-images.s3.eu-west-1.amazonaws.com',
			},
			{
				hostname: 'localhost',
			},
			{
				hostname: 'www.sephora.com',
			},
			{
				hostname: 'bb2-admin.ashwinsrivastava.com',
			},
			{
				hostname: 'beautybarn.in',
			},
		],
	},
	rewrites: async () => {
		return [
			{
				source: '/api/v1/:path*',
				destination: `${process.env.NEXT_PUBLIC_API_URL}/:path*`,
			},
		];
	},
	experimental: {
		instrumentationHook: true,
	}
};

export default nextConfig;
