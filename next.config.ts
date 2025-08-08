import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ソースマップを無効化（開発環境でも）
  productionBrowserSourceMaps: false,
  
  // console.logを開発環境でも削除
  compiler: {
    removeConsole: true,
  },
  
  // 開発サーバーのログを最小限に
  logging: {
    fetches: {
      fullUrl: false,
    },
  },
  
  // 開発環境でのデバッグ情報を抑制
  experimental: {
    optimizePackageImports: ['@sanity/client'],
  },
};

export default nextConfig;
