import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import WishlistModuleService from "../../../modules/wishlist/service"
import { WISHLIST_MODULE } from "../../../modules/wishlist"
import { createWishlistItemWorkflow } from "../../../workflows/wishlist"

/**
 * GET /store/wishlist?customer_id=xxx
 * Lists all wishlist items for a customer.
 */
export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  const wishlistService: WishlistModuleService = req.scope.resolve(WISHLIST_MODULE)

  const customerId = req.query.customer_id as string

  if (!customerId) {
    res.status(400).json({ message: "customer_id query parameter is required" })
    return
  }

  const items = await wishlistService.listWishlistItems(
    { customer_id: customerId },
    { order: { created_at: "DESC" } }
  )

  res.json({ wishlist_items: items, count: items.length })
}

/**
 * POST /store/wishlist
 * Adds a product to the customer's wishlist.
 */
export async function POST(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  const wishlistService: WishlistModuleService = req.scope.resolve(WISHLIST_MODULE)

  const { customer_id, product_id, variant_id } = req.body as {
    customer_id: string
    product_id: string
    variant_id?: string
  }

  if (!customer_id || !product_id) {
    res.status(400).json({ message: "customer_id and product_id are required" })
    return
  }

  // Check if already in wishlist
  const existing = await wishlistService.listWishlistItems({
    customer_id,
    product_id,
  })

  if (existing.length > 0) {
    res.json({ wishlist_item: existing[0], already_exists: true })
    return
  }

  const { result: item } = await createWishlistItemWorkflow(req.scope).run({
    input: {
      customer_id,
      product_id,
      variant_id: variant_id || null,
    },
  })

  res.status(201).json({ wishlist_item: item })
}
