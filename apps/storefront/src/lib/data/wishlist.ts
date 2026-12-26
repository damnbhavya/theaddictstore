"use server"

import { retrieveCustomer } from "./customer"

const MEDUSA_BACKEND_URL =
  process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"

export type WishlistItem = {
  id: string
  customer_id: string
  product_id: string
  variant_id: string | null
  created_at: string
  updated_at: string
}

export type WishlistResponse = {
  wishlist_items: WishlistItem[]
  count: number
}

export async function getWishlist(
  customerId: string
): Promise<WishlistResponse> {
  try {
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/wishlist?customer_id=${customerId}`,
      {
        next: { tags: [`wishlist-${customerId}`], revalidate: 0 },
        headers: {
          "x-publishable-api-key":
            process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
        },
      }
    )

    if (!response.ok) {
      return { wishlist_items: [], count: 0 }
    }

    return await response.json()
  } catch (error) {
    console.error("Failed to fetch wishlist:", error)
    return { wishlist_items: [], count: 0 }
  }
}

export async function checkWishlistStatus(productId: string) {
  const customer = await retrieveCustomer().catch(() => null)
  if (!customer) return { inWishlist: false }
  
  const wishlist = await getWishlist(customer.id)
  const item = wishlist.wishlist_items?.find((i: any) => i.product_id === productId)
  
  return {
    inWishlist: !!item,
    itemId: item?.id
  }
}

export async function addToWishlist(data: {
  product_id: string
  variant_id?: string
}): Promise<{ success: boolean; item?: WishlistItem; already_exists?: boolean; error?: string }> {
  try {
    const customer = await retrieveCustomer().catch(() => null)
    if (!customer) {
      return { success: false, error: "You must be logged in to add to wishlist." }
    }

    const payload = {
      ...data,
      customer_id: customer.id,
    }

    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-publishable-api-key":
          process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const err = await response.json()
      return { success: false, error: err.message || "Failed to add to wishlist" }
    }

    const result = await response.json()
    return {
      success: true,
      item: result.wishlist_item,
      already_exists: result.already_exists || false,
    }
  } catch (error) {
    console.error("Failed to add to wishlist:", error)
    return { success: false, error: "Something went wrong" }
  }
}

export async function removeFromWishlist(
  itemId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/wishlist/${itemId}`,
      {
        method: "DELETE",
        headers: {
          "x-publishable-api-key":
            process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
        },
      }
    )

    if (!response.ok) {
      const err = await response.json()
      return { success: false, error: err.message || "Failed to remove from wishlist" }
    }

    return { success: true }
  } catch (error) {
    console.error("Failed to remove from wishlist:", error)
    return { success: false, error: "Something went wrong" }
  }
}
