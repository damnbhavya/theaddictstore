import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full bg-ink-black text-bone-white min-h-screen flex flex-col">
      {/* Top Distraction-Free Luxury Checkout Bar */}
      <header className="sticky top-0 z-50 bg-ink-black/90 black-glass border-b border-bone-white/10 px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-2 sm:py-2.5">
        <nav className="w-full flex items-center justify-between">
          {/* Left: Back to Cart */}
          <div className="flex-1 basis-0 flex items-center">
            <LocalizedClientLink
              href="/cart"
              className="inline-flex items-center gap-2 text-xs md:text-sm font-mono tracking-widest text-bone-white/70 hover:text-white uppercase transition-colors group"
              data-testid="back-to-cart-link"
            >
              <HugeiconsIcon
                icon={ArrowLeft02Icon}
                size={16}
                className="transition-transform group-hover:-translate-x-1"
              />
              <span className="hidden sm:inline">RETURN TO BAG</span>
              <span className="sm:hidden">BAG</span>
            </LocalizedClientLink>
          </div>

          {/* Center: Brand Wordmark (Exact size & typography as main nav) */}
          <div className="flex items-center justify-center">
            <LocalizedClientLink
              href="/"
              className="flex items-center !text-white text-white"
              style={{ color: "#FFFFFF" }}
              data-testid="store-link"
            >
              <span
                className="text-xs sm:text-sm md:text-base lg:text-lg font-light tracking-[0.14em] sm:tracking-[0.2em] !text-white text-white uppercase select-none transition-opacity hover:opacity-80 font-sans whitespace-nowrap"
                style={{ color: "#FFFFFF" }}
              >
                THE ADDICT STORE
              </span>
            </LocalizedClientLink>
          </div>

          {/* Right: Balanced Spacer */}
          <div className="flex-1 basis-0 flex items-center justify-end" />
        </nav>
      </header>

      {/* Main Checkout Viewport */}
      <main className="flex-1 relative w-full" data-testid="checkout-container">
        {children}
      </main>
    </div>
  )
}

