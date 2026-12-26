import { listProductsWithSort } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import ProductPreview from "@modules/products/components/product-preview"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

const PRODUCT_LIMIT = 12

type PaginatedProductsParams = {
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
  order?: string
}

export default async function PaginatedProducts({
  sortBy,
  page,
  collectionId,
  categoryId,
  productsIds,
  countryCode,
}: {
  sortBy?: SortOptions
  page: number
  collectionId?: string
  categoryId?: string
  productsIds?: string[]
  countryCode: string
}) {
  const queryParams: PaginatedProductsParams = {
    limit: 12,
  }

  if (collectionId) {
    queryParams["collection_id"] = [collectionId]
  }

  if (categoryId) {
    queryParams["category_id"] = [categoryId]
  }

  if (productsIds) {
    queryParams["id"] = productsIds
  }

  if (sortBy === "created_at") {
    queryParams["order"] = "created_at"
  }

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const {
    response: { products, count },
  } = await listProductsWithSort({
    page,
    queryParams,
    sortBy,
    countryCode,
  })

  const totalPages = Math.ceil(count / PRODUCT_LIMIT)

  if (!products.length) {
    return (
      <div className="w-full py-24 sm:py-32 flex flex-col items-center justify-center text-center border border-bone-white/10 bg-ink-black/60 p-8 my-6">
        <span className="text-[11px] font-mono text-bone-white/40 tracking-widest uppercase mb-3">
          [ STORE NOTICE ]
        </span>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-bone-white uppercase tracking-tight">
          NO PIECES FOUND
        </h3>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light mt-2 max-w-md">
          There are currently no pieces available in this view. Browse our complete catalog or check back for new drops.
        </p>
        <div className="mt-8">
          <LocalizedClientLink
            href="/store"
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-bone-white text-bone-white text-xs font-normal tracking-[0.2em] uppercase hover:bg-bone-white hover:text-ink-black transition-all duration-300"
          >
            <span>VIEW ALL PIECES</span>
            <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
          </LocalizedClientLink>
        </div>
      </div>
    )
  }

  return (
    <>
      <ul
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 w-full"
        data-testid="products-list"
      >
        {products.map((p) => {
          return (
            <li key={p.id}>
              <ProductPreview product={p} region={region} />
            </li>
          )
        })}
      </ul>
      {totalPages > 1 && (
        <Pagination
          data-testid="product-pagination"
          page={page}
          totalPages={totalPages}
        />
      )}
    </>
  )
}
