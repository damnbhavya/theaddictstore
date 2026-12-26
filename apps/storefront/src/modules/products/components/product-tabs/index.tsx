"use client"

import { useState } from "react"
import { HttpTypes } from "@medusajs/types"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown02Icon } from "@hugeicons/core-free-icons"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const [openTab, setOpenTab] = useState<string | null>("description")

  const tabs = [
    {
      id: "description",
      index: "01",
      label: "PRODUCT DETAILS & FIT",
      content: <DescriptionTab product={product} />,
    },
    {
      id: "details",
      index: "02",
      label: "GARMENT SPECIFICATIONS",
      content: <ProductDetailsTab product={product} />,
    },
    {
      id: "shipping",
      index: "03",
      label: "SHIPPING & DISPATCH",
      content: <ShippingTab />,
    },
    {
      id: "returns",
      index: "04",
      label: "7-DAY SIZE EXCHANGES",
      content: <ReturnsTab />,
    },
  ]

  return (
    <div className="w-full">
      <div className="flex flex-col mb-8">
        <span
          className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase mb-2"
          style={{ color: "rgba(255, 255, 255, 0.4)" }}
        >
          DOCUMENTATION
        </span>
        <h2
          className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight"
          style={{ color: "#FFFFFF" }}
        >
          PIECE DETAILS & SPECIFICATIONS
        </h2>
      </div>

      <div className="flex flex-col border-t border-bone-white/10 divide-y divide-bone-white/10">
        {tabs.map((tab) => {
          const isOpen = openTab === tab.id
          return (
            <div key={tab.id} className="transition-colors">
              <button
                type="button"
                onClick={() => setOpenTab(isOpen ? null : tab.id)}
                className="flex items-center justify-between w-full py-6 text-left group cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="text-xs font-mono tracking-widest !text-white/40 uppercase"
                    style={{ color: 'rgba(255, 255, 255, 0.4)' }}
                  >
                    {tab.index}
                  </span>
                  <span
                    className="text-sm sm:text-base font-normal !text-white uppercase tracking-wider transition-colors"
                    style={{ color: '#FFFFFF' }}
                  >
                    {tab.label}
                  </span>
                </div>
                <HugeiconsIcon
                  icon={ArrowDown02Icon}
                  size={18}
                  color="rgba(255, 255, 255, 0.6)"
                  className={`transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className="grid transition-all duration-300 ease-in-out"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                }}
              >
                <div className="overflow-hidden">
                  <div className="pb-8 pt-2">
                    {tab.content}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const DescriptionTab = ({ product }: ProductTabsProps) => {
  return (
    <div className="text-sm !text-white/80 font-light leading-relaxed whitespace-pre-line max-w-3xl" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
      {product.description ||
        "Constructed with meticulous attention to tailoring, structured weight, and everyday durability. Designed in limited production runs for The Addict Store."}
    </div>
  )
}

const ProductDetailsTab = ({ product }: ProductTabsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm max-w-4xl">
      <div className="border border-bone-white/10 p-4 bg-ink-black/40">
        <span className="font-mono text-[10px] tracking-widest !text-white/40 uppercase block mb-1" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
          FABRIC / MATERIAL
        </span>
        <span className="!text-white text-xs font-normal uppercase tracking-wider" style={{ color: '#FFFFFF' }}>
          {product.material || "100% HEAVYWEIGHT COTTON TWILL"}
        </span>
      </div>

      <div className="border border-bone-white/10 p-4 bg-ink-black/40">
        <span className="font-mono text-[10px] tracking-widest !text-white/40 uppercase block mb-1" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
          ORIGIN
        </span>
        <span className="!text-white text-xs font-normal uppercase tracking-wider" style={{ color: '#FFFFFF' }}>
          {product.origin_country || "CRAFTED IN INDIA"}
        </span>
      </div>

      <div className="border border-bone-white/10 p-4 bg-ink-black/40">
        <span className="font-mono text-[10px] tracking-widest !text-white/40 uppercase block mb-1" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
          SILHOUETTE / FIT
        </span>
        <span className="!text-white text-xs font-normal uppercase tracking-wider" style={{ color: '#FFFFFF' }}>
          OVERSIZED STREETWEAR FIT
        </span>
      </div>

      <div className="border border-bone-white/10 p-4 bg-ink-black/40">
        <span className="font-mono text-[10px] tracking-widest !text-white/40 uppercase block mb-1" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
          CARE INSTRUCTIONS
        </span>
        <span className="!text-white text-xs font-normal uppercase tracking-wider" style={{ color: '#FFFFFF' }}>
          COLD WASH &bull; LINE DRY &bull; DO NOT BLEACH
        </span>
      </div>
    </div>
  )
}

const ShippingTab = () => {
  return (
    <div className="text-xs sm:text-sm !text-white/70 font-light leading-relaxed max-w-3xl space-y-2" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
      <p>
        Orders are processed and dispatched within 24 to 48 business hours from our central distribution hub.
      </p>
      <p>
        Estimated transit time is 3 to 5 business days for metro areas across India. Live tracking information is delivered via SMS and email immediately upon carrier handover.
      </p>
    </div>
  )
}

const ReturnsTab = () => {
  return (
    <div className="text-xs sm:text-sm !text-white/70 font-light leading-relaxed max-w-3xl space-y-2" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
      <p>
        We offer a 7-day hassle-free size exchange window from the date of confirmed delivery.
      </p>
      <p>
        Items must be unworn, unwashed, and retained in their original packaging with security tags intact. Simply initiate an exchange through your account portal or reach out directly to support.
      </p>
    </div>
  )
}

export default ProductTabs
