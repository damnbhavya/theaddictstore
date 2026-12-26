import { clx } from "@medusajs/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return <div className="block w-36 h-10 bg-bone-white/10 animate-pulse" />
  }

  const isSale = selectedPrice.price_type === "sale"

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline gap-3 flex-wrap">
        <span
          className="text-2xl sm:text-3xl font-light !text-white text-white tracking-tight leading-none"
          style={{ color: "#FFFFFF" }}
        >
          {!variant && (
            <span className="text-xs font-mono text-bone-white/50 uppercase mr-1">
              FROM
            </span>
          )}
          <span
            data-testid="product-price"
            data-value={selectedPrice.calculated_price_number}
          >
            {selectedPrice.calculated_price}
          </span>
        </span>

        {isSale && (
          <div className="flex items-center gap-2">
            <span
              className="line-through text-bone-white/40 text-base font-light"
              data-testid="original-product-price"
              data-value={selectedPrice.original_price_number}
            >
              {selectedPrice.original_price}
            </span>
            <span className="px-2 py-0.5 border border-bone-white/30 text-[10px] font-mono tracking-widest text-bone-white uppercase">
              {selectedPrice.percentage_diff}% OFF
            </span>
          </div>
        )}
      </div>

      <p className="text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mt-0.5">
        TAX INCLUDED &bull; PAN-INDIA DISPATCH WITHIN 24 HOURS
      </p>
    </div>
  )
}
