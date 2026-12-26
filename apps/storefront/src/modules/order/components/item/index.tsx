import { HttpTypes } from "@medusajs/types"

import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import Thumbnail from "@modules/products/components/thumbnail"

type ItemProps = {
 item: HttpTypes.StoreCartLineItem | HttpTypes.StoreOrderLineItem
 currencyCode: string
}

const Item = ({ item, currencyCode }: ItemProps) => {
 return (
  <div className="flex w-full items-center justify-between border-b border-bone-white/10 py-4 last:border-none" data-testid="product-row">
   <div className="flex items-center gap-x-4">
    <div className="w-16 h-20 shrink-0">
     <Thumbnail thumbnail={item.thumbnail} size="square" className="rounded-none object-cover" />
    </div>

    <div className="flex flex-col text-left">
     <span
      className="text-sm font-normal text-bone-white"
      data-testid="product-name"
     >
      {item.product_title}
     </span>
     <LineItemOptions variant={item.variant} data-testid="product-variant" />
    </div>
   </div>

   <div className="flex flex-col items-end">
    <span className="flex gap-x-1 items-center">
     <span className="text-bone-white/70 text-sm">
      <span data-testid="product-quantity">{item.quantity}</span>x{" "}
     </span>
     <LineItemUnitPrice
      item={item}
      style="tight"
      currencyCode={currencyCode}
     />
    </span>

    <LineItemPrice
     item={item}
     style="tight"
     currencyCode={currencyCode}
    />
   </div>
  </div>
 )
}

export default Item
