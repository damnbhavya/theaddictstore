"use client"

import React, { useMemo } from "react"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { convertToLocale } from "@lib/util/money"
import { paymentInfoMap } from "@lib/constants"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft02Icon,
  PackageIcon,
  DeliveryTruck01Icon,
  Location01Icon,
  CreditCardIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  PrinterIcon,
  CustomerService01Icon,
  Calendar01Icon,
} from "@hugeicons/core-free-icons"
import PrintableInvoice from "@modules/order/components/printable-invoice"


type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({ order }) => {
  const numberOfItems = useMemo(() => {
    return order.items?.reduce((acc, item) => acc + item.quantity, 0) ?? 0
  }, [order.items])

  const formatStatus = (status?: string | null) => {
    if (!status) return "PROCESSING"
    return status.replace(/_/g, " ").toUpperCase()
  }

  // Stepper calculations (0: Placed, 1: Processing, 2: Dispatched, 3: Delivered)
  const activeStep = useMemo(() => {
    const fStatus = order.fulfillment_status?.toLowerCase() || ""
    if (fStatus === "delivered" || fStatus === "partially_delivered") return 3
    if (fStatus === "shipped" || fStatus === "partially_shipped") return 2
    if (fStatus === "fulfilled" || fStatus === "partially_fulfilled") return 1
    return 0
  }, [order.fulfillment_status])

  const steps = [
    { title: "ORDER PLACED", label: "Confirmed", icon: PackageIcon },
    { title: "PROCESSING", label: "Packing & prep", icon: Clock01Icon },
    { title: "DISPATCHED", label: "With carrier", icon: DeliveryTruck01Icon },
    { title: "DELIVERED", label: "Arrived", icon: CheckmarkCircle02Icon },
  ]

  const payment = order.payment_collections?.[0]?.payments?.[0]
  const paymentProviderTitle = payment?.provider_id
    ? paymentInfoMap[payment.provider_id]?.title || "Card / Digital Payment"
    : "Standard Checkout"

  const shippingMethod = (order as any).shipping_methods?.[0]

  const subtotal = useMemo(() => {
    if (typeof order.subtotal === "number") return order.subtotal
    return order.items?.reduce((acc, i) => acc + (i.unit_price * i.quantity), 0) ?? 0
  }, [order.subtotal, order.items])

  const total = useMemo(() => {
    if (typeof order.total === "number") return order.total
    if (order.payment_collections?.[0]?.amount) return order.payment_collections[0].amount
    return subtotal
  }, [order.total, order.payment_collections, subtotal])

  const discountTotal = order.discount_total ?? 0
  const shippingTotal = order.shipping_total ?? 0
  const taxTotal = order.tax_total ?? 0


  return (
    <>
      <div className="print:hidden w-full flex flex-col gap-y-8" data-testid="order-details-container">
      {/* ── TOP NAV & HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-bone-white/10">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-2">
            <LocalizedClientLink href="/account" className="hover:text-bone-white transition-colors">
              ACCOUNT
            </LocalizedClientLink>
            <span>/</span>
            <LocalizedClientLink href="/account/orders" className="hover:text-bone-white transition-colors">
              ORDERS
            </LocalizedClientLink>
            <span>/</span>
            <span className="text-bone-white">#{order.display_id}</span>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-bone-white uppercase tracking-tight">
              ORDER #{order.display_id}
            </h1>
            <span data-testid="order-id" className="sr-only">
              {order.display_id}
            </span>

            {/* Status Pills */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 text-[10px] font-mono tracking-widest uppercase text-bone-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span data-testid="order-status">{formatStatus(order.fulfillment_status)}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 text-[10px] font-mono tracking-widest uppercase text-bone-white/70">
              <span data-testid="order-payment-status">
                {order.payment_status === "captured" ? "PAID" : formatStatus(order.payment_status)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-bone-white/60 mt-3">
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={Calendar01Icon} size={14} className="text-bone-white/40" />
              <span data-testid="order-date">
                {new Date(order.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </span>
            <span className="text-bone-white/30">&bull;</span>
            <span>
              {numberOfItems} {numberOfItems === 1 ? "ITEM" : "ITEMS"}
            </span>
            <span className="text-bone-white/30">&bull;</span>
            <span>
              CONFIRMATION SENT TO{" "}
              <span className="text-bone-white font-normal" data-testid="order-email">
                {order.email}
              </span>
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 self-start sm:self-center">
          <button
            type="button"
            onClick={() => typeof window !== "undefined" && window.print()}
            className="h-10 px-4 border border-bone-white/20 hover:border-bone-white bg-transparent text-bone-white font-mono text-xs tracking-wider uppercase transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <HugeiconsIcon icon={PrinterIcon} size={15} />
            <span className="hidden sm:inline">PRINT INVOICE</span>
          </button>

          <LocalizedClientLink
            href="/account/orders"
            className="h-10 px-4 border border-bone-white/10 bg-bone-white/5 hover:bg-bone-white hover:text-ink-black text-bone-white font-mono text-xs tracking-wider uppercase transition-all inline-flex items-center gap-2"
            data-testid="back-to-overview-button"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={15} />
            <span>ALL ORDERS</span>
          </LocalizedClientLink>
        </div>
      </div>

      {/* ── FULFILLMENT STATUS PROGRESS STEPPER ── */}
      <div className="border border-bone-white/10 bg-ink-black/40 p-5 sm:p-7">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 relative">
          {steps.map((step, idx) => {
            const isCompleted = idx < activeStep
            const isCurrent = idx === activeStep
            const isPending = idx > activeStep

            return (
              <div key={step.title} className="flex flex-col gap-y-2 relative">
                {/* Stepper Header Strip */}
                <div className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 flex items-center justify-center text-xs font-mono border transition-all ${
                      isCompleted
                        ? "bg-bone-white text-ink-black border-bone-white font-medium"
                        : isCurrent
                        ? "bg-bone-white/10 text-bone-white border-bone-white ring-1 ring-bone-white/40"
                        : "bg-ink-black text-bone-white/30 border-bone-white/15"
                    }`}
                  >
                    {isCompleted ? (
                      <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} />
                    ) : (
                      <span>0{idx + 1}</span>
                    )}
                  </div>
                  <div className="h-px flex-1 bg-bone-white/15 hidden md:block" />
                </div>

                {/* Step Description */}
                <div>
                  <h4
                    className={`text-xs font-mono uppercase tracking-wider ${
                      isPending ? "text-bone-white/30" : "text-bone-white font-normal"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <span
                    className={`text-[11px] font-mono block mt-0.5 ${
                      isCurrent
                        ? "text-emerald-400"
                        : isCompleted
                        ? "text-bone-white/50"
                        : "text-bone-white/20"
                    }`}
                  >
                    {isCurrent ? "IN PROGRESS" : step.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── MAIN CONTENT GRID ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Line Items + Logistics + Payment */}
        <div className="lg:col-span-8 flex flex-col gap-y-8">
          {/* 1. Line Items List */}
          <div className="border border-bone-white/10 bg-ink-black/40">
            <div className="p-4 sm:p-5 border-b border-bone-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HugeiconsIcon icon={PackageIcon} size={16} className="text-bone-white/60" />
                <h3 className="text-xs font-mono uppercase tracking-widest text-bone-white">
                  ORDER ITEMS ({numberOfItems})
                </h3>
              </div>
            </div>

            <div className="divide-y divide-bone-white/10" data-testid="products-table">
              {order.items?.map((item) => {
                const productHandle =
                  (item as any).product_handle ||
                  (item as any).product?.handle ||
                  (item as any).variant?.product?.handle

                return (
                  <div
                    key={item.id}
                    className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-bone-white/[0.02] transition-colors"
                    data-testid="product-row"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-20 h-24 sm:w-24 sm:h-28 shrink-0 bg-ink-black/80 border border-bone-white/10 overflow-hidden">
                        {productHandle ? (
                          <LocalizedClientLink href={`/products/${productHandle}`}>
                            <Thumbnail thumbnail={item.thumbnail} size="full" />
                          </LocalizedClientLink>
                        ) : (
                          <Thumbnail thumbnail={item.thumbnail} size="full" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        {productHandle ? (
                          <LocalizedClientLink href={`/products/${productHandle}`}>
                            <h4
                              className="text-sm sm:text-base font-light text-bone-white uppercase tracking-wider hover:text-bone-white/80 transition-colors truncate"
                              data-testid="product-name"
                            >
                              {item.product_title || item.title}
                            </h4>
                          </LocalizedClientLink>
                        ) : (
                          <h4
                            className="text-sm sm:text-base font-light text-bone-white uppercase tracking-wider truncate"
                            data-testid="product-name"
                          >
                            {item.product_title || item.title}
                          </h4>
                        )}

                        {item.variant_title && item.variant_title !== "Default Variant" && (
                          <p className="text-xs font-mono text-bone-white/50 uppercase mt-1">
                            {item.variant_title}
                          </p>
                        )}

                        <p className="text-xs font-mono text-bone-white/40 mt-1">
                          QTY:{" "}
                          <span data-testid="product-quantity" className="text-bone-white/70">
                            {item.quantity}
                          </span>{" "}
                          &times;{" "}
                          {convertToLocale({
                            amount: item.unit_price,
                            currency_code: order.currency_code,
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="text-right sm:self-center shrink-0">
                      <span className="text-sm sm:text-base font-normal text-bone-white font-mono">
                        {convertToLocale({
                          amount: typeof item.total === "number" ? item.total : item.unit_price * item.quantity,
                          currency_code: order.currency_code,
                        })}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 2. Shipping & Delivery Address Card */}
          <div className="border border-bone-white/10 bg-ink-black/40 p-5 sm:p-7">
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-bone-white/10">
              <HugeiconsIcon icon={Location01Icon} size={18} className="text-bone-white/70" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-bone-white/80">
                SHIPPING & DELIVERY
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-mono">
              {/* Shipping Address */}
              <div data-testid="shipping-address-summary">
                <span className="text-bone-white/40 uppercase tracking-widest block mb-2">
                  DELIVERY ADDRESS
                </span>
                <p className="text-bone-white font-normal text-sm uppercase">
                  {order.shipping_address?.first_name} {order.shipping_address?.last_name}
                </p>
                <p className="text-bone-white/70 mt-1 leading-relaxed">
                  {order.shipping_address?.address_1}
                  {order.shipping_address?.address_2 ? `, ${order.shipping_address.address_2}` : ""}
                </p>
                <p className="text-bone-white/70 leading-relaxed">
                  {order.shipping_address?.city}, {order.shipping_address?.province || ""}{" "}
                  {order.shipping_address?.postal_code}
                </p>
                <p className="text-bone-white/70">
                  {order.shipping_address?.country_code?.toUpperCase()}
                </p>

                <div className="mt-3 pt-3 border-t border-bone-white/10" data-testid="shipping-contact-summary">
                  {order.shipping_address?.phone && (
                    <p className="text-bone-white/50">
                      TEL: <span className="text-bone-white/80">{order.shipping_address.phone}</span>
                    </p>
                  )}
                  <p className="text-bone-white/50 mt-0.5">
                    EMAIL: <span className="text-bone-white/80">{order.email}</span>
                  </p>
                </div>
              </div>

              {/* Shipping Method & Carrier Info */}
              <div data-testid="shipping-method-summary">
                <span className="text-bone-white/40 uppercase tracking-widest block mb-2">
                  DISPATCH METHOD
                </span>
                <p className="text-bone-white font-normal text-sm uppercase">
                  {shippingMethod?.name || "Standard Pan-India Express"}
                </p>
                <p className="text-bone-white/70 mt-1 leading-relaxed">
                  Insured pan-India transit with end-to-end milestone tracking dispatched via SMS and email.
                </p>

                {/* Carrier tracking details if fulfillment is available */}
                {order.fulfillments &&
                order.fulfillments.length > 0 &&
                (order.fulfillments[0] as any).labels?.length ? (
                  <div className="mt-4 p-3.5 bg-bone-white/5 border border-bone-white/10">
                    <span className="text-bone-white/50 block text-[10px] tracking-widest uppercase mb-1">
                      CARRIER TRACKING NUMBER
                    </span>
                    <span className="text-bone-white font-mono text-xs select-all">
                      {(order.fulfillments[0] as any).labels[0].tracking_number}
                    </span>
                  </div>
                ) : (
                  <div className="mt-4 p-3.5 bg-bone-white/[0.02] border border-bone-white/10">
                    <span className="text-[11px] text-bone-white/50 block">
                      Tracking reference will activate once the package is scanned by our courier partner.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3. Payment Details Card */}
          <div className="border border-bone-white/10 bg-ink-black/40 p-5 sm:p-7">
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-bone-white/10">
              <HugeiconsIcon icon={CreditCardIcon} size={18} className="text-bone-white/70" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-bone-white/80">
                PAYMENT INFORMATION
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-mono">
              <div data-testid="payment-method">
                <span className="text-bone-white/40 uppercase tracking-widest block mb-2">
                  PAYMENT METHOD
                </span>
                <p className="text-bone-white font-normal text-sm uppercase">
                  {paymentProviderTitle}
                </p>
                {Boolean((payment?.data as any)?.card_last4) && (
                  <p className="text-bone-white/60 mt-1">
                    CARD ENDING IN &bull;&bull;&bull;&bull; {String((payment?.data as any)?.card_last4)}
                  </p>
                )}
              </div>

              <div>
                <span className="text-bone-white/40 uppercase tracking-widest block mb-2">
                  PAYMENT STATUS
                </span>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 text-[10px] font-mono tracking-widest uppercase text-bone-white/80">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      order.payment_status === "captured" ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                  <span>
                    {order.payment_status === "captured"
                      ? "PAID IN FULL"
                      : formatStatus(order.payment_status)}
                  </span>
                </div>
                <p className="text-bone-white/50 text-[11px] mt-2">
                  CURRENCY: {order.currency_code.toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Financial Summary + Support Card */}
        <div className="lg:col-span-4 flex flex-col gap-y-6 lg:sticky lg:top-32">
          {/* Order Financial Breakdown */}
          <div className="border border-bone-white/10 bg-ink-black/60 p-6 sm:p-7 flex flex-col gap-y-5">
            <div className="pb-3 border-b border-bone-white/10">
              <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
                SUMMARY
              </span>
              <h3 className="text-base font-light text-bone-white uppercase tracking-wider">
                PAYMENT BREAKDOWN
              </h3>
            </div>

            <div className="flex flex-col gap-y-3 text-xs font-mono">
              <div className="flex items-center justify-between text-bone-white/70">
                <span>SUBTOTAL</span>
                <span className="text-bone-white">
                  {convertToLocale({
                    amount: subtotal,
                    currency_code: order.currency_code,
                  })}
                </span>
              </div>

              {discountTotal > 0 && (
                <div className="flex items-center justify-between text-emerald-400">
                  <span>DISCOUNT</span>
                  <span>
                    -{" "}
                    {convertToLocale({
                      amount: discountTotal,
                      currency_code: order.currency_code,
                    })}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-bone-white/70">
                <span>SHIPPING</span>
                <span className="text-bone-white">
                  {shippingTotal === 0
                    ? "FREE"
                    : convertToLocale({
                        amount: shippingTotal,
                        currency_code: order.currency_code,
                      })}
                </span>
              </div>

              <div className="flex items-center justify-between text-bone-white/70">
                <span>TAXES</span>
                <span className="text-bone-white">
                  {taxTotal === 0
                    ? "INCLUDED"
                    : convertToLocale({
                        amount: taxTotal,
                        currency_code: order.currency_code,
                      })}
                </span>
              </div>

              <div className="pt-4 border-t border-bone-white/15 flex items-baseline justify-between">
                <span className="text-xs font-mono tracking-widest uppercase text-bone-white font-medium">
                  TOTAL PAID
                </span>
                <span className="text-2xl font-normal text-bone-white font-mono">
                  {convertToLocale({
                    amount: total,
                    currency_code: order.currency_code,
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Assistance & Exchange Card */}
          <div className="border border-bone-white/10 bg-ink-black/40 p-6 flex flex-col gap-y-4">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={CustomerService01Icon} size={16} className="text-bone-white/60" />
              <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase">
                SUPPORT & ASSISTANCE
              </span>
            </div>

            <h4 className="text-sm font-light text-bone-white uppercase tracking-wider">
              7-DAY SIZE EXCHANGES
            </h4>

            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              If the fit or size isn&apos;t sitting right, exchange for your preferred size within 7 days of delivery.
            </p>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href="mailto:support@theaddict.store"
                className="w-full h-11 border border-bone-white/20 hover:border-bone-white bg-transparent text-bone-white font-mono text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <HugeiconsIcon icon={CustomerService01Icon} size={14} />
                <span>CONTACT SUPPORT</span>
              </a>

              <LocalizedClientLink
                href="/contact"
                className="w-full h-11 border border-bone-white/10 hover:bg-bone-white/5 text-bone-white/70 hover:text-bone-white font-mono text-xs tracking-wider uppercase transition-colors flex items-center justify-center text-center"
              >
                HELP & RETURNS POLICY
              </LocalizedClientLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Dedicated A4 Single-Page Printable Tax Invoice (rendered on print only) */}
    <PrintableInvoice
      order={order}
      subtotal={subtotal}
      total={total}
      discountTotal={discountTotal}
      shippingTotal={shippingTotal}
      taxTotal={taxTotal}
      paymentProviderTitle={paymentProviderTitle}
    />
  </>
  )
}

export default OrderDetailsTemplate
