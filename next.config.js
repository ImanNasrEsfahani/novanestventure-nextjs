/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // output: "export",
  // distDir: 'out',
  // assetPrefix: process.env.NODE_ENV === 'production' ? 'https://landaholding.com' : '',
  images: {
    domains: [
      // 'res.cloudinary.com',
      // 'panel-back.landaholding.com',
      'localhost:8080',
      // 'panel.landaholding.com',
      'panel.novanestventure.com',
      // 'landaholding.com',
      'novanestventure.com',
      'localhost',
      // "landa-back.landaholding.com"
    ]
  }
};

module.exports = nextConfig;
