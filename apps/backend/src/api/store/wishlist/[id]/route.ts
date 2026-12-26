import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { deleteWishlistItemWorkflow } from "../../../../workflows/wishlist"

/**
 * DELETE /store/wishlist/:id
 * Removes an item from the wishlist.
 */
export async function DELETE(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  const { id } = req.params

  if (!id) {
    res.status(400).json({ message: "Wishlist item id is required" })
    return
  }

  await deleteWishlistItemWorkflow(req.scope).run({
    input: { id },
  })

  res.status(200).json({ id, deleted: true })
}
