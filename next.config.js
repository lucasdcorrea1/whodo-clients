/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    incrementalCacheHandlerPath: 'next/dist/server/incremental-cache',
  },
  webpack: (config, { isServer }) => {
    // Configurações específicas para evitar problemas no lado do cliente
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false, // Evita erros ao usar o módulo 'fs' do Node.js no cliente
      };
    }

    // Retorna a configuração final ajustada
    return config;
  },
};

module.exports = nextConfig;
