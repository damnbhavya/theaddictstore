import { getPercentageDiff } from "@lib/util/get-percentage-diff"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"

type LineItemPriceProps = {
 item: HttpTypes.StoreCartLineItem | HttpTypes.StoreOrderLineItem
 style?: "default" | "tight"
 currencyCode: string
}

const LineItemPrice = ({
 item,
 style = "default",
 currencyCode,
}: LineItemPriceProps) => {
 const { total, original_total } = item
 const originalPrice = original_total ?? 0
 const currentPrice = total ?? 0
 const hasReducedPrice = currentPrice < originalPrice

 return (
  <div className="flex flex-col gap-x-2 text-bone-white items-end">
   <div className="text-left">
    {hasReducedPrice && (
     <>
      <p className="text-sm">
       {style === "default" && (
        <span className="text-bone-white/70">Original: </span>
       )}
       <span
        className="line-through text-bone-white/50"
        data-testid="product-original-price"
       >
        {convertToLocale({
         amount: originalPrice,
         currency_code: currencyCode,
        })}
       </span>
      </p>
      {style === "default" && (
       <span className="text-bone-white text-sm">
        -{getPercentageDiff(originalPrice, currentPrice || 0)}%
       </span>
      )}
     </>
    )}
    <span
     className={clx("text-sm", {
      "text-bone-white": hasReducedPrice,
     })}
     data-testid="product-price"
    >
     {convertToLocale({
      amount: currentPrice,
      currency_code: currencyCode,
     })}
    </span>
   </div>
  </div>
 )
}

export default LineItemPrice

