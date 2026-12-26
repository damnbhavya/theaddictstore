"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { Locale } from "@lib/data/locales"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Menu01Icon,
  Cancel01Icon,
  Home01Icon,
  Store01Icon,
  UserIcon,
  FavouriteIcon,
  ShoppingBag01Icon,
  ArrowRight02Icon,
  DeliveryTruck01Icon,
} from "@hugeicons/core-free-icons"
import { usePathname } from "next/navigation"

const SideMenuItems = [
  { name: "Home", href: "/", icon: Home01Icon },
  { name: "Store", href: "/store", icon: Store01Icon },
  { name: "Account", href: "/account", icon: UserIcon },
  { name: "Wishlist", href: "/account/wishlist", icon: FavouriteIcon },
  { name: "Cart", href: "/cart", icon: ShoppingBag01Icon },
]

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Close side menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div className="relative">
      {/* ── HAMBURGER BUTTON ── */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open mobile navigation menu"
        data-testid="nav-menu-button"
        className="w-10 h-10 -ml-2 flex items-center justify-center text-bone-white/80 hover:text-bone-white transition-colors focus:outline-none cursor-pointer"
      >
        <HugeiconsIcon icon={Menu01Icon} size={22} />
      </button>

      {/* ── MOBILE DRAWER OVERLAY ── */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] pointer-events-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              data-testid="side-menu-backdrop"
            />

            {/* Sliding Drawer Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="absolute inset-y-0 left-0 w-[88vw] max-w-[340px] bg-[#0B0B0D] border-r border-bone-white/10 flex flex-col justify-between p-6 shadow-2xl overflow-y-auto"
              data-testid="nav-menu-popup"
            >
              {/* Drawer Top Header */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-bone-white/10">
                  <div>
                    <h2 className="text-lg font-light text-bone-white tracking-widest uppercase">
                      THE ADDICT STORE
                    </h2>
                    <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mt-0.5">
                      CONTEMPORARY STREETWEAR
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="w-9 h-9 border border-bone-white/15 hover:border-bone-white bg-bone-white/5 flex items-center justify-center text-bone-white transition-colors cursor-pointer"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={18} />
                  </button>
                </div>

                {/* Nav Links List */}
                <nav className="mt-6 flex flex-col gap-2.5">
                  {SideMenuItems.map((item) => {
                    const pathSegments = pathname?.split("/") || []
                    const pathWithoutCountry = "/" + pathSegments.slice(2).join("/")
                    const normalizedPath =
                      pathWithoutCountry === "/"
                        ? "/"
                        : pathWithoutCountry.replace(/\/$/, "")

                    const isActive =
                      normalizedPath === item.href ||
                      (item.href !== "/" && normalizedPath.startsWith(item.href))

                    return (
                      <LocalizedClientLink
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        data-testid={`${item.name.toLowerCase()}-link`}
                        className={`group flex items-center justify-between px-4 py-3.5 border transition-all text-xs font-mono tracking-widest uppercase ${
                          isActive
                            ? "bg-bone-white/10 text-white border-bone-white/30 font-medium"
                            : "bg-bone-white/[0.02] border-bone-white/10 text-bone-white/80 hover:bg-bone-white/10 hover:text-bone-white"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <motion.div
                            key={isActive ? `side-active-${item.name}-${pathname}` : `side-inactive-${item.name}`}
                            animate={
                              isActive
                                ? { scale: [1, 1.3, 0.95, 1.05, 1], rotate: [0, -8, 6, -3, 0] }
                                : { scale: 1, rotate: 0 }
                            }
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="flex items-center justify-center shrink-0"
                          >
                            <HugeiconsIcon
                              icon={item.icon}
                              size={18}
                              className={isActive ? "text-white" : "text-bone-white/60"}
                            />
                          </motion.div>
                          <span>{item.name}</span>
                        </div>
                        <HugeiconsIcon
                          icon={ArrowRight02Icon}
                          size={14}
                          className={`transition-transform ${
                            isActive
                              ? "text-ink-black"
                              : "text-bone-white/30 group-hover:translate-x-1 group-hover:text-bone-white/60"
                          }`}
                        />
                      </LocalizedClientLink>
                    )
                  })}
                </nav>
              </div>

              {/* Drawer Bottom Info & Support */}
              <div className="pt-6 border-t border-bone-white/10 mt-6 flex flex-col gap-4">
                <div className="p-3 bg-bone-white/[0.03] border border-bone-white/10">
                  <div className="flex items-center gap-2 text-bone-white/80 text-[11px] font-mono uppercase mb-1">
                    <HugeiconsIcon icon={DeliveryTruck01Icon} size={14} className="text-emerald-400" />
                    <span>PAN-INDIA DISPATCH</span>
                  </div>
                  <p className="text-[10px] text-bone-white/50 leading-relaxed font-mono">
                    Free shipping on prepaid orders. 7-day complimentary size exchange policy.
                  </p>
                </div>

                <div className="text-[10px] font-mono text-bone-white/40 flex flex-col gap-1">
                  <span>NEED ASSISTANCE?</span>
                  <a
                    href="mailto:support@theaddict.store"
                    className="text-bone-white/80 hover:text-bone-white transition-colors"
                  >
                    support@theaddict.store
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SideMenu
