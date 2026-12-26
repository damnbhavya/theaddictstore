const checkEnvVariables = require("./check-env-variables")

checkEnvVariables()

/**
 * Medusa Cloud-related environment variables
 */
const S3_HOSTNAME = process.env.MEDUSA_CLOUD_S3_HOSTNAME
const S3_PATHNAME = process.env.MEDUSA_CLOUD_S3_PATHNAME

const BACKEND_URL = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"
let backendUrlParsed
try {
  backendUrlParsed = new URL(BACKEND_URL)
} catch (_) {}

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "192.168.1.7",
    "192.168.*",
    "192.168.*.*",
    "10.*",
    "172.*",
    "*.local",
    "*.ngrok-free.app",
    "*.trycloudflare.com",
  ],
  experimental: {
    serverActions: {
      allowedOrigins: [
        "localhost:8000",
        "localhost",
        "127.0.0.1:8000",
        "127.0.0.1",
        "192.168.1.7:8000",
        "192.168.1.7",
        "192.168.*:*",
        "192.168.*",
        "192.168.*.*:*",
        "192.168.*.*",
        "10.*:*",
        "10.*",
        "172.*:*",
        "172.*",
        "*.local:8000",
        "*.local",
        "*.ngrok-free.app",
        "*.trycloudflare.com",
      ],
    },
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  async rewrites() {
    return [
      {
        source: "/static/:path*",
        destination: `${BACKEND_URL}/static/:path*`,
      },
    ]
  },
  images: {
    qualities: [50, 75],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "9000",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "9000",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
      },
      {
        protocol: "https",
        hostname: "**",
      },
      ...(backendUrlParsed
        ? [
            {
              protocol: backendUrlParsed.protocol.replace(":", ""),
              hostname: backendUrlParsed.hostname,
              port: backendUrlParsed.port || undefined,
            },
          ]
        : []),
      ...(S3_HOSTNAME && S3_PATHNAME
        ? [
            {
              protocol: "https",
              hostname: S3_HOSTNAME,
              pathname: S3_PATHNAME,
            },
          ]
        : []),
    ],
  },
}

module.exports = nextConfig
