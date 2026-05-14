/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client"],
  },
  images: {
    domains: ["images.unsplash.com", "lh3.googleusercontent.com", "github.com"],
  }
};

export default nextConfig;
