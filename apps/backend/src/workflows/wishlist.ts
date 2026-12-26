import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { WISHLIST_MODULE } from "../modules/wishlist"

export type CreateWishlistItemInput = {
  customer_id: string
  product_id: string
  variant_id?: string | null
}

export const createWishlistItemStep = createStep(
  "create-wishlist-item",
  async (input: CreateWishlistItemInput, { container }) => {
    const wishlistService = container.resolve(WISHLIST_MODULE) as any
    const item = await wishlistService.createWishlistItems(input)
    return new StepResponse(item, item.id)
  },
  async (itemId: string, { container }) => {
    if (!itemId) return
    const wishlistService = container.resolve(WISHLIST_MODULE) as any
    await wishlistService.deleteWishlistItems(itemId)
  }
)

export const createWishlistItemWorkflow = createWorkflow(
  "create-wishlist-item",
  (input: CreateWishlistItemInput) => {
    const item = createWishlistItemStep(input)
    return new WorkflowResponse(item)
  }
)

export const deleteWishlistItemStep = createStep(
  "delete-wishlist-item",
  async (id: string, { container }) => {
    const wishlistService = container.resolve(WISHLIST_MODULE) as any
    await wishlistService.deleteWishlistItems(id)
    return new StepResponse({ id, deleted: true })
  }
)

export const deleteWishlistItemWorkflow = createWorkflow(
  "delete-wishlist-item",
  (input: { id: string }) => {
    const res = deleteWishlistItemStep(input.id)
    return new WorkflowResponse(res)
  }
)
