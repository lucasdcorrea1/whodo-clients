/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Verifique se o caminho existe na sua versão do Next.js
    incrementalCacheHandlerPath: 'next/dist/server/lib/incremental-cache',
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
