import { Metadata } from "next"
import { notFound } from "next/navigation"

import { retrieveCustomer } from "@lib/data/customer"
import { getWishlist } from "@lib/data/wishlist"
import WishlistOverview from "@modules/account/components/wishlist-overview"

import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"

export const metadata: Metadata = {
  title: "Wishlist | The Addict Store",
  description: "View and manage your saved items.",
}

export default async function Wishlist({
  params,
}: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await params
  const customer = await retrieveCustomer().catch(() => null)

  if (!customer) {
    notFound()
  }

  const { wishlist_items } = await getWishlist(customer.id)

  let products: HttpTypes.StoreProduct[] = []

  if (wishlist_items.length > 0) {
    const productIds = wishlist_items.map((item) => item.product_id)
    const { response } = await listProducts({
      queryParams: {
        id: productIds,
      },
      countryCode,
    })
    products = response.products
  }

  return (
    <div className="w-full flex flex-col gap-y-8" data-testid="wishlist-page-wrapper">
      <div className="pb-4 border-b border-bone-white/10">
        <h1 className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight">
          WISHLIST
        </h1>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light mt-1 max-w-xl">
          Items you&apos;ve saved while browsing. Add them to your bag whenever you&apos;re ready.
        </p>
      </div>

      <div>
        <WishlistOverview items={wishlist_items} products={products} />
      </div>
    </div>
  )
}
