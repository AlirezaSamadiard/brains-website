import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Performance: enable compression for smaller payloads
  compress: true,
  // Performance: allow image optimization for external CDN images (dock icons)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.21st.dev",
      },
    ],
  },
  // Performance: poweredByHeader off reduces response size slightly
  poweredByHeader: false,
};

export default nextConfig;
