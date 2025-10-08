/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ["cdn.imagin.studio"]
    },
    // Suppress hydration warnings from browser extensions
    webpack: (config, { isServer }) => {
        if (!isServer) {
            config.resolve.fallback = {
                ...config.resolve.fallback,
                fs: false,
            };
        }
        return config;
    },
    // This will help with the bis_skin_checked warning
    reactStrictMode: true,
}

module.exports = nextConfig