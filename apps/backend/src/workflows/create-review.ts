import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { REVIEW_MODULE } from "../modules/reviews"

export type CreateReviewInput = {
  product_id: string
  customer_id?: string | null
  title: string
  content: string
  rating: number
  reviewer_name: string
  reviewer_email?: string | null
  images?: string[]
  is_approved?: boolean
}

export const createReviewStep = createStep(
  "create-review",
  async (input: CreateReviewInput, { container }) => {
    const reviewService = container.resolve(REVIEW_MODULE) as any
    const review = await reviewService.createReviews(input)
    return new StepResponse(review, review.id)
  },
  async (reviewId: string, { container }) => {
    if (!reviewId) return
    const reviewService = container.resolve(REVIEW_MODULE) as any
    await reviewService.deleteReviews([reviewId])
  }
)

export const createReviewWorkflow = createWorkflow(
  "create-review",
  (input: CreateReviewInput) => {
    const review = createReviewStep(input)
    return new WorkflowResponse(review)
  }
)
