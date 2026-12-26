"use client"

import { clx } from "@medusajs/ui"
import { updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"

import ErrorMessage from "@modules/checkout/components/error-message"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"
import Thumbnail from "@modules/products/components/thumbnail"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

type ItemProps = {
 item: HttpTypes.StoreCartLineItem
 type?: "full" | "preview"
 currencyCode: string
}

const Item = ({ item, type = "full", currencyCode }: ItemProps) => {
 const router = useRouter()
 const [updating, setUpdating] = useState(false)
 const [error, setError] = useState<string | null>(null)
 const [optimisticQuantity, setOptimisticQuantity] = useState(item.quantity)

 useEffect(() => {
  setOptimisticQuantity(item.quantity)
 }, [item.quantity])

 const changeQuantity = async (quantity: number) => {
  setError(null)
  setUpdating(true)
  const prevQty = optimisticQuantity
  setOptimisticQuantity(quantity)

  try {
   await updateLineItem({
    lineId: item.id,
    quantity,
   })
   router.refresh()
  } catch (err: any) {
   setOptimisticQuantity(prevQty)
   setError(err.message || "Failed to update quantity")
  } finally {
   setUpdating(false)
  }
 }

 // TODO: Update this to grab the actual max inventory
 const maxQtyFromInventory = 10
 const maxQuantity = item.variant?.manage_inventory ? 10 : maxQtyFromInventory

 if (type === "preview") {
  return (
   <div className="flex gap-x-4 py-4 border-b border-bone-white/10 last:border-0" data-testid="product-row">
    <LocalizedClientLink
     href={`/products/${item.product_handle}`}
     className="w-16 shrink-0 border border-bone-white/10"
    >
     <Thumbnail
      thumbnail={item.thumbnail}
      images={item.variant?.product?.images}
      size="square"
     />
    </LocalizedClientLink>
    <div className="flex flex-col justify-between flex-1">
     <div className="flex flex-col gap-y-1">
      <span className="text-sm font-normal text-bone-white line-clamp-2" data-testid="product-title">
       {item.product_title}
      </span>
      <LineItemOptions variant={item.variant} data-testid="product-variant" />
     </div>
     <div className="flex items-center gap-x-2 text-sm text-bone-white/60">
      <span>{item.quantity}x</span>
      <LineItemUnitPrice item={item} style="tight" currencyCode={currencyCode} />
     </div>
    </div>
    <div className="flex flex-col items-end justify-center">
     <LineItemPrice item={item} style="tight" currencyCode={currencyCode} />
    </div>
   </div>
  )
 }

 return (
  <>
   {/* Mobile Layout: Luxury streetwear stacked card */}
   <div
    className="flex sm:hidden flex-col gap-4 p-4 border border-bone-white/10 bg-bone-white/[0.015] mb-4 last:mb-0"
    data-testid="product-row"
   >
    <div className="flex gap-4">
     <LocalizedClientLink
      href={`/products/${item.product_handle}`}
      className="w-20 aspect-[3/4] shrink-0 border border-bone-white/10 overflow-hidden block bg-ink-black"
     >
      <Thumbnail
       thumbnail={item.thumbnail}
       images={item.variant?.product?.images}
       size="square"
      />
     </LocalizedClientLink>
     <div className="flex flex-col justify-between flex-1 min-w-0">
      <div className="flex flex-col gap-y-1">
       <LocalizedClientLink
        href={`/products/${item.product_handle}`}
        className="text-xs font-normal text-white uppercase tracking-wider line-clamp-2 hover:opacity-80 transition-opacity"
        data-testid="product-title"
       >
        {item.product_title}
       </LocalizedClientLink>
       <div className="text-[11px] font-mono text-bone-white/60">
        <LineItemOptions variant={item.variant} data-testid="product-variant" />
       </div>
      </div>
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-bone-white/5">
       <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40">
        TOTAL
       </span>
       <div className="font-mono text-xs text-white">
        <LineItemPrice
         item={item}
         style="tight"
         currencyCode={currencyCode}
        />
       </div>
      </div>
     </div>
    </div>

    <div className="flex items-center justify-between pt-3 border-t border-bone-white/10">
     <DeleteButton
      id={item.id}
      data-testid="product-delete-button"
      className="text-[10px] uppercase font-mono tracking-widest text-bone-white/40 hover:text-red-400 transition-colors flex items-center gap-1.5"
     >
      REMOVE
     </DeleteButton>

     <div className="flex items-center border border-bone-white/20 bg-ink-black text-bone-white h-9 w-28">
      <button
       onClick={() => changeQuantity(optimisticQuantity - 1)}
       disabled={optimisticQuantity <= 1 || updating}
       className="flex-1 h-full flex items-center justify-center text-base hover:bg-bone-white hover:text-ink-black transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-bone-white cursor-pointer"
       data-testid="product-quantity-minus"
       aria-label="Decrease quantity"
      >
       −
      </button>
      <span
       className="flex-1 text-center font-mono text-xs border-x border-bone-white/20 h-full flex items-center justify-center gap-1"
       data-testid="product-quantity"
      >
       {updating && (
        <span className="animate-spin flex items-center justify-center">
         <Spinner />
        </span>
       )}
       <span>{optimisticQuantity}</span>
      </span>
      <button
       onClick={() => changeQuantity(optimisticQuantity + 1)}
       disabled={optimisticQuantity >= maxQuantity || updating}
       className="flex-1 h-full flex items-center justify-center text-base hover:bg-bone-white hover:text-ink-black transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-bone-white cursor-pointer"
       data-testid="product-quantity-plus"
       aria-label="Increase quantity"
      >
       +
      </button>
     </div>
    </div>
    <ErrorMessage error={error} data-testid="product-error-message" />
   </div>

   {/* Desktop Layout: Sleek architectural grid row */}
   <div
    className="hidden sm:grid grid-cols-[80px_1fr_auto_auto_auto] gap-6 py-6 border-b border-bone-white/10 last:border-0 items-center group"
    data-testid="product-row"
   >
    {/* 1. Thumbnail */}
    <LocalizedClientLink
     href={`/products/${item.product_handle}`}
     className="w-20 aspect-[3/4] shrink-0 border border-bone-white/10 overflow-hidden block bg-ink-black group-hover:border-bone-white/30 transition-colors"
    >
     <Thumbnail
      thumbnail={item.thumbnail}
      images={item.variant?.product?.images}
      size="square"
     />
    </LocalizedClientLink>

    {/* 2. Product Details */}
    <div className="flex flex-col gap-y-1.5 min-w-0 pr-4">
     <LocalizedClientLink
      href={`/products/${item.product_handle}`}
      className="text-sm font-normal text-white uppercase tracking-wider hover:opacity-80 transition-opacity truncate block"
      data-testid="product-title"
     >
      {item.product_title}
     </LocalizedClientLink>
     <div className="text-[11px] font-mono text-bone-white/60">
      <LineItemOptions variant={item.variant} data-testid="product-variant" />
     </div>
     <div className="mt-1">
      <DeleteButton
       id={item.id}
       data-testid="product-delete-button"
       className="text-[10px] uppercase font-mono tracking-widest text-bone-white/40 hover:text-red-400 transition-colors"
      >
       REMOVE
      </DeleteButton>
     </div>
    </div>

    {/* 3. Quantity Stepper */}
    <div className="flex flex-col gap-y-2 items-center w-32">
     <div className="flex items-center border border-bone-white/20 hover:border-bone-white/40 transition-colors h-10 w-28 bg-ink-black text-bone-white">
      <button
       onClick={() => changeQuantity(optimisticQuantity - 1)}
       disabled={optimisticQuantity <= 1 || updating}
       className="flex-1 h-full flex items-center justify-center text-lg hover:bg-bone-white hover:text-ink-black transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-bone-white cursor-pointer"
       data-testid="product-quantity-minus"
       aria-label="Decrease quantity"
      >
       −
      </button>
      <span
       className="flex-1 text-center font-mono text-xs border-x border-bone-white/20 h-full flex items-center justify-center gap-1.5"
       data-testid="product-quantity"
      >
       {updating && (
        <span className="animate-spin flex items-center justify-center">
         <Spinner />
        </span>
       )}
       <span>{optimisticQuantity}</span>
      </span>
      <button
       onClick={() => changeQuantity(optimisticQuantity + 1)}
       disabled={optimisticQuantity >= maxQuantity || updating}
       className="flex-1 h-full flex items-center justify-center text-lg hover:bg-bone-white hover:text-ink-black transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-bone-white cursor-pointer"
       data-testid="product-quantity-plus"
       aria-label="Increase quantity"
      >
       +
      </button>
     </div>
     <ErrorMessage error={error} data-testid="product-error-message" />
    </div>

    {/* 4. Unit Price */}
    <div className="flex w-24 items-center justify-end font-mono text-xs text-bone-white/60">
     <LineItemUnitPrice
      item={item}
      style="tight"
      currencyCode={currencyCode}
     />
    </div>

    {/* 5. Total Price */}
    <div className="w-24 flex items-center justify-end font-mono text-sm text-white font-medium">
     <LineItemPrice
      item={item}
      style="tight"
      currencyCode={currencyCode}
     />
    </div>
   </div>
  </>
 )
}

export default Item
