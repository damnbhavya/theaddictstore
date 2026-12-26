import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import ProductPreview from "../product-preview"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const queryParams: HttpTypes.StoreProductListParams = {
    limit: 4,
  }

  if (region?.id) {
    queryParams.region_id = region.id
  }
  if (product.collection_id) {
    queryParams.collection_id = [product.collection_id]
  }
  if (product.tags) {
    queryParams.tag_id = product.tags
      .map((t) => t.id)
      .filter(Boolean) as string[]
  }
  queryParams.is_giftcard = false

  const products = await listProducts({
    queryParams,
    countryCode,
  }).then(({ response }) => {
    return response.products.filter(
      (responseProduct) => responseProduct.id !== product.id
    )
  })

  if (!products.length) {
    return null
  }

  return (
    <div className="w-full">
      <div className="flex flex-col mb-10 pb-6 border-b border-bone-white/10">
        <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase mb-2">
          COMPLETE THE FIT
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-light text-bone-white uppercase tracking-tight"
            style={{ color: "#FFFFFF" }}
          >
            YOU MIGHT ALSO LIKE
          </h2>
          <p
            className="text-xs sm:text-sm text-bone-white/60 font-light tracking-wider uppercase"
            style={{ color: "rgba(255, 255, 255, 0.6)" }}
          >
            CURATED SELECTIONS BUILT FOR THIS FIT
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
        {products.map((p) => (
          <li key={p.id}>
            <ProductPreview region={region} product={p} />
          </li>
        ))}
      </ul>
    </div>
  )
}
