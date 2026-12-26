"use client"

import OrderCard from "../order-card"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { HugeiconsIcon } from "@hugeicons/react"
import { PackageIcon, ArrowRight02Icon } from "@hugeicons/core-free-icons"

const OrderOverview = ({ orders }: { orders: HttpTypes.StoreOrder[] }) => {
  if (orders?.length) {
    return (
      <div className="flex flex-col gap-y-6 w-full">
        <div className="pb-4 border-b border-bone-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-light text-bone-white uppercase tracking-tight">
              ORDERS ({orders.length})
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-y-6 w-full">
          {orders.map((o) => (
            <div key={o.id}>
              <OrderCard order={o} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className="w-full flex flex-col items-center justify-center py-16 px-4 text-center border border-bone-white/10 bg-ink-black/40"
      data-testid="no-orders-container"
    >
      <div className="w-14 h-14 rounded-full bg-bone-white/5 border border-bone-white/10 flex items-center justify-center text-bone-white/50 mb-4">
        <HugeiconsIcon icon={PackageIcon} size={24} />
      </div>
      <h2 className="text-xl sm:text-2xl font-light text-bone-white uppercase tracking-tight mb-2">
        NO ORDERS YET
      </h2>
      <p className="text-xs sm:text-sm text-bone-white/60 font-light max-w-sm mb-6 leading-relaxed">
        You haven&apos;t placed any orders yet. When you place an order, it will appear here.
      </p>
      <LocalizedClientLink href="/store">
        <button
          type="button"
          data-testid="continue-shopping-button"
          className="h-12 px-8 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white font-mono text-xs tracking-widest uppercase transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span>BROWSE STORE</span>
          <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
        </button>
      </LocalizedClientLink>
    </div>
  )
}

export default OrderOverview
