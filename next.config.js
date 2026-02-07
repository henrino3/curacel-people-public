/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'bcrypt'],
  },
  images: {
    domains: ['lh3.googleusercontent.com', 'avatars.slack-edge.com'],
  },
};

module.exports = nextConfig;
