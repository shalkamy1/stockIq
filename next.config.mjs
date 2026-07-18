/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

const nextConfig = {
  reactStrictMode: true,

  /**
   * Proxy /api/* and /ws requests to the FastAPI backend.
   * This avoids browser CORS pre-flight issues in development and lets
   * the Next.js dev server forward all agent calls transparently.
   */
  async rewrites() {
    return [
      // REST endpoints
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
      // WebSocket endpoint (also rewritten for ws:// connections)
      {
        source: "/ws",
        destination: `${BACKEND_URL}/api/ws`,
      },
    ];
  },
};

export default nextConfig;
