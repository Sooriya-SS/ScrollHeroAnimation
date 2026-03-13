/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed 'output: export' for Vercel deployment
  // Use standard Next.js build for Vercel
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
