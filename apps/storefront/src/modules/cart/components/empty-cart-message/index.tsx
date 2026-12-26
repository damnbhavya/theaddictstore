import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ShoppingBag01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"

const EmptyCartMessage = () => {
  return (
    <div
      className="py-24 sm:py-32 px-4 flex flex-col justify-center items-center text-center max-w-xl mx-auto"
      data-testid="empty-cart-message"
    >
      <div className="w-16 h-16 rounded-full border border-bone-white/15 bg-bone-white/[0.03] flex items-center justify-center text-bone-white/60 mb-6 shadow-inner">
        <HugeiconsIcon icon={ShoppingBag01Icon} size={28} />
      </div>

      <span className="text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-2 block">
        BAG STATUS &bull; 0 PIECES
      </span>

      <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-bone-white uppercase tracking-tight mb-4 font-sans">
        YOUR BAG IS EMPTY
      </h1>

      <p className="text-xs sm:text-sm text-bone-white/60 font-light leading-relaxed mb-8 max-w-md">
        You haven&apos;t added any pieces to your bag yet. Explore our latest drop of heavyweight raw denim and contemporary streetwear essentials.
      </p>

      <LocalizedClientLink href="/store">
        <button
          type="button"
          className="inline-flex items-center gap-3 px-8 py-4 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all text-xs font-normal uppercase tracking-[0.2em] cursor-pointer group shadow-lg"
        >
          <span>EXPLORE PIECES</span>
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </LocalizedClientLink>
    </div>
  )
}

export default EmptyCartMessage
