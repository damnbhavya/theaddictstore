import { Metadata } from "next"
import OrderOverview from "@modules/account/components/order-overview"
import { notFound } from "next/navigation"
import { listOrders } from "@lib/data/orders"
import Divider from "@modules/common/components/divider"
import TransferRequestForm from "@modules/account/components/transfer-request-form"

export const metadata: Metadata = {
  title: "Orders | The Addict Store",
  description: "Overview of your previous orders and shipment tracking.",
}

export default async function Orders() {
  const orders = await listOrders()

  if (!orders) {
    notFound()
  }

  return (
    <div className="w-full flex flex-col gap-y-8" data-testid="orders-page-wrapper">
      <div className="pb-4 border-b border-bone-white/10">
        <h1 className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight">
          YOUR ORDERS
        </h1>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light mt-1 max-w-xl">
          View and track your previous orders.
        </p>
      </div>

      <div>
        <OrderOverview orders={orders} />
        <Divider className="my-14" />
        <TransferRequestForm />
      </div>
    </div>
  )
}
