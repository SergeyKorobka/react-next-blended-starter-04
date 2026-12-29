import type { NextConfig } from "next";

// Задача 2. Дозвольте зображення з адреси process.env.IMAGES_URL: images.remotePatterns.
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
