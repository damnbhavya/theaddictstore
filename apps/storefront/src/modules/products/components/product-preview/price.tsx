import { Text, clx } from "@medusajs/ui"
import { VariantPrice } from "types/global"

export default async function PreviewPrice({ price }: { price: VariantPrice }) {
  if (!price) {
    return null
  }

  return (
    <div className="flex items-center gap-2">
      <Text
        className="!text-white text-white font-normal"
        style={{ color: "#FFFFFF" }}
        data-testid="price"
      >
        {price.calculated_price}
      </Text>
      {price.price_type === "sale" && (
        <>
          <Text
            className="line-through text-bone-white/50 text-sm font-normal ml-1"
            data-testid="original-price"
          >
            {price.original_price}
          </Text>
          <Text
            className="!text-white text-white text-sm font-normal ml-1"
            style={{ color: "#FFFFFF" }}
          >
            ({price.percentage_diff}% OFF)
          </Text>
        </>
      )}
    </div>
  )
}
