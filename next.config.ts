import type { NextConfig } from "next";
import path from "path";
import { realpathSync } from "node:fs";

// A linked worktree may share node_modules with its sibling checkout.
// Turbopack needs both real paths inside its filesystem root.
const modulesPath = realpathSync(path.join(__dirname, "node_modules"));
let workspaceRoot = __dirname;
while (path.relative(workspaceRoot, modulesPath).startsWith(`..${path.sep}`)) {
  workspaceRoot = path.dirname(workspaceRoot);
}

const nextConfig: NextConfig = {
  turbopack: {
    root: workspaceRoot,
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
