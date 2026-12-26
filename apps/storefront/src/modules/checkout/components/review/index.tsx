"use client"

import PaymentButton from "../payment-button"
import { useSearchParams } from "next/navigation"

const Review = ({ cart }: { cart: any }) => {
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "review"

  const paidByGiftcard =
    cart?.gift_cards && cart?.gift_cards?.length > 0 && cart?.total === 0

  const previousStepsCompleted =
    cart.shipping_address &&
    cart.shipping_methods?.length > 0 &&
    (cart.payment_collection || paidByGiftcard)

  return (
    <div className="bg-ink-black/60 border border-bone-white/10 p-6 sm:p-8 backdrop-blur-md transition-colors mb-6">
      {/* Step Header */}
      <div className="flex items-center justify-between border-b border-bone-white/10 pb-6 mb-6">
        <div className="flex items-center gap-3">
          <span
            className={`w-7 h-7 flex items-center justify-center text-xs font-mono font-bold tracking-wider ${
              isOpen
                ? "bg-bone-white text-ink-black"
                : "bg-bone-white/5 text-bone-white/40 border border-bone-white/10"
            }`}
          >
            04
          </span>
          <h2 className="text-lg sm:text-xl font-light text-bone-white uppercase tracking-wider font-sans">
            FINAL CONFIRMATION
          </h2>
        </div>
      </div>

      {isOpen && previousStepsCompleted ? (
        <div className="flex flex-col gap-6">
          <div className="p-4 bg-bone-white/[0.02] border border-bone-white/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block mb-1">
              AUTHENTICATION &amp; TERMS
            </span>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              By authorizing this order, you confirm that you have read and agree to The Addict&apos;s{" "}
              <span className="text-bone-white underline underline-offset-2">Terms of Sale</span>,{" "}
              <span className="text-bone-white underline underline-offset-2">Shipping Protocols</span>, and{" "}
              <span className="text-bone-white underline underline-offset-2">7-Day Size Exchange Policy</span>.
            </p>
          </div>

          <PaymentButton cart={cart} data-testid="submit-order-button" />
        </div>
      ) : (
        <div className="py-2">
          <span className="text-xs font-mono text-bone-white/40 uppercase">
            Complete shipping, delivery, and payment to authorize order
          </span>
        </div>
      )}
    </div>
  )
}

export default Review
