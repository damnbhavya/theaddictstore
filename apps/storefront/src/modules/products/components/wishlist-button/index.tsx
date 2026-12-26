"use client"

import { useState, useEffect } from "react"
import { addToWishlist, removeFromWishlist, checkWishlistStatus } from "@lib/data/wishlist"
import { toast } from "sonner"
import { useRouter, useParams } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { FavouriteIcon } from "@hugeicons/core-free-icons"

export default function WishlistButton({
  productId,
  variantId,
  className,
}: {
  productId: string
  variantId?: string | null
  className?: string
}) {
  const router = useRouter()
  const params = useParams()
  const countryCode = (params?.countryCode as string) || "us"

  const [inWishlist, setInWishlist] = useState(false)
  const [itemId, setItemId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    checkWishlistStatus(productId).then((status) => {
      if (isMounted) {
        setInWishlist(status.inWishlist)
        setItemId(status.itemId || null)
        setIsLoading(false)
      }
    })
    return () => {
      isMounted = false
    }
  }, [productId])

  const toggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isLoading) return

    setIsLoading(true)

    if (inWishlist && itemId) {
      const res = await removeFromWishlist(itemId)
      if (res.success) {
        setInWishlist(false)
        setItemId(null)
        toast.info("Removed from wishlist", { duration: 3000 })
      } else {
        toast.error(res.error || "Failed to remove from wishlist", { duration: 3000 })
      }
    } else {
      const res = await addToWishlist({
        product_id: productId,
        variant_id: variantId || undefined,
      })
      if (res.success) {
        if (res.already_exists) {
          toast.info("Item is already in your wishlist", { duration: 3000 })
        } else {
          toast.success("Added to wishlist", { duration: 3000 })
          setInWishlist(true)
          if (res.item) {
            setItemId(res.item.id)
          }
        }
      } else {
        if (res.error?.includes("logged in")) {
          router.push(`/${countryCode}/account`)
        } else {
          toast.error(res.error || "Failed to add to wishlist", { duration: 3000 })
        }
      }
    }

    setIsLoading(false)
  }

  return (
    <button
      onClick={toggleWishlist}
      disabled={isLoading}
      className={`w-10 h-10 flex items-center justify-center bg-ui-bg backdrop-blur-md border ${
        inWishlist
          ? "border-ui-red text-ui-red"
          : "border-bone-white/20 text-bone-white"
      } hover:bg-ui-red hover:text-white hover:border-ui-red transition-colors ${className}`}
      aria-label="Toggle Wishlist"
    >
      <HugeiconsIcon
        icon={FavouriteIcon}
        size={20}
        fill={inWishlist ? "currentColor" : "none"}
      />
    </button>
  )
}
