
/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: false,

  allowedDevOrigins: ['10.234.237.12'],

  webpack: (config) => {
    config.resolve.alias = { ...config.resolve.alias, sharp$: false, 'onnxruntime-node$': false };
    return config;
  },
};
