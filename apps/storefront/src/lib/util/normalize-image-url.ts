/**
 * Normalizes image URLs from Medusa backend and external sources.
 * If a static image is uploaded to the local Medusa backend (e.g. http://localhost:9000/static/file.png),
 * this converts it to a same-origin relative path /static/file.png so that:
 * 1. It is proxied cleanly by the Next.js storefront on port 8000.
 * 2. Mobile devices, tablets, and LAN IP accesses don't fail trying to reach localhost on the client.
 * 3. Next.js image optimization / CORS blocks are completely eliminated.
 */
export function normalizeImageUrl(url?: string | null): string {
  if (!url) return ""
  if (url.includes("/static/")) {
    const parts = url.split("/static/")
    return `/static/${parts[1]}`
  }
  return url
}

export function isLocalOrRelative(url?: string | null): boolean {
  if (!url) return false
  return (
    url.startsWith("/") ||
    url.includes("localhost") ||
    url.includes("127.0.0.1")
  )
}
