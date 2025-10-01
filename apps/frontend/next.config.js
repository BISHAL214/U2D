/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@fileshare/api-client', '@fileshare/shared-types', '@fileshare/shared-utils'],
}

module.exports = nextConfig
