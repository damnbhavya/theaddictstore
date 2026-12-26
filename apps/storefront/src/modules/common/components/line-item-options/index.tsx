import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"

type LineItemOptionsProps = {
 variant: HttpTypes.StoreProductVariant | undefined
 "data-testid"?: string
 "data-value"?: HttpTypes.StoreProductVariant
}

const LineItemOptions = ({
 variant,
 "data-testid": dataTestid,
 "data-value": dataValue,
}: LineItemOptionsProps) => {
 return (
  <span
   data-testid={dataTestid}
   data-value={dataValue}
   className="inline-block text-sm text-bone-white/70 w-full overflow-hidden text-ellipsis"
  >
   Variant: {variant?.title}
  </span>
 )
}

export default LineItemOptions
