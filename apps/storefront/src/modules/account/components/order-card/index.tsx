import { useMemo } from "react"
import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  return (
    <div
      className="bg-ink-black/60 border border-bone-white/10 p-5 sm:p-7 flex flex-col hover:border-bone-white/25 transition-all"
      data-testid="order-card"
    >
      {/* Top Details Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-bone-white/10 gap-3">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
            ORDER
          </span>
          <div className="text-lg font-normal text-bone-white font-mono tracking-tight">
            #<span data-testid="order-display-id">{order.display_id}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-bone-white/70">
          <span data-testid="order-created-at">
            {new Date(order.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="text-bone-white/30">&bull;</span>
          <span className="text-bone-white font-normal" data-testid="order-amount">
            {convertToLocale({
              amount: order.total,
              currency_code: order.currency_code,
            })}
          </span>
          <span className="text-bone-white/30">&bull;</span>
          <span className="text-bone-white/60">
            {numberOfLines} {numberOfLines === 1 ? "ITEM" : "ITEMS"}
          </span>
        </div>
      </div>

      {/* Item Images Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6">
        {order.items?.slice(0, 4).map((i) => {
          return (
            <div key={i.id} className="flex flex-col gap-y-2 group" data-testid="order-item">
              <div className="aspect-[3/4] relative bg-ink-black/80 border border-bone-white/10 overflow-hidden">
                <Thumbnail thumbnail={i.thumbnail} images={[]} size="full" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span
                  className="text-bone-white font-light uppercase truncate tracking-wider"
                  data-testid="item-title"
                >
                  {i.title}
                </span>
                <span data-testid="item-quantity" className="text-bone-white/50 font-mono shrink-0 ml-2">
                  x{i.quantity}
                </span>
              </div>
            </div>
          )
        })}

        {numberOfProducts > 4 && (
          <div className="aspect-[3/4] border border-dashed border-bone-white/15 flex flex-col items-center justify-center p-4 text-center">
            <span className="text-lg font-light text-bone-white font-mono">
              +{numberOfProducts - 4}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-bone-white/50 uppercase mt-1">
              MORE ITEMS
            </span>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-bone-white/10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 text-[10px] font-mono tracking-widest uppercase text-bone-white/70">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>CONFIRMED</span>
        </div>

        <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
          <button
            type="button"
            data-testid="order-details-link"
            className="group h-10 px-5 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all duration-200 text-xs font-mono tracking-widest uppercase flex items-center gap-2 cursor-pointer"
          >
            <span>VIEW ORDER</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard
