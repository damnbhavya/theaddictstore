import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Heading } from "@medusajs/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
 cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items
  const itemCount = items?.reduce((acc, item) => acc + item.quantity, 0) || 0

  return (
    <div className="flex flex-col gap-y-4">
      <div className="pb-4 flex items-center justify-between border-b border-bone-white/10">
        <div className="flex items-center gap-3">
          <h2 className="text-lg sm:text-xl font-light text-bone-white uppercase tracking-wider font-sans">
            SELECTED PIECES
          </h2>
          <span className="px-2 py-0.5 text-[10px] font-mono tracking-wider bg-bone-white/10 text-bone-white/80 border border-bone-white/15">
            {itemCount} {itemCount === 1 ? "PIECE" : "PIECES"}
          </span>
        </div>
      </div>

      <div className="w-full flex flex-col">
        {/* Table Header - Hidden on mobile, shown on sm+ */}
        <div className="hidden sm:grid grid-cols-[80px_1fr_auto_auto_auto] gap-6 pb-4 border-b border-bone-white/10 text-[10px] font-mono tracking-widest text-bone-white/40 uppercase">
          <div>PIECE</div>
          <div>SPECS</div>
          <div className="text-center w-32">QUANTITY</div>
          <div className="text-right w-24">UNIT PRICE</div>
          <div className="text-right w-24">TOTAL</div>
        </div>

        {/* Table Body */}
        <div className="flex flex-col">
          {items
            ? items
                .sort((a, b) => {
                  return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                })
                .map((item) => {
                  return (
                    <Item
                      key={item.id}
                      item={item}
                      currencyCode={cart?.currency_code}
                    />
                  )
                })
            : repeat(5).map((i) => {
                return <SkeletonLineItem key={i} />
              })}
        </div>
      </div>
    </div>
  )
}

export default ItemsTemplate
