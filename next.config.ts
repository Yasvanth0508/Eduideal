import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // The labs run in a sandbox with an opaque origin; only their public files allow CORS.
  async headers() {
    return [{ source: '/kinetics/:asset*', headers: [{key: 'Access-Control-Allow-Origin', value: '*'}] }];
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Allows dev server cross-site requests via Cloudflare Tunnels (e.g. *.trycloudflare.com)
  allowedDevOrigins: [
    "*.trycloudflare.com",
  ],
  experimental: {
    // Limits concurrent build worker threads to prevent out-of-memory crashes on memory-constrained systems
    cpus: 2,
    optimizePackageImports: ["lucide-react", "motion", "echarts", "three"],
    // Allows Server Actions (form submissions/login) to bypass CSRF origin check behind Cloudflare Tunnel or reverse proxies
    serverActions: {
      allowedOrigins: [
        "*.trycloudflare.com",
        "*.vercel.app",
        "localhost:3000",
      ],
    },
  },
};

export default nextConfig;
