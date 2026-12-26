"use client"

import { useState, useEffect, useCallback } from "react"
import { getProductReviews, submitReview } from "@lib/data/reviews"
import type { Review, ReviewsResponse } from "@lib/data/reviews"

type ProductReviewsProps = {
 productId: string
 customerId?: string | null
 customerName?: string | null
}

import { HugeiconsIcon } from "@hugeicons/react"
import { StarIcon as HugeStarIcon } from "@hugeicons/core-free-icons"

const StarIcon = ({ filled }: { filled: boolean; half?: boolean }) => (
  <HugeiconsIcon
    icon={HugeStarIcon}
    size={18}
    fill={filled ? "#d4a843" : "none"}
    color="#d4a843"
  />
)

const StarRating = ({ rating, size = "md" }: { rating: number; size?: "sm" | "md" }) => {
 const stars = []
 for (let i = 1; i <= 5; i++) {
  if (i <= Math.floor(rating)) {
   stars.push(<StarIcon key={i} filled={true} />)
  } else if (i === Math.ceil(rating) && rating % 1 >= 0.3) {
   stars.push(<StarIcon key={i} filled={false} half={true} />)
  } else {
   stars.push(<StarIcon key={i} filled={false} />)
  }
 }
 return <div className={`flex gap-0.5 ${size === "sm" ? "[&_svg]:w-4 [&_svg]:h-4" : ""}`}>{stars}</div>
}

const InteractiveStars = ({
 value,
 onChange,
}: {
 value: number
 onChange: (val: number) => void
}) => {
 const [hover, setHover] = useState(0)

 return (
  <div className="flex gap-1">
   {[1, 2, 3, 4, 5].map((star) => (
    <button
     key={star}
     type="button"
     onClick={() => onChange(star)}
     onMouseEnter={() => setHover(star)}
     onMouseLeave={() => setHover(0)}
     className="transition-transform hover:scale-110"
    >
     <StarIcon filled={star <= (hover || value)} />
    </button>
   ))}
  </div>
 )
}

export default function ProductReviews({
 productId,
 customerId,
 customerName,
}: ProductReviewsProps) {
 const [reviewsData, setReviewsData] = useState<ReviewsResponse>({
  reviews: [],
  count: 0,
  average_rating: 0,
 })
 const [isFormOpen, setIsFormOpen] = useState(false)
 const [isSubmitting, setIsSubmitting] = useState(false)
 const [submitMessage, setSubmitMessage] = useState<{
  type: "success" | "error"
  text: string
 } | null>(null)

 // Form state
 const [rating, setRating] = useState(0)
 const [title, setTitle] = useState("")
 const [content, setContent] = useState("")
 const [reviewerName, setReviewerName] = useState(customerName || "")

 const loadReviews = useCallback(async () => {
  const data = await getProductReviews(productId)
  setReviewsData(data)
 }, [productId])

 useEffect(() => {
  loadReviews()
 }, [loadReviews])

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  if (rating === 0) {
   setSubmitMessage({ type: "error", text: "Please select a rating" })
   return
  }

  setIsSubmitting(true)
  setSubmitMessage(null)

  const result = await submitReview({
   product_id: productId,
   customer_id: customerId || undefined,
   title,
   content,
   rating,
   reviewer_name: reviewerName,
  })

  setIsSubmitting(false)

  if (result.success) {
   setSubmitMessage({
    type: "success",
    text: "Your review has been submitted!",
   })
   setRating(0)
   setTitle("")
   setContent("")
   setIsFormOpen(false)
   loadReviews()
  } else {
   setSubmitMessage({
    type: "error",
    text: result.error || "Something went wrong",
   })
  }
 }

 const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString("en-IN", {
   year: "numeric",
   month: "long",
   day: "numeric",
  })
 }

 // Rating breakdown
 const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
  star,
  count: reviewsData.reviews.filter((r) => r.rating === star).length,
 }))

 return (
  <div className="w-full">
   <div className="flex flex-col mb-8">
    <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase mb-2">
     VERIFIED VERDICTS
    </span>
    <h2 className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight" style={{ color: "#FFFFFF" }}>
     CUSTOMER REVIEWS
    </h2>
   </div>

   {/* Summary Section */}
   <div className="flex flex-col md:flex-row gap-8 md:gap-16 mb-10 pb-10 border-b border-bone-white/10">
    {/* Average Rating */}
    <div className="flex flex-col items-center md:items-start gap-2">
     <span className="text-5xl font-normal text-bone-white">
      {reviewsData.average_rating.toFixed(1)}
     </span>
     <StarRating rating={reviewsData.average_rating} />
     <span className="text-sm text-bone-white/60">
      Based on {reviewsData.count}{" "}
      {reviewsData.count === 1 ? "review" : "reviews"}
     </span>
    </div>

    {/* Rating Breakdown */}
    <div className="flex-1 flex flex-col gap-2 max-w-sm">
     {ratingCounts.map(({ star, count }) => (
      <div key={star} className="flex items-center gap-3 text-sm">
       <span className="text-bone-white/80 w-8 text-right">
        {star}★
       </span>
       <div className="flex-1 h-2 bg-bone-white/10 overflow-hidden">
        <div
         className="h-full bg-[#d4a843] transition-all duration-500"
         style={{
          width:
           reviewsData.count > 0
            ? `${(count / reviewsData.count) * 100}%`
            : "0%",
         }}
        />
       </div>
       <span className="text-bone-white/50 w-6 text-right">
        {count}
       </span>
      </div>
     ))}
    </div>

    {/* Write a Review Button */}
    <div className="flex items-start">
     <button
      onClick={() => setIsFormOpen(!isFormOpen)}
      className="px-6 py-3 bg-bone-white text-ink-black font-normal text-sm border border-bone-white hover:bg-ink-black hover:text-bone-white transition-colors"
     >
      Write a Review
     </button>
    </div>
   </div>

   {/* Success/Error message */}
   {submitMessage && (
    <div
     className={`mb-6 p-4 border text-sm ${
      submitMessage.type === "success"
       ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
       : "border-red-500/30 bg-red-500/10 text-red-400"
     }`}
    >
     {submitMessage.text}
    </div>
   )}

   {/* Review Form */}
   <div
    className="grid transition-all duration-300 ease-in-out"
    style={{ gridTemplateRows: isFormOpen ? "1fr" : "0fr" }}
   >
    <div className="overflow-hidden">
     <form
      onSubmit={handleSubmit}
      className="bg-ink-black border border-bone-white/10 p-6 sm:p-8 mb-10"
     >
      <h3 className="text-lg font-light text-bone-white mb-6 font-light">
       Write Your Review
      </h3>

      <div className="flex flex-col gap-y-5">
       {/* Rating */}
       <div className="flex flex-col gap-y-2">
        <label className="text-sm font-normal text-bone-white">
         Rating *
        </label>
        <InteractiveStars value={rating} onChange={setRating} />
       </div>

       {/* Name */}
       <div className="flex flex-col gap-y-2">
        <label className="text-sm font-normal text-bone-white">
         Your Name *
        </label>
        <input
         type="text"
         value={reviewerName}
         onChange={(e) => setReviewerName(e.target.value)}
         required
         placeholder="Enter your name"
         className="w-full h-10 px-4 bg-ink-black border border-bone-white/20 text-bone-white text-sm placeholder:text-bone-white/40 focus:border-bone-white focus:outline-none transition-colors"
        />
       </div>

       {/* Title */}
       <div className="flex flex-col gap-y-2">
        <label className="text-sm font-normal text-bone-white">
         Review Title *
        </label>
        <input
         type="text"
         value={title}
         onChange={(e) => setTitle(e.target.value)}
         required
         placeholder="Summarize your experience"
         className="w-full h-10 px-4 bg-ink-black border border-bone-white/20 text-bone-white text-sm placeholder:text-bone-white/40 focus:border-bone-white focus:outline-none transition-colors"
        />
       </div>

       {/* Content */}
       <div className="flex flex-col gap-y-2">
        <label className="text-sm font-normal text-bone-white">
         Your Review *
        </label>
        <textarea
         value={content}
         onChange={(e) => setContent(e.target.value)}
         required
         rows={4}
         placeholder="Tell us what you liked or didn't like about this product..."
         className="w-full px-4 py-3 bg-ink-black border border-bone-white/20 text-bone-white text-sm placeholder:text-bone-white/40 focus:border-bone-white focus:outline-none transition-colors resize-none"
        />
       </div>

       {/* Actions */}
       <div className="flex gap-3 mt-2">
        <button
         type="submit"
         disabled={isSubmitting}
         className="px-6 py-3 bg-bone-white text-ink-black font-normal text-sm border border-bone-white hover:bg-ink-black hover:text-bone-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
         {isSubmitting ? "Submitting..." : "Submit Review"}
        </button>
        <button
         type="button"
         onClick={() => setIsFormOpen(false)}
         className="px-6 py-3 border border-bone-white/30 text-bone-white text-sm hover:border-bone-white transition-colors"
        >
         Cancel
        </button>
       </div>
      </div>
     </form>
    </div>
   </div>

   {/* Reviews List */}
   {reviewsData.reviews.length > 0 ? (
    <div className="flex flex-col gap-y-6">
     {reviewsData.reviews.map((review) => (
      <div
       key={review.id}
       className="border-b border-bone-white/10 pb-6 last:border-none"
      >
       <div className="flex items-start justify-between mb-2">
        <div className="flex flex-col gap-y-1">
         <div className="flex items-center gap-x-3">
          {/* Avatar */}
          <div className="w-8 h-8 bg-bone-white/10 border border-bone-white/20 flex items-center justify-center text-bone-white text-xs font-normal shrink-0">
           {review.reviewer_name.charAt(0).toUpperCase()}
          </div>
          <div>
           <span className="text-sm font-normal text-bone-white">
            {review.reviewer_name}
           </span>
           {review.created_at && (
            <span className="text-xs text-bone-white/40 ml-3">
             {formatDate(review.created_at)}
            </span>
           )}
          </div>
         </div>
        </div>
       </div>

       <div className="ml-11">
        <StarRating rating={review.rating} size="sm" />
        <h4 className="text-base font-light text-bone-white mt-2">
         {review.title}
        </h4>
        <p className="text-sm text-bone-white/70 mt-1 leading-relaxed">
         {review.content}
        </p>

        {/* Review Images */}
        {review.images && review.images.length > 0 && (
         <div className="flex gap-2 mt-3">
          {review.images.map((img, idx) => (
           <div
            key={idx}
            className="w-16 h-16 border border-bone-white/20 overflow-hidden"
           >
            <img
             src={img}
             alt={`Review image ${idx + 1}`}
             className="w-full h-full object-cover"
            />
           </div>
          ))}
         </div>
        )}
       </div>
      </div>
     ))}
    </div>
   ) : (
    <div className="text-center py-12">
     <p className="text-bone-white/50 text-sm">
      No reviews yet. Be the first to share your experience!
     </p>
    </div>
   )}
  </div>
 )
}
