/**
 * Script to add demo products via the Medusa Admin API.
 * Run: node seed-products.mjs
 */

const BACKEND_URL = "http://localhost:9000"

async function getAdminToken() {
  const res = await fetch(`${BACKEND_URL}/auth/user/emailpass`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@theaddict.store", password: "supersecret" }),
  })
  const data = await res.json()
  return data.token
}

async function adminFetch(path, options = {}, token) {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  })
  return res.json()
}

const PRODUCTS = [
  {
    title: "Classic Denim Jacket",
    handle: "classic-denim-jacket",
    description: "A timeless denim jacket crafted from premium selvedge fabric. Raw indigo wash with natural fading potential. Built to last a lifetime and tell your story through every crease and fade.",
    material: "100% Cotton Denim",
    weight: 850,
    status: "published",
    images: [
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/tee-black-front.png" },
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/tee-black-back.png" },
    ],
    options: [{ title: "Size", values: ["S", "M", "L", "XL"] }],
    variants: [
      { title: "S", sku: "DENIM-JKT-S", options: { Size: "S" }, prices: [{ amount: 4999, currency_code: "inr" }] },
      { title: "M", sku: "DENIM-JKT-M", options: { Size: "M" }, prices: [{ amount: 4999, currency_code: "inr" }] },
      { title: "L", sku: "DENIM-JKT-L", options: { Size: "L" }, prices: [{ amount: 4999, currency_code: "inr" }] },
      { title: "XL", sku: "DENIM-JKT-XL", options: { Size: "XL" }, prices: [{ amount: 4999, currency_code: "inr" }] },
    ],
  },
  {
    title: "Oversized Graphic Tee",
    handle: "oversized-graphic-tee",
    description: "Street-inspired oversized silhouette with bold screen-printed graphics. Made from heavyweight 250 GSM organic cotton. Drop shoulders and a relaxed boxy fit for that effortless cool.",
    material: "250 GSM Organic Cotton",
    weight: 350,
    status: "published",
    images: [
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/tee-white-front.png" },
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/tee-white-back.png" },
    ],
    options: [
      { title: "Size", values: ["S", "M", "L", "XL"] },
      { title: "Color", values: ["Black", "White"] },
    ],
    variants: [
      { title: "S / Black", sku: "GFX-TEE-S-BLK", options: { Size: "S", Color: "Black" }, prices: [{ amount: 1499, currency_code: "inr" }] },
      { title: "M / Black", sku: "GFX-TEE-M-BLK", options: { Size: "M", Color: "Black" }, prices: [{ amount: 1499, currency_code: "inr" }] },
      { title: "L / Black", sku: "GFX-TEE-L-BLK", options: { Size: "L", Color: "Black" }, prices: [{ amount: 1499, currency_code: "inr" }] },
      { title: "XL / Black", sku: "GFX-TEE-XL-BLK", options: { Size: "XL", Color: "Black" }, prices: [{ amount: 1499, currency_code: "inr" }] },
      { title: "S / White", sku: "GFX-TEE-S-WHT", options: { Size: "S", Color: "White" }, prices: [{ amount: 1499, currency_code: "inr" }] },
      { title: "M / White", sku: "GFX-TEE-M-WHT", options: { Size: "M", Color: "White" }, prices: [{ amount: 1499, currency_code: "inr" }] },
      { title: "L / White", sku: "GFX-TEE-L-WHT", options: { Size: "L", Color: "White" }, prices: [{ amount: 1499, currency_code: "inr" }] },
      { title: "XL / White", sku: "GFX-TEE-XL-WHT", options: { Size: "XL", Color: "White" }, prices: [{ amount: 1499, currency_code: "inr" }] },
    ],
  },
  {
    title: "Cargo Joggers",
    handle: "cargo-joggers",
    description: "Utilitarian cargo joggers with six-pocket construction. Elastic waistband and tapered leg for a modern streetwear silhouette. Garment-dyed for a worn-in vintage feel from day one.",
    material: "Cotton Twill",
    weight: 600,
    status: "published",
    images: [
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/sweatpants-gray-front.png" },
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/sweatpants-gray-back.png" },
    ],
    options: [{ title: "Size", values: ["S", "M", "L", "XL"] }],
    variants: [
      { title: "S", sku: "CARGO-JOG-S", options: { Size: "S" }, prices: [{ amount: 2999, currency_code: "inr" }] },
      { title: "M", sku: "CARGO-JOG-M", options: { Size: "M" }, prices: [{ amount: 2999, currency_code: "inr" }] },
      { title: "L", sku: "CARGO-JOG-L", options: { Size: "L" }, prices: [{ amount: 2999, currency_code: "inr" }] },
      { title: "XL", sku: "CARGO-JOG-XL", options: { Size: "XL" }, prices: [{ amount: 2999, currency_code: "inr" }] },
    ],
  },
  {
    title: "Heavyweight Hoodie",
    handle: "heavyweight-hoodie",
    description: "A premium heavyweight hoodie built for comfort and durability. 400 GSM brushed fleece interior with a kangaroo pocket. The perfect layering piece for every season.",
    material: "400 GSM French Terry",
    weight: 700,
    status: "published",
    images: [
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/sweatshirt-vintage-front.png" },
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/sweatshirt-vintage-back.png" },
    ],
    options: [{ title: "Size", values: ["S", "M", "L", "XL"] }],
    variants: [
      { title: "S", sku: "HW-HOOD-S", options: { Size: "S" }, prices: [{ amount: 3499, currency_code: "inr" }] },
      { title: "M", sku: "HW-HOOD-M", options: { Size: "M" }, prices: [{ amount: 3499, currency_code: "inr" }] },
      { title: "L", sku: "HW-HOOD-L", options: { Size: "L" }, prices: [{ amount: 3499, currency_code: "inr" }] },
      { title: "XL", sku: "HW-HOOD-XL", options: { Size: "XL" }, prices: [{ amount: 3499, currency_code: "inr" }] },
    ],
  },
  {
    title: "Acid Wash Shorts",
    handle: "acid-wash-shorts",
    description: "Vintage-inspired acid wash shorts with a distressed finish. Raw-cut hem and relaxed fit through the thigh. Each pair is uniquely washed — no two are exactly alike.",
    material: "100% Cotton",
    weight: 400,
    status: "published",
    images: [
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/shorts-vintage-front.png" },
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/shorts-vintage-back.png" },
    ],
    options: [{ title: "Size", values: ["S", "M", "L", "XL"] }],
    variants: [
      { title: "S", sku: "ACID-SHRT-S", options: { Size: "S" }, prices: [{ amount: 1999, currency_code: "inr" }] },
      { title: "M", sku: "ACID-SHRT-M", options: { Size: "M" }, prices: [{ amount: 1999, currency_code: "inr" }] },
      { title: "L", sku: "ACID-SHRT-L", options: { Size: "L" }, prices: [{ amount: 1999, currency_code: "inr" }] },
      { title: "XL", sku: "ACID-SHRT-XL", options: { Size: "XL" }, prices: [{ amount: 1999, currency_code: "inr" }] },
    ],
  },
  {
    title: "Minimal Polo Tee",
    handle: "minimal-polo-tee",
    description: "Clean-cut polo with a modern slim fit. Ribbed collar and cuffs with a two-button placket. Premium piqué cotton for breathability and structure that holds wash after wash.",
    material: "Piqué Cotton",
    weight: 300,
    status: "published",
    images: [
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/tee-black-front.png" },
      { url: "https://medusa-public-images.s3.eu-west-1.amazonaws.com/tee-black-back.png" },
    ],
    options: [
      { title: "Size", values: ["S", "M", "L", "XL"] },
      { title: "Color", values: ["Black", "White"] },
    ],
    variants: [
      { title: "S / Black", sku: "POLO-S-BLK", options: { Size: "S", Color: "Black" }, prices: [{ amount: 1799, currency_code: "inr" }] },
      { title: "M / Black", sku: "POLO-M-BLK", options: { Size: "M", Color: "Black" }, prices: [{ amount: 1799, currency_code: "inr" }] },
      { title: "L / Black", sku: "POLO-L-BLK", options: { Size: "L", Color: "Black" }, prices: [{ amount: 1799, currency_code: "inr" }] },
      { title: "XL / Black", sku: "POLO-XL-BLK", options: { Size: "XL", Color: "Black" }, prices: [{ amount: 1799, currency_code: "inr" }] },
      { title: "S / White", sku: "POLO-S-WHT", options: { Size: "S", Color: "White" }, prices: [{ amount: 1799, currency_code: "inr" }] },
      { title: "M / White", sku: "POLO-M-WHT", options: { Size: "M", Color: "White" }, prices: [{ amount: 1799, currency_code: "inr" }] },
      { title: "L / White", sku: "POLO-L-WHT", options: { Size: "L", Color: "White" }, prices: [{ amount: 1799, currency_code: "inr" }] },
      { title: "XL / White", sku: "POLO-XL-WHT", options: { Size: "XL", Color: "White" }, prices: [{ amount: 1799, currency_code: "inr" }] },
    ],
  },
]

async function main() {
  console.log("🔐 Authenticating with Medusa Admin...")
  let token
  try {
    token = await getAdminToken()
  } catch (err) {
    console.error("❌ Failed to authenticate. Is the backend running on port 9000?")
    console.error("   Make sure admin user exists: admin@medusa-test.com / supersecret")
    process.exit(1)
  }

  if (!token) {
    console.error("❌ No token received. Check admin credentials.")
    process.exit(1)
  }

  console.log("✅ Authenticated!\n")

  // Get sales channels
  const scData = await adminFetch("/admin/sales-channels", {}, token)
  const salesChannelId = scData.sales_channels?.[0]?.id
  console.log(`📦 Using sales channel: ${salesChannelId}\n`)

  for (const product of PRODUCTS) {
    console.log(`🛍  Creating: ${product.title}...`)
    try {
      const body = { ...product }
      if (salesChannelId) {
        body.sales_channels = [{ id: salesChannelId }]
      }
      const result = await adminFetch("/admin/products", { method: "POST", body: JSON.stringify(body) }, token)
      if (result.product) {
        console.log(`   ✅ Created: ${result.product.title} (${result.product.id})`)
      } else {
        console.log(`   ⚠️  Response:`, JSON.stringify(result).substring(0, 200))
      }
    } catch (err) {
      console.error(`   ❌ Error: ${err.message}`)
    }
  }

  console.log("\n🎉 Done seeding products!")
}

main()
