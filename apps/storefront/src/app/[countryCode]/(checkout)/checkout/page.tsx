import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Checkout | The Addict Store",
  description: "Secure checkout and express dispatch for your order.",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()
  const totalItems =
    cart.items?.reduce((acc, item) => acc + item.quantity, 0) || 0

  return (
    <div
      className="w-full min-h-screen px-6 sm:px-10 md:px-16 lg:px-20 py-10 md:py-14 bg-ink-black text-bone-white"
      data-testid="checkout-page"
    >
      <div className="w-full max-w-[1920px] mx-auto flex flex-col">
        {/* Top Header & Breadcrumbs */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-4">
            <LocalizedClientLink
              href="/"
              className="hover:text-bone-white transition-colors"
            >
              HOME
            </LocalizedClientLink>
            <span>/</span>
            <LocalizedClientLink
              href="/cart"
              className="hover:text-bone-white transition-colors"
            >
              BAG
            </LocalizedClientLink>
            <span>/</span>
            <span className="text-bone-white">CHECKOUT</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-bone-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rust-pop" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-bone-white/70">
                  {totalItems} {totalItems === 1 ? "PIECE" : "PIECES"} IN DISPATCH QUEUE
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-bone-white uppercase tracking-tight leading-none font-sans">
                CHECKOUT &amp; DISPATCH
              </h1>
            </div>

            <div className="text-xs font-mono text-bone-white/50 tracking-wider">
              PAN-INDIA EXPRESS &bull; 7-DAY EXCHANGES
            </div>
          </div>
        </div>

        {/* 12-Column Responsive Checkout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Checkout Accordion Steps (8 cols) */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
            <PaymentWrapper cart={cart}>
              <CheckoutForm cart={cart} customer={customer} />
            </PaymentWrapper>
          </div>

          {/* Right Column: Sticky Order Summary (4 cols) */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <CheckoutSummary cart={cart} />
          </div>
        </div>

        {/* Bottom Store Brand Pillars Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 pt-16 border-t border-bone-white/10 text-center md:text-left">
          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              01 &bull; MATERIAL
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              RAW TEXTURED DENIM
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              Engineered with heavyweight cotton twill built to hold its structured silhouette through years of wear.
            </p>
          </div>

          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              02 &bull; LOGISTICS
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              PAN-INDIA EXPRESS
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              Express air dispatch with real-time end-to-end tracking to all serviceable pin codes across India.
            </p>
          </div>

          <div>
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              03 &bull; ASSURANCE
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              7-DAY SIZE EXCHANGES
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              If the fit isn&apos;t 100% right, exchange for your preferred size within 7 days of delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

