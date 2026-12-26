import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"

type OrderDetailsProps = {
 order: HttpTypes.StoreOrder
 showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
 const formatStatus = (str: string) => {
  const formatted = str.split("_").join(" ")

  return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
 }

 return (
  <div>
   <Text className="text-bone-white/80">
    We have sent the order confirmation details to{" "}
    <span
     className="text-bone-white font-normal"
     data-testid="order-email"
    >
     {order.email}
    </span>
    .
   </Text>
   <Text className="mt-2 text-bone-white/80">
    Order date:{" "}
    <span data-testid="order-date" className="text-bone-white">
     {new Date(order.created_at).toDateString()}
    </span>
   </Text>
   <Text className="mt-2 text-bone-white/80">
    Order number: <span data-testid="order-id" className="text-bone-white">{order.display_id}</span>
   </Text>

   <div className="flex items-center text-xs font-mono gap-x-4 mt-4">
    {showStatus && (
     <>
      <Text className="text-bone-white/80">
       Order status:{" "}
       <span className="text-bone-white font-normal uppercase" data-testid="order-status">
        {formatStatus(order.fulfillment_status)}
       </span>
      </Text>
      <Text className="text-bone-white/80">
       Payment status:{" "}
       <span
        className="text-bone-white font-normal uppercase"
        data-testid="order-payment-status"
       >
        {formatStatus(order.payment_status)}
       </span>
      </Text>
     </>
    )}
   </div>
  </div>
 )
}

export default OrderDetails
