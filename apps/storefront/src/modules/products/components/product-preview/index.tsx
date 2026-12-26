import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"
import WishlistButton from "../wishlist-button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group relative flex flex-col h-full bg-ink-black text-white cursor-pointer"
    >
      {/* Top Image Container - static border, NO hover border change */}
      <div className="relative w-full overflow-hidden bg-ink-black border border-bone-white/10">
        {/* Wishlist Button floating top-right */}
        <div className="absolute top-3 right-3 z-20">
          <WishlistButton
            productId={product.id}
            className="rounded-none shadow-lg bg-ink-black/70 hover:bg-bone-white hover:text-ink-black border border-bone-white/20 transition-all duration-200"
          />
        </div>

        {/* Thumbnail Image without nested border */}
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="3:4"
          isFeatured={isFeatured}
          className="border-0"
        />

        {/* Subtle Bottom Hover Reveal inside Image */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-ink-black/95 via-ink-black/60 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 z-10 pointer-events-none">
          <span className="text-[11px] font-normal tracking-[0.2em] text-bone-white uppercase">
            VIEW PIECE
          </span>
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={16}
            className="text-bone-white transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>

      {/* Info Block Below Image */}
      <div className="pt-3.5 pb-2 px-1 flex flex-col flex-1 justify-between gap-1.5">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block">
            THE ADDICT &bull; 2026
          </span>
          <h3
            className="text-sm sm:text-base font-normal !text-white text-white uppercase tracking-wide truncate mt-0.5"
            style={{ color: "#FFFFFF" }}
            data-testid="product-title"
          >
            {product.title}
          </h3>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="text-sm font-normal !text-white text-white">
            {cheapestPrice ? (
              <PreviewPrice price={cheapestPrice} />
            ) : (
              <span className="text-bone-white/40 text-xs font-normal">
                PRICE UNAVAILABLE
              </span>
            )}
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
