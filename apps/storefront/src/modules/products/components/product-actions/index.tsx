"use client"

import { addToCart } from "@lib/data/cart"
import { useIntersection } from "@lib/hooks/use-in-view"
import { HttpTypes } from "@medusajs/types"
import OptionSelect from "@modules/products/components/product-actions/option-select"
import { isEqual } from "lodash"
import { useParams, usePathname, useSearchParams, useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import ProductPrice from "../product-price"
import MobileActions from "./mobile-actions"
import WishlistButton from "../wishlist-button"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  DeliveryTruck01Icon,
  Exchange01Icon,
  SecurityCheckIcon,
} from "@hugeicons/core-free-icons"

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce((acc: Record<string, string>, varopt: any) => {
    acc[varopt.option_id] = varopt.value
    return acc
  }, {})
}

export default function ProductActions({
  product,
  disabled,
}: ProductActionsProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [options, setOptions] = useState<Record<string, string | undefined>>({})
  const [isAdding, setIsAdding] = useState(false)
  const countryCode = useParams().countryCode as string

  // Preselect options if there is only 1 variant
  useEffect(() => {
    if (product.variants?.length === 1) {
      const variantOptions = optionsAsKeymap(product.variants[0].options)
      setOptions(variantOptions ?? {})
    }
  }, [product.variants])

  const selectedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) {
      return
    }

    return product.variants.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  const setOptionValue = (optionId: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [optionId]: value,
    }))
  }

  const isValidVariant = useMemo(() => {
    return product.variants?.some((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    const value = isValidVariant ? selectedVariant?.id : null

    if (params.get("v_id") === value) {
      return
    }

    if (value) {
      params.set("v_id", value)
    } else {
      params.delete("v_id")
    }

    router.replace(pathname + "?" + params.toString())
  }, [selectedVariant, isValidVariant])

  const inStock = useMemo(() => {
    if (selectedVariant && !selectedVariant.manage_inventory) {
      return true
    }
    if (selectedVariant?.allow_backorder) {
      return true
    }
    if (
      selectedVariant?.manage_inventory &&
      (selectedVariant?.inventory_quantity || 0) > 0
    ) {
      return true
    }
    return false
  }, [selectedVariant])

  const actionsRef = useRef<HTMLDivElement>(null)
  const inView = useIntersection(actionsRef, "0px")

  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return null

    setIsAdding(true)
    try {
      await addToCart({
        variantId: selectedVariant.id,
        quantity: 1,
        countryCode,
      })
      router.refresh()
    } finally {
      setIsAdding(false)
    }
  }

  const allOptionsSelected = useMemo(() => {
    if (!product.options) return true
    return product.options.every((option) => !!options[option.id])
  }, [product.options, options])

  const isDisabled =
    !inStock ||
    !selectedVariant ||
    !!disabled ||
    isAdding ||
    !isValidVariant ||
    !allOptionsSelected

  return (
    <div className="flex flex-col gap-y-6" ref={actionsRef}>
      {/* Price Component */}
      <ProductPrice product={product} variant={selectedVariant} />

      <div className="h-px w-full bg-bone-white/10" />

      {/* Options Selector (Sizes / Colors) */}
      {(product.variants?.length ?? 0) > 1 && (
        <div className="flex flex-col gap-y-5">
          {(product.options || []).map((option) => (
            <div key={option.id}>
              <OptionSelect
                option={option}
                current={options[option.id]}
                updateOption={setOptionValue}
                title={option.title ?? ""}
                data-testid="product-options"
                disabled={!!disabled || isAdding}
              />
            </div>
          ))}
          <div className="h-px w-full bg-bone-white/10" />
        </div>
      )}

      {/* Action Buttons Suite */}
      <div className="flex flex-col gap-y-3 pt-2">
        {/* Primary Add to Cart Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isDisabled}
          className="group relative w-full h-14 bg-bone-white !text-ink-black text-ink-black font-normal text-xs sm:text-sm tracking-[0.2em] uppercase border border-bone-white hover:bg-transparent hover:!text-bone-white hover:text-bone-white transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed select-none"
          data-testid="add-product-button"
        >
          <span>
            {isAdding
              ? "ADDING TO BAG..."
              : !allOptionsSelected
              ? "SELECT YOUR SIZE"
              : !inStock || !isValidVariant
              ? "OUT OF STOCK"
              : "ADD TO BAG"}
          </span>
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>

        {/* Secondary Buy Now & Wishlist Row */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={async () => {
              await handleAddToCart()
              if (selectedVariant?.id) {
                router.push(`/${countryCode}/cart`)
              }
            }}
            disabled={isDisabled}
            className="flex-1 h-14 bg-transparent border border-bone-white/30 hover:border-bone-white text-bone-white font-normal text-xs sm:text-sm tracking-[0.2em] uppercase hover:bg-bone-white hover:!text-ink-black hover:text-ink-black transition-all duration-300 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed select-none"
          >
            INSTANT CHECKOUT
          </button>

          <WishlistButton
            productId={product.id}
            variantId={selectedVariant?.id}
            className="!w-14 !h-14 !bg-ink-black !border !border-bone-white/20 hover:!border-bone-white transition-colors shrink-0"
          />
        </div>
      </div>

      {/* Brand Standards & Confidence Strip */}
      <div className="border border-bone-white/10 bg-ink-black/50 p-4 mt-2 divide-y divide-bone-white/10 text-xs">
        <div className="flex items-center gap-3 pb-3">
          <HugeiconsIcon
            icon={DeliveryTruck01Icon}
            size={18}
            className="text-bone-white/60 shrink-0"
          />
          <span className="font-mono text-[11px] tracking-wider text-bone-white/80 uppercase">
            PAN-INDIA EXPRESS DISPATCH (3-5 BUSINESS DAYS)
          </span>
        </div>

        <div className="flex items-center gap-3 py-3">
          <HugeiconsIcon
            icon={Exchange01Icon}
            size={18}
            className="text-bone-white/60 shrink-0"
          />
          <span className="font-mono text-[11px] tracking-wider text-bone-white/80 uppercase">
            7-DAY HASSLE-FREE SIZE EXCHANGES
          </span>
        </div>

        <div className="flex items-center gap-3 pt-3">
          <HugeiconsIcon
            icon={SecurityCheckIcon}
            size={18}
            className="text-bone-white/60 shrink-0"
          />
          <span className="font-mono text-[11px] tracking-wider text-bone-white/80 uppercase">
            AUTHENTIC THE ADDICT STORE GARMENT
          </span>
        </div>
      </div>

      <MobileActions
        product={product}
        variant={selectedVariant}
        options={options}
        updateOptions={setOptionValue}
        inStock={inStock}
        handleAddToCart={handleAddToCart}
        isAdding={isAdding}
        show={!inView}
        optionsDisabled={!!disabled || isAdding}
      />
    </div>
  )
}
