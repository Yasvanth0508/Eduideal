import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows dev server cross-site requests via Cloudflare Tunnels (e.g. *.trycloudflare.com)
  allowedDevOrigins: [
    "*.trycloudflare.com",
  ],
  experimental: {
    // Limits concurrent build worker threads to prevent out-of-memory crashes on memory-constrained systems
    cpus: 2,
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
