/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },

  // Enable gzip compression on all responses
  compress: true,

  images: {
    // Allow next/image to optimize images from Supabase Storage CDN
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uhohpnnogcycwhzwwfxi.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "kenkitrader.com",
        port: "",
        pathname: "/upload/**",
      },
    ],
    // Produce WebP + AVIF by default (Next.js 14 default)
    formats: ["image/avif", "image/webp"],
  },

  // Strict headers for security and performance
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Preconnect to Supabase for faster image/API loads
          {
            key: "Link",
            value:
              '<https://uhohpnnogcycwhzwwfxi.supabase.co>; rel=preconnect',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
