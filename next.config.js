/** @type {import('next').NextConfig} */
// const withPWA = require('next-pwa')({
//   dest: 'public', // Diretório onde o Service Worker será salvo
//   register: true, // Registra automaticamente o Service Worker
//   skipWaiting: true, // Atualiza o SW assim que detecta uma nova versão
// });

const nextConfig = {
  output: "standalone",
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
