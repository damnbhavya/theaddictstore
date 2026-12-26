import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  SecurityCheckIcon,
  DeliveryTruck01Icon,
  Exchange01Icon,
} from "@hugeicons/core-free-icons"

type SummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col gap-y-5">
      <div className="border-b border-bone-white/10 pb-4">
        <h2 className="text-lg sm:text-xl font-light text-bone-white uppercase tracking-wider font-sans">
          ORDER SUMMARY
        </h2>
        <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mt-1">
          SHIPPING & TAXES COMPUTED AT CHECKOUT
        </span>
      </div>

      <DiscountCode cart={cart} />

      <div className="border-t border-bone-white/10 pt-4">
        <CartTotals totals={cart} />
      </div>

      <LocalizedClientLink
        href={"/checkout?step=" + step}
        data-testid="checkout-button"
        className="block mt-2"
      >
        <button
          type="button"
          className="w-full h-14 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all text-xs font-medium uppercase tracking-[0.2em] flex items-center justify-center gap-3 cursor-pointer shadow-xl group"
        >
          <span>PROCEED TO CHECKOUT</span>
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </LocalizedClientLink>

      {/* Trust & Guarantee Badges */}
      <div className="mt-4 pt-4 border-t border-bone-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5 text-[11px] font-mono text-bone-white/70">
          <HugeiconsIcon icon={SecurityCheckIcon} size={15} className="text-emerald-400 shrink-0" />
          <span>100% SECURE CHECKOUT</span>
        </div>
        <div className="flex items-center gap-2.5 text-[11px] font-mono text-bone-white/70">
          <HugeiconsIcon icon={DeliveryTruck01Icon} size={15} className="text-bone-white/60 shrink-0" />
          <span>EXPRESS PAN-INDIA DISPATCH</span>
        </div>
        <div className="flex items-center gap-2.5 text-[11px] font-mono text-bone-white/70">
          <HugeiconsIcon icon={Exchange01Icon} size={15} className="text-bone-white/60 shrink-0" />
          <span>7-DAY COMPLIMENTARY SIZE EXCHANGE</span>
        </div>
      </div>
    </div>
  )
}

export default Summary
