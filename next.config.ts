import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https", // 必须是 https（Vercel Blob 仅支持 HTTPS）
        hostname: "**.public.blob.vercel-storage.com", // 匹配所有 Vercel Blob 子域名
        port: "", // 留空（默认 443）
        pathname: "/**", // 匹配该域名下的所有路径
      },
    ]
  },
};

export default nextConfig;
