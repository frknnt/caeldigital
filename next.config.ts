import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  // Blog kapağı route'u fontları ve logoyu diskten okur; Vercel paketine dahil edilmeleri gerekir
  outputFileTracingIncludes: {
    "/blog-kapak/[slug]": ["./app/fonts/mazzard/MazzardH-SemiBold.otf", "./app/fonts/mazzard/MazzardH-Medium.otf", "./public/caeldigitallogok.png", "./public/caeldigitallogo-beyaz.png"],
  },
  experimental: {
    // CSS sayfaya gömülür; ayrı CSS dosyası ilk çizimi bekletmez
    inlineCss: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yaaqrjloztpinojkgrst.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
