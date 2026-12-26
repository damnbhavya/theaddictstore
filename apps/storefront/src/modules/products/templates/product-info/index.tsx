import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const collectionName = product.collection?.title || "ESSENTIALS"

  return (
    <div id="product-info" className="flex flex-col gap-y-3">
      {/* Collection Tag / Category Line */}
      <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase text-bone-white/40">
        <span>THE ADDICT</span>
        <span>{"//"}</span>
        {product.collection ? (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="hover:text-bone-white transition-colors"
          >
            {collectionName}
          </LocalizedClientLink>
        ) : (
          <span>{collectionName}</span>
        )}
      </div>

      {/* Main Product Title */}
      <h1
        className="text-3xl sm:text-4xl lg:text-5xl font-light !text-white text-white uppercase tracking-tight leading-tight"
        style={{ color: "#FFFFFF" }}
        data-testid="product-title"
      >
        {product.title}
      </h1>

      {/* Subtitle if available */}
      {product.subtitle && (
        <p className="text-xs sm:text-sm text-bone-white/60 font-light tracking-wide uppercase">
          {product.subtitle}
        </p>
      )}

      {/* Live Status Badge */}
      <div className="flex items-center gap-2 pt-1">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400">
          IN STOCK // READY FOR DISPATCH
        </span>
      </div>
    </div>
  )
}

export default ProductInfo
