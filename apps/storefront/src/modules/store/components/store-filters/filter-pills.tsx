"use client"

import { usePathname } from "next/navigation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"

export default function FilterPills({
  categories,
}: {
  categories?: HttpTypes.StoreProductCategory[] | null
}) {
  const pathname = usePathname() || ""

  // Check if any category is matched in the current pathname
  const hasActiveCategory = Boolean(
    categories?.some((c) => pathname.includes(`/categories/${c.handle}`))
  )

  // ALL PIECES is active only when not inside a specific category
  const isAllActive =
    (pathname.endsWith("/store") ||
      pathname.endsWith("/store/") ||
      pathname === "/store") ||
    !hasActiveCategory

  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
      <LocalizedClientLink
        href="/store"
        className={clx(
          "px-4 py-2.5 border text-xs font-normal uppercase tracking-wider whitespace-nowrap transition-colors duration-200 cursor-pointer",
          isAllActive
            ? "border-bone-white bg-bone-white !text-ink-black text-ink-black font-medium"
            : "border-bone-white/20 bg-ink-black text-bone-white/70 hover:border-bone-white hover:text-bone-white"
        )}
      >
        ALL PIECES
      </LocalizedClientLink>

      {categories &&
        categories.map((c) => {
          const isCategoryActive = pathname.includes(`/categories/${c.handle}`)

          return (
            <LocalizedClientLink
              key={c.id}
              href={`/categories/${c.handle}`}
              className={clx(
                "px-4 py-2.5 border text-xs font-normal uppercase tracking-wider whitespace-nowrap transition-colors duration-200 cursor-pointer",
                isCategoryActive
                  ? "border-bone-white bg-bone-white !text-ink-black text-ink-black font-medium"
                  : "border-bone-white/20 bg-ink-black text-bone-white/70 hover:border-bone-white hover:text-bone-white"
              )}
            >
              {c.name}
            </LocalizedClientLink>
          )
        })}
    </div>
  )
}
