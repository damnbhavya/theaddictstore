import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  SecurityCheckIcon,
  DeliveryTruck01Icon,
  Exchange01Icon,
} from "@hugeicons/core-free-icons"

const CheckoutSummary = ({ cart }: { cart: any }) => {
  const totalItems =
    cart.items?.reduce((acc: number, item: any) => acc + item.quantity, 0) || 0

  return (
    <div className="w-full bg-ink-black/60 border border-bone-white/10 p-6 sm:p-8 backdrop-blur-md flex flex-col gap-6">
      {/* Header */}
      <div className="border-b border-bone-white/10 pb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg sm:text-xl font-light text-bone-white uppercase tracking-wider font-sans">
            ORDER SUMMARY
          </h2>
          <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mt-0.5">
            VERIFIED PIECES &amp; CHARGES
          </span>
        </div>
        <span className="px-2.5 py-1 text-[10px] font-mono tracking-wider bg-bone-white/10 text-bone-white/80 border border-bone-white/15 uppercase">
          {totalItems} {totalItems === 1 ? "PIECE" : "PIECES"}
        </span>
      </div>

      {/* Bag Items Preview */}
      <div className="flex flex-col">
        <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block mb-2">
          ITEMS IN DISPATCH QUEUE
        </span>
        <div className="max-h-[360px] overflow-y-auto no-scrollbar border-y border-bone-white/10 py-1">
          <ItemsPreviewTemplate cart={cart} />
        </div>
      </div>

      {/* Promotion Code Section */}
      <div className="border-b border-bone-white/10 pb-4">
        <DiscountCode cart={cart} />
      </div>

      {/* Totals Breakdown */}
      <div>
        <CartTotals totals={cart} />
      </div>

      {/* Trust & Assurance Badges */}
      <div className="pt-2 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5 text-[11px] font-mono text-bone-white/70">
          <HugeiconsIcon
            icon={SecurityCheckIcon}
            size={15}
            className="text-emerald-400 shrink-0"
          />
          <span>100% SECURE CHECKOUT</span>
        </div>
        <div className="flex items-center gap-2.5 text-[11px] font-mono text-bone-white/70">
          <HugeiconsIcon
            icon={DeliveryTruck01Icon}
            size={15}
            className="text-bone-white/60 shrink-0"
          />
          <span>INSURED PAN-INDIA AIR COURIER</span>
        </div>
        <div className="flex items-center gap-2.5 text-[11px] font-mono text-bone-white/70">
          <HugeiconsIcon
            icon={Exchange01Icon}
            size={15}
            className="text-bone-white/60 shrink-0"
          />
          <span>7-DAY COMPLIMENTARY SIZE EXCHANGE</span>
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
