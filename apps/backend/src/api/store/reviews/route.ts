import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import ReviewModuleService from "../../../modules/reviews/service"
import { REVIEW_MODULE } from "../../../modules/reviews"
import { createReviewWorkflow } from "../../../workflows/create-review"

/**
 * GET /store/reviews?product_id=xxx
 * Fetches all approved reviews for a given product.
 */
export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  const reviewService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)

  const productId = req.query.product_id as string

  if (!productId) {
    res.status(400).json({ message: "product_id query parameter is required" })
    return
  }

  const reviews = await reviewService.listReviews(
    {
      product_id: productId,
      is_approved: true,
    },
    {
      order: { created_at: "DESC" },
    }
  )

  // Calculate average rating
  const totalRating = reviews.reduce((sum: number, r: any) => sum + r.rating, 0)
  const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0

  res.json({
    reviews,
    count: reviews.length,
    average_rating: Math.round(averageRating * 10) / 10,
  })
}

/**
 * POST /store/reviews
 * Creates a new review for a product.
 */
export async function POST(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  const reviewService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)

  const {
    product_id,
    customer_id,
    title,
    content,
    rating,
    reviewer_name,
    reviewer_email,
    images,
  } = req.body as {
    product_id: string
    customer_id?: string
    title: string
    content: string
    rating: number
    reviewer_name: string
    reviewer_email?: string
    images?: string[]
  }

  // Basic validation
  if (!product_id || !title || !content || !rating || !reviewer_name) {
    res.status(400).json({
      message:
        "product_id, title, content, rating, and reviewer_name are required",
    })
    return
  }

  if (rating < 1 || rating > 5) {
    res.status(400).json({ message: "Rating must be between 1 and 5" })
    return
  }

  const { result: review } = await createReviewWorkflow(req.scope).run({
    input: {
      product_id,
      customer_id: customer_id || null,
      title,
      content,
      rating,
      reviewer_name,
      reviewer_email: reviewer_email || null,
      images: images || [],
      is_approved: true,
    },
  })

  res.status(201).json({ review })
}
