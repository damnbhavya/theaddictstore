"use client"

import React, { useState } from "react"
import { useParams, usePathname } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  UserIcon,
  PackageIcon,
  Location01Icon,
  FavouriteIcon,
  Logout01Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { signout } from "@lib/data/customer"

type Props = {
  customer: HttpTypes.StoreCustomer | null
}

const AccountNav = ({ customer }: Props) => {
  const route = usePathname()
  const { countryCode } = useParams() as { countryCode: string }
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const handleLogout = async () => {
    await signout(countryCode)
  }

  const navItems = [
    {
      href: "/account",
      label: "OVERVIEW",
      icon: UserIcon,
      testId: "profile-link",
      exact: true,
    },
    {
      href: "/account/orders",
      label: "ORDERS",
      icon: PackageIcon,
      testId: "orders-link",
    },
    {
      href: "/account/addresses",
      label: "ADDRESSES",
      icon: Location01Icon,
      testId: "addresses-link",
    },
    {
      href: "/account/profile",
      label: "PROFILE",
      icon: UserIcon,
      testId: "profile-settings-link",
    },
    {
      href: "/account/wishlist",
      label: "WISHLIST",
      icon: FavouriteIcon,
      testId: "wishlist-link",
    },
  ]

  const isCurrentActive = (itemHref: string, exact?: boolean) => {
    const cleanRoute = route.replace(`/${countryCode}`, "") || "/"
    if (exact) {
      return cleanRoute === itemHref
    }
    return cleanRoute.startsWith(itemHref)
  }

  return (
    <div className="w-full">
      {/* ── MOBILE NAVIGATION: Segmented Horizontal Ribbon ── */}
      <div className="block lg:hidden mb-6" data-testid="mobile-account-nav">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {navItems.map((item) => {
            const active = isCurrentActive(item.href, item.exact)
            return (
              <LocalizedClientLink
                key={item.href}
                href={item.href}
                data-testid={item.testId}
                className={`flex items-center gap-2 px-4 py-2.5 shrink-0 text-xs font-mono tracking-wider uppercase border transition-all duration-200 select-none ${
                  active
                    ? "bg-bone-white text-ink-black border-bone-white font-medium shadow-sm"
                    : "bg-ink-black/60 text-bone-white/70 border-bone-white/10 hover:text-bone-white hover:border-bone-white/30"
                }`}
              >
                <HugeiconsIcon icon={item.icon} size={15} />
                <span>{item.label.split(" ")[0]}</span>
              </LocalizedClientLink>
            )
          })}

          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            data-testid="logout-button"
            className="flex items-center gap-2 px-4 py-2.5 shrink-0 text-xs font-mono tracking-wider uppercase border border-red-500/30 text-red-400/80 hover:text-red-300 hover:border-red-400 bg-red-950/20 transition-all select-none cursor-pointer"
          >
            <HugeiconsIcon icon={Logout01Icon} size={15} />
            <span>LOGOUT</span>
          </button>
        </div>
      </div>

      {/* ── DESKTOP NAVIGATION: Architectural Sidebar ── */}
      <div className="hidden lg:flex flex-col gap-y-6" data-testid="account-nav">
        {/* Member Info */}
        <div className="border border-bone-white/10 bg-ink-black/40 p-4">
          <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
            ACCOUNT
          </span>
          <span className="text-sm font-normal text-bone-white uppercase tracking-wider truncate block">
            {customer?.first_name} {customer?.last_name}
          </span>
          <span className="text-[11px] font-mono text-bone-white/50 truncate block mt-0.5">
            {customer?.email}
          </span>
        </div>

        {/* Links Menu */}
        <nav className="flex flex-col border border-bone-white/10 divide-y divide-bone-white/10 bg-ink-black/60">
          {navItems.map((item, idx) => {
            const active = isCurrentActive(item.href, item.exact)
            return (
              <LocalizedClientLink
                key={item.href}
                href={item.href}
                data-testid={item.testId}
                className={`group flex items-center justify-between p-4 transition-all duration-200 select-none ${
                  active
                    ? "bg-bone-white text-ink-black font-medium"
                    : "text-bone-white/70 hover:text-bone-white hover:bg-bone-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-mono tracking-widest ${active ? "text-ink-black/50" : "text-bone-white/30"}`}>
                    0{idx + 1}
                  </span>
                  <HugeiconsIcon
                    icon={item.icon}
                    size={16}
                    className={active ? "text-ink-black" : "text-bone-white/50 group-hover:text-bone-white"}
                  />
                  <span className="text-xs font-mono tracking-widest uppercase">
                    {item.label}
                  </span>
                </div>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={14}
                  className={`transition-transform duration-200 ${
                    active ? "translate-x-0.5 text-ink-black" : "opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
                  }`}
                />
              </LocalizedClientLink>
            )
          })}

          {/* Logout Action */}
          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            data-testid="logout-button"
            className="group flex items-center justify-between p-4 text-xs font-mono tracking-widest uppercase text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors w-full text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono tracking-widest text-red-400/40">
                0{navItems.length + 1}
              </span>
              <HugeiconsIcon icon={Logout01Icon} size={16} className="text-red-400" />
              <span>LOG OUT</span>
            </div>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={14}
              className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform"
            />
          </button>
        </nav>
      </div>

      {/* ── LOGOUT CONFIRMATION MODAL ── */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-ink-black border border-bone-white/20 p-6 sm:p-8 max-w-md w-full flex flex-col items-center text-center shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-bone-white/5 border border-bone-white/10 flex items-center justify-center text-bone-white mb-4">
              <HugeiconsIcon icon={Logout01Icon} size={22} />
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-bone-white uppercase tracking-tight mb-2">
              LOG OUT?
            </h3>
            <p className="text-xs sm:text-sm text-bone-white/70 font-light leading-relaxed mb-6">
              Are you sure you want to log out of your account?
            </p>
            <div className="flex w-full gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 h-12 bg-transparent border border-bone-white/20 hover:border-bone-white text-bone-white font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 h-12 bg-red-500/90 hover:bg-red-500 text-white font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                LOG OUT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AccountNav
