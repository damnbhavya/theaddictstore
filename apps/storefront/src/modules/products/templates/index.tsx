import React, { Suspense } from "react"
import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import ProductReviews from "@modules/products/components/product-reviews"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <div className="bg-ink-black text-bone-white min-h-screen pt-28 sm:pt-32 md:pt-36 pb-20">
      <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        {/* Editorial Breadcrumbs */}
        <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-8">
          <LocalizedClientLink href="/" className="hover:text-bone-white transition-colors">
            HOME
          </LocalizedClientLink>
          <span>/</span>
          <LocalizedClientLink href="/store" className="hover:text-bone-white transition-colors">
            STORE
          </LocalizedClientLink>
          {product.collection && (
            <>
              <span>/</span>
              <LocalizedClientLink
                href={`/collections/${product.collection.handle}`}
                className="hover:text-bone-white transition-colors"
              >
                {product.collection.title}
              </LocalizedClientLink>
            </>
          )}
          <span>/</span>
          <span className="text-bone-white truncate max-w-[200px] sm:max-w-none">
            {product.title}
          </span>
        </div>

        {/* Hero Section: Editorial Asymmetrical Split */}
        <div
          className="w-full flex flex-col lg:flex-row lg:items-start gap-10 xl:gap-16 pb-20"
          data-testid="product-container"
        >
          {/* Left Column: Cinematic Image Gallery */}
          <div className="w-full lg:w-[56%] xl:w-[58%]">
            <ImageGallery images={images} thumbnail={product.thumbnail} />
          </div>

          {/* Right Column: Sticky Purchase Panel */}
          <div className="w-full lg:w-[44%] xl:w-[42%] lg:sticky lg:top-28 flex flex-col gap-y-8">
            <ProductInfo product={product} />
            <ProductOnboardingCta />

            <Suspense
              fallback={
                <ProductActions
                  disabled={true}
                  product={product}
                  region={region}
                />
              }
            >
              <ProductActionsWrapper id={product.id} region={region} />
            </Suspense>
          </div>
        </div>

        {/* Below the Fold: Product Specifications & Documentation */}
        <div className="w-full py-16 border-t border-bone-white/10">
          <ProductTabs product={product} />
        </div>

        {/* Reviews Section */}
        <div className="w-full py-16 border-t border-bone-white/10">
          <ProductReviews productId={product.id} />
        </div>

        {/* Complete The Fit / Related Products */}
        <div
          className="w-full py-16 border-t border-bone-white/10"
          data-testid="related-products-container"
        >
          <Suspense fallback={<SkeletonRelatedProducts />}>
            <RelatedProducts product={product} countryCode={countryCode} />
          </Suspense>
        </div>

        {/* Bottom Brand Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-16 border-t border-bone-white/10 text-center md:text-left">
          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2" style={{ color: "rgba(255, 255, 255, 0.4)" }}>
              01 &bull; MATERIAL
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2" style={{ color: "#FFFFFF" }}>
              RAW TEXTURED DENIM
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
              Engineered with heavyweight cotton twill built to hold its structured silhouette through years of wear.
            </p>
          </div>

          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2" style={{ color: "rgba(255, 255, 255, 0.4)" }}>
              02 &bull; LOGISTICS
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2" style={{ color: "#FFFFFF" }}>
              PAN-INDIA EXPRESS
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
              Express dispatch with end-to-end tracked delivery to all serviceable pin codes across India.
            </p>
          </div>

          <div>
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2" style={{ color: "rgba(255, 255, 255, 0.4)" }}>
              03 &bull; COMMITMENT
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2" style={{ color: "#FFFFFF" }}>
              7-DAY SIZE EXCHANGES
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
              Hassle-free size replacement support so your fit is guaranteed to sit just right.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTemplate
