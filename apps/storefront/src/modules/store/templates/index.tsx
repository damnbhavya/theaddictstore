import { Suspense } from "react"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreFilters from "@modules/store/components/store-filters"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="flex flex-col pt-28 sm:pt-32 md:pt-36 pb-20 w-full px-6 sm:px-10 md:px-16 lg:px-20 bg-ink-black text-bone-white min-h-screen">
      <div className="w-full max-w-[1920px] mx-auto">
        {/* Top Header / Breadcrumbs */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-4">
            <LocalizedClientLink href="/" className="hover:text-bone-white transition-colors">
              HOME
            </LocalizedClientLink>
            <span>/</span>
            <span className="text-bone-white">STORE</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1
                data-testid="store-page-title"
                className="text-4xl sm:text-5xl md:text-6xl font-light text-bone-white uppercase tracking-tight leading-none"
              >
                ALL PRODUCTS
              </h1>
              <p className="text-xs sm:text-sm text-bone-white/60 font-light tracking-[0.2em] uppercase mt-3">
                DENIM FOR THE ONES WHO CAN&apos;T LET GO &bull; THE ADDICT &bull; STREETWEAR ESSENTIALS
              </p>
            </div>
          </div>
        </div>

        {/* Toolbar: Category Pills (Left) & Sort Dropdown (Right) */}
        <div className="border-y border-bone-white/10 py-4 my-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 overflow-hidden">
            <Suspense fallback={<div className="h-10 bg-ink-black animate-pulse" />}>
              <StoreFilters />
            </Suspense>
          </div>

          <div className="shrink-0 flex items-center justify-end">
            <RefinementList sortBy={sort} />
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className="w-full mt-6">
          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              countryCode={countryCode}
            />
          </Suspense>
        </div>

        {/* Bottom Store Brand Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 pt-16 border-t border-bone-white/10 text-center md:text-left">
          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              01 &bull; MATERIAL
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              RAW TEXTURED DENIM
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              Engineered with heavyweight cotton twill built to hold its structured silhouette through years of wear.
            </p>
          </div>

          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              02 &bull; LOGISTICS
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              PAN-INDIA EXPRESS
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              Express dispatch with end-to-end tracked delivery to all serviceable pin codes across India.
            </p>
          </div>

          <div>
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              03 &bull; ASSURANCE
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              7-DAY SIZE EXCHANGES
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              If the fit isn&apos;t 100% right, exchange for your preferred size within 7 days of delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
