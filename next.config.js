module.exports = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false, // Evita erros com módulos específicos do Node.js
      };
    }
    return config;
  },
};
