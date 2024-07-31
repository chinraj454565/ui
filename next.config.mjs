/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [{
            hostname: "medusa-public-images.s3.eu-west-1.amazonaws.com"
        }, {
            hostname: "localhost"
        }, {
            hostname: "www.sephora.com"
        }]
    }
};

export default nextConfig;
