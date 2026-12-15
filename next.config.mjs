/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    const moved = {
      'cx-connect': '/approach',
      domains: '/approach/services',
      kpi: '/approach/services#kpi',
      package: '/approach/services',
      discussion: '/approach/process',
      strengths: '/approach/how-we-work',
      'cx-ex': '/approach/how-we-work',
      'open-community': '/approach/how-we-work',
    }
    return [
      ...Object.entries(moved).map(([slug, destination]) => ({
        source: `/approach/${slug}`,
        destination,
        permanent: true,
      })),
      { source: '/purpose/open-community', destination: '/approach/how-we-work', permanent: true },
    ]
  },
}

export default nextConfig
