import { Heading } from "@medusajs/ui"
import { cookies as nextCookies } from "next/headers"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
 order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
 order,
}: OrderCompletedTemplateProps) {
 const cookies = await nextCookies()

 const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

 return (
  <div className="pt-28 md:pt-36 pb-12 min-h-screen bg-ink-black text-bone-white w-full px-4 sm:px-8 md:px-12">
   <div className="max-w-4xl mx-auto flex flex-col justify-center items-center gap-y-10 h-full w-full">
    {isOnboarding && <OnboardingCta orderId={order.id} />}
    <div
     className="flex flex-col gap-8 h-full bg-ink-black border border-bone-white/10 w-full p-6 sm:p-10"
     data-testid="order-complete-container"
    >
     <Heading
      level="h1"
      className="flex flex-col gap-y-3 font-light text-bone-white text-3xl md:text-5xl font-light mb-4"
     >
      <span>Thank you!</span>
      <span>Your order was placed successfully.</span>
     </Heading>
     <OrderDetails order={order} />
     <Heading level="h2" className="flex flex-row text-xl font-light text-bone-white">
      Summary
     </Heading>
     <Items order={order} />
     <CartTotals totals={order} />
     <ShippingDetails order={order} />
     <PaymentDetails order={order} />
     <Help />
    </div>
   </div>
  </div>
 )
}
