import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  transpilePackages: [
    "@shadergradient/react",
    "three",
    "three-stdlib",
    "camera-controls",
  ],
};

export default nextConfig;
