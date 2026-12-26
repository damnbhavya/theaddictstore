import { Suspense } from "react"

import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import { HugeiconsIcon } from "@hugeicons/react"
import { ShoppingBag01Icon } from "@hugeicons/core-free-icons"

import NavLinks from "./nav-links"
import NavWrapper from "./nav-wrapper"
import AnimatedLogo from "./animated-logo"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <NavWrapper>
      {/* Mobile Hamburger */}
      <div className="w-10 shrink-0 flex lg:hidden items-center">
        <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
      </div>

      {/* Logo (Centered on mobile, Left on desktop) */}
      <div className="flex-1 min-w-0 flex items-center justify-center lg:justify-start lg:flex-none text-white">
        <AnimatedLogo />
      </div>

      {/* Right Side Items */}
      <div className="w-10 shrink-0 lg:w-auto lg:flex-1 flex items-center justify-end gap-4 md:gap-6 font-normal text-bone-white text-xs md:text-sm font-medium">
        <div className="hidden lg:flex items-center gap-4">
          <NavLinks />
        </div>

        <div className="flex items-center">
          <Suspense
            fallback={
              <LocalizedClientLink
                className="relative flex items-center justify-center p-2 lg:px-3 lg:py-1.5 lg:gap-2 st text-xs md:text-sm font-normal uppercase tracking-wider transition-colors text-bone-white hover:text-bone-white"
                href="/cart"
                data-testid="nav-cart-link"
                aria-label="Cart"
              >
                <HugeiconsIcon icon={ShoppingBag01Icon} size={20} />
                <span className="hidden lg:inline">Cart (0)</span>
              </LocalizedClientLink>
            }
          >
            <div className="st transition-colors overflow-hidden flex items-center">
              <CartButton />
            </div>
          </Suspense>
        </div>
      </div>
    </NavWrapper>
  )
}
