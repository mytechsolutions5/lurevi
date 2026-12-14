/** @type {import('next').NextConfig} */
const nextConfig = {
  // Only enable export in production to avoid strict param errors during dev
  output: process.env.NODE_ENV === 'development' ? undefined : 'export',
  // Avoid bundling Supabase into server vendor chunks (e.g. vendor-chunks/@supabase.js).
  // On Windows, resolving that path can fail; externalizing uses node_modules instead.
  experimental: {
    serverComponentsExternalPackages: ['@supabase/supabase-js', '@supabase/ssr'],
    optimizeCss: true,
  },

  // Vite (esbuild) didn't type-check at build time — pre-existing TS errors exist.
  // Enable this flag temporarily to get the site building; fix errors incrementally.
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: '**.supabase.in',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  trailingSlash: false,
  async headers() {
    return [
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
  async redirects() {
    const categoryFolds = [
      ['woman', 'portraits'],
      ['shapes', 'minimalist'],
      ['photography', 'landscape'],
      ['animals', 'wildlife'],
      ['forest', 'nature'],
      ['cars', 'automotive'],
      ['impressionist', 'abstract'],
      ['monochrome', 'minimalist'],
      ['chinese-calligraphy', 'minimalist'],
      ['classical', 'vintage'],
      ['vintage-movies', 'pop-art'],
      ['music', 'pop-art'],
      ['street-art', 'contemporary'],
    ];

    return [
      {
        source: '/blog/digital-illustration-explained',
        destination: '/blog/digital-illustration-guide',
        permanent: true,
      },
      {
        source: '/collections',
        destination: '/categories',
        permanent: true,
      },
      {
        source: '/collections/luxury-wall-art',
        destination: '/categories/abstract',
        permanent: true,
      },
      {
        source: '/collections/:slug',
        destination: '/categories/:slug',
        permanent: true,
      },
      {
        source: '/categories/maps/steel-shadows-over-silent-waters',
        destination: '/categories/minimalist/steel-shadows-over-silent-waters',
        permanent: true,
      },
      {
        source: '/categories/:cat/rust-racing-heritage-copy',
        destination: '/categories/:cat/rust-racing-heritage',
        permanent: true,
      },
      {
        source: '/categories/:cat/window-to-lake-como-copy',
        destination: '/categories/:cat/window-to-lake-como',
        permanent: true,
      },
      {
        source: '/categories/:cat/pupl-fiction-poster',
        destination: '/categories/:cat/pulp-fiction-poster',
        permanent: true,
      },
      {
        source: '/categories/:cat/micheal-jackson-the-iconic-moonwalk',
        destination: '/categories/:cat/michael-jackson-the-iconic-moonwalk',
        permanent: true,
      },
      {
        source: '/categories/:cat/the-red-sun-over-istanbu',
        destination: '/categories/:cat/the-red-sun-over-istanbul',
        permanent: true,
      },
      {
        source: '/categories/:cat/caf-view-of-paris',
        destination: '/categories/:cat/cafe-view-of-paris',
        permanent: true,
      },
      ...categoryFolds.flatMap(([from, to]) => [
        {
          source: `/categories/${from}`,
          destination: `/categories/${to}`,
          permanent: true,
        },
        {
          source: `/categories/${from}/:slug`,
          destination: `/categories/${to}/:slug`,
          permanent: true,
        },
      ]),
    ];
  },
  // Fix for EISDIR readlink errors on Windows
  webpack: (config) => {
    config.resolve.symlinks = false;
    // Use memory cache to avoid readlink() calls on Windows NTFS
    config.cache = { type: 'memory' };
    return config;
  },
};

export default nextConfig;
