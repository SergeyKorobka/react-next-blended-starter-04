import type { NextConfig } from "next";

// Задача 2. Дозвольте зображення з бекенду: images.remotePatterns з протоколом,
// хостом і портом з process.env.API_URL.
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
