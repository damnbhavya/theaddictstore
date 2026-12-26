import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const totalItems =
    cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0

  return (
    <div
      className="flex flex-col pt-28 sm:pt-32 md:pt-36 pb-20 w-full px-6 sm:px-10 md:px-16 lg:px-20 bg-ink-black text-bone-white min-h-screen"
      data-testid="cart-container"
    >
      <div className="w-full max-w-[1920px] mx-auto flex-1 flex flex-col">
        {/* Top Header & Breadcrumbs */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-4">
            <LocalizedClientLink href="/" className="hover:text-bone-white transition-colors">
              HOME
            </LocalizedClientLink>
            <span>/</span>
            <span className="text-bone-white">CART</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-bone-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rust-pop" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-bone-white/70">
                  {totalItems} {totalItems === 1 ? "PIECE" : "PIECES"} IN BAG
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-bone-white uppercase tracking-tight leading-none font-sans">
                YOUR SHOPPING BAG
              </h1>
            </div>

            <div className="text-xs font-mono text-bone-white/50 tracking-wider">
              PAN-INDIA DISPATCH &bull; 7-DAY EXCHANGES
            </div>
          </div>
        </div>

        {/* Main Content: Cart Items or Empty State */}
        {cart?.items?.length ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 flex-1 items-start">
            {/* Left Column: Cart Items (8 cols on lg) */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
              {!customer && <SignInPrompt />}
              <div className="bg-ink-black/60 border border-bone-white/10 p-6 sm:p-8 backdrop-blur-md">
                <ItemsTemplate cart={cart} />
              </div>
            </div>

            {/* Right Column: Order Summary (5 cols on lg) */}
            <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-32">
              <div className="bg-ink-black/60 border border-bone-white/10 p-6 sm:p-8 backdrop-blur-md">
                {cart && cart.region && <Summary cart={cart as any} />}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center">
            <EmptyCartMessage />
          </div>
        )}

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
              Express dispatch with end-to-end tracked delivery to all serviceable pin codes across India.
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

export default CartTemplate
