import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  // Allow opening the dev server from another device on your LAN (see Next.js warning).
  allowedDevOrigins: ["10.0.0.30"],
};

export default nextConfig;
