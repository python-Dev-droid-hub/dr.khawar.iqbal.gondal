/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for lean Docker / VPS deploys (`node server.js` from .next/standalone)
  output: "standalone",
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
