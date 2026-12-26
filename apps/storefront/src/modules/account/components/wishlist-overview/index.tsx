"use client"

import { useState } from "react"
import { HttpTypes } from "@medusajs/types"
import { WishlistItem, removeFromWishlist } from "@lib/data/wishlist"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { addToCart } from "@lib/data/cart"
import { useParams } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { FavouriteIcon, Delete02Icon, ShoppingBag01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"

type WishlistOverviewProps = {
  items: WishlistItem[]
  products: HttpTypes.StoreProduct[]
}

const WishlistOverview = ({ items, products }: WishlistOverviewProps) => {
  const { countryCode } = useParams()
  const [localItems, setLocalItems] = useState(items)
  const [removing, setRemoving] = useState<Record<string, boolean>>({})
  const [adding, setAdding] = useState<Record<string, boolean>>({})

  const handleRemove = async (itemId: string) => {
    setRemoving((prev) => ({ ...prev, [itemId]: true }))
    const res = await removeFromWishlist(itemId)
    if (res.success) {
      setLocalItems((prev) => prev.filter((item) => item.id !== itemId))
    }
    setRemoving((prev) => ({ ...prev, [itemId]: false }))
  }

  const handleAddToCart = async (product: HttpTypes.StoreProduct, variantId?: string | null) => {
    const variantToAdd = variantId
      ? product.variants?.find((v) => v.id === variantId)
      : product.variants?.[0]

    if (!variantToAdd) return

    setAdding((prev) => ({ ...prev, [product.id]: true }))
    await addToCart({
      variantId: variantToAdd.id,
      quantity: 1,
      countryCode: countryCode as string,
    })
    setAdding((prev) => ({ ...prev, [product.id]: false }))
  }

  if (localItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 border border-bone-white/10 bg-ink-black/40 text-center gap-y-4">
        <div className="w-14 h-14 rounded-full bg-bone-white/5 border border-bone-white/10 flex items-center justify-center text-bone-white/50 mb-2">
          <HugeiconsIcon icon={FavouriteIcon} size={24} />
        </div>
        <h2 className="text-xl sm:text-2xl font-light text-bone-white uppercase tracking-tight">
          YOUR WISHLIST IS EMPTY
        </h2>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light max-w-sm leading-relaxed">
          Save your favorite items while browsing to find them easily later.
        </p>
        <LocalizedClientLink href="/store" className="mt-2">
          <button
            type="button"
            className="h-12 px-8 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white font-mono text-xs tracking-widest uppercase transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>BROWSE STORE</span>
            <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
          </button>
        </LocalizedClientLink>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-y-4">
      {localItems.map((item) => {
        const product = products.find((p) => p.id === item.product_id)
        if (!product) return null

        const variant = item.variant_id
          ? product.variants?.find((v) => v.id === item.variant_id)
          : product.variants?.[0]

        let price = ""
        if (variant && "calculated_price" in variant && variant.calculated_price) {
          const calculatedPrice = variant.calculated_price as any
          price =
            calculatedPrice.calculated_amount !== undefined
              ? `${calculatedPrice.currency_code.toUpperCase()} ${calculatedPrice.calculated_amount}`
              : ""
        } else if (product.variants && product.variants.length > 0) {
          const firstVariant = product.variants[0]
          if ("calculated_price" in firstVariant && firstVariant.calculated_price) {
            const calculatedPrice = firstVariant.calculated_price as any
            price =
              calculatedPrice.calculated_amount !== undefined
                ? `${calculatedPrice.currency_code.toUpperCase()} ${calculatedPrice.calculated_amount}`
                : ""
          }
        }

        return (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row gap-5 p-5 sm:p-6 border border-bone-white/10 bg-ink-black/40 hover:border-bone-white/20 transition-all items-start sm:items-center justify-between"
          >
            <div className="flex items-center gap-4 min-w-0">
              <LocalizedClientLink
                href={`/products/${product.handle}`}
                className="w-20 h-24 shrink-0 block border border-bone-white/10 bg-ink-black/80 overflow-hidden"
              >
                <Thumbnail
                  thumbnail={product.thumbnail}
                  images={product.images}
                  size="full"
                />
              </LocalizedClientLink>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
                  SAVED ITEM
                </span>
                <LocalizedClientLink href={`/products/${product.handle}`}>
                  <h3 className="text-sm sm:text-base font-light text-bone-white uppercase tracking-wider hover:text-bone-white/80 transition-colors truncate">
                    {product.title}
                  </h3>
                </LocalizedClientLink>
                {variant && variant.title && variant.title !== "Default Variant" && (
                  <p className="text-xs font-mono text-bone-white/50 uppercase mt-0.5">
                    {variant.title}
                  </p>
                )}
                {price && (
                  <p className="text-xs sm:text-sm font-mono text-bone-white mt-1.5 font-normal">
                    {price}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-bone-white/10">
              <button
                type="button"
                disabled={adding[product.id]}
                className="flex-1 sm:flex-none h-11 px-5 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                onClick={() => handleAddToCart(product, item.variant_id)}
              >
                <HugeiconsIcon icon={ShoppingBag01Icon} size={15} />
                <span>{adding[product.id] ? "ADDING..." : "ADD TO BAG"}</span>
              </button>

              <button
                type="button"
                disabled={removing[item.id]}
                className="h-11 px-4 bg-transparent text-bone-white/60 border border-bone-white/15 hover:border-red-500/50 hover:text-red-400 transition-colors text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                onClick={() => handleRemove(item.id)}
                title="Remove from wishlist"
              >
                <HugeiconsIcon icon={Delete02Icon} size={15} />
                <span className="sm:hidden">REMOVE</span>
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default WishlistOverview
