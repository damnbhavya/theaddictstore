import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderSummaryProps = {
 order: HttpTypes.StoreOrder
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
 const getAmount = (amount?: number | null) => {
  if (!amount) {
   return
  }

  return convertToLocale({
   amount,
   currency_code: order.currency_code,
  })
 }

 return (
  <div>
   <h2 className="text-xl font-light text-bone-white">Order Summary</h2>
   <div className="text-sm text-bone-white my-2">
    <div className="flex items-center justify-between mb-2">
     <span>Subtotal</span>
     <span>{getAmount(order.subtotal)}</span>
    </div>
    <div className="flex flex-col gap-y-1 text-bone-white/70">
     {order.discount_total > 0 && (
      <div className="flex items-center justify-between">
       <span>Discount</span>
       <span className="text-bone-white">- {getAmount(order.discount_total)}</span>
      </div>
     )}
     {order.gift_card_total > 0 && (
      <div className="flex items-center justify-between">
       <span>Discount</span>
       <span className="text-bone-white">- {getAmount(order.gift_card_total)}</span>
      </div>
     )}
     <div className="flex items-center justify-between">
      <span>Shipping</span>
      <span>{getAmount(order.shipping_total)}</span>
     </div>
     <div className="flex items-center justify-between">
      <span>Taxes</span>
      <span>{getAmount(order.tax_total)}</span>
     </div>
    </div>
    <div className="h-px w-full border-b border-bone-white/20 border-dashed my-4" />
    <div className="flex items-center justify-between text-base mb-2 font-normal text-bone-white">
     <span>Total</span>
     <span>{getAmount(order.total)}</span>
    </div>
   </div>
  </div>
 )
}

export default OrderSummary

