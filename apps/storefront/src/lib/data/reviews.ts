"use server"

const MEDUSA_BACKEND_URL =
  process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"

export type Review = {
  id: string
  product_id: string
  customer_id: string | null
  title: string
  content: string
  rating: number
  reviewer_name: string
  reviewer_email: string | null
  images: string[]
  is_approved: boolean
  created_at: string
  updated_at: string
}

export type ReviewsResponse = {
  reviews: Review[]
  count: number
  average_rating: number
}

export async function getProductReviews(
  productId: string
): Promise<ReviewsResponse> {
  try {
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/reviews?product_id=${productId}`,
      {
        next: { revalidate: 30 },
        headers: {
          "x-publishable-api-key":
            process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
        },
      }
    )

    if (!response.ok) {
      return { reviews: [], count: 0, average_rating: 0 }
    }

    return await response.json()
  } catch (error) {
    console.error("Failed to fetch reviews:", error)
    return { reviews: [], count: 0, average_rating: 0 }
  }
}

export async function submitReview(data: {
  product_id: string
  customer_id?: string
  title: string
  content: string
  rating: number
  reviewer_name: string
  reviewer_email?: string
  images?: string[]
}): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-publishable-api-key":
          process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const err = await response.json()
      return { success: false, error: err.message || "Failed to submit review" }
    }

    return { success: true }
  } catch (error) {
    console.error("Failed to submit review:", error)
    return { success: false, error: "Something went wrong" }
  }
}
