import { model } from "@medusajs/framework/utils"

const Review = model.define("review", {
  id: model.id().primaryKey(),
  product_id: model.text(),
  customer_id: model.text().nullable(),
  title: model.text(),
  content: model.text(),
  rating: model.number(),
  reviewer_name: model.text(),
  reviewer_email: model.text().nullable(),
  images: model.array().default([]),
  is_approved: model.boolean().default(true),
})

export default Review
