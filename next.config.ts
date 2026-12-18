import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GENKI LABOスクール HeroEgg校：public/school/genki-labo/index.html（単体HTML）をこのURLで配信する
  async rewrites() {
    return [{ source: "/school/genki-labo", destination: "/school/genki-labo/index.html" }];
  },
  images: {
    remotePatterns: [
      // microCMS にアップロードした画像（アイキャッチ等）を next/image で表示するため
      {
        protocol: "https",
        hostname: "images.microcms-assets.io",
      },
    ],
  },
};

export default nextConfig;
