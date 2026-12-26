"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function AnimatedLogo() {
  return (
    <LocalizedClientLink
      href="/"
      data-testid="nav-store-link"
      className="flex items-center !text-white text-white"
      style={{ color: "#FFFFFF" }}
    >
      <span
        className="text-xs sm:text-sm md:text-base lg:text-lg font-light tracking-[0.14em] sm:tracking-[0.2em] !text-white text-white uppercase select-none transition-opacity hover:opacity-80 font-sans whitespace-nowrap"
        style={{ color: "#FFFFFF" }}
      >
        THE ADDICT STORE
      </span>
    </LocalizedClientLink>
  )
}
