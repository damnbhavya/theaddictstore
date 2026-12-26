"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Mail01Icon, InstagramIcon } from "@hugeicons/core-free-icons"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full bg-ink-black text-bone-white border-t border-bone-white/10 pt-16 sm:pt-20 pb-12">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-bone-white/10">
          {/* Brand Info (Cols 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xl sm:text-2xl font-extralight tracking-widest text-bone-white uppercase select-none font-[family-name:var(--font-outfit)] block">
                THE ADDICT STORE
              </span>
              <p className="text-xs sm:text-sm text-bone-white/60 font-light mt-4 max-w-md leading-relaxed tracking-wide">
                DENIM FOR THE ONES WHO CAN&apos;T LET GO. HIGH-CONTRAST STREETWEAR ESSENTIALS BUILT TO OUTLAST THE HYPE.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-2">
              <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase">
                PAN-INDIA DELIVERY &bull; WORLDWIDE STANDARDS
              </span>
            </div>
          </div>

          {/* Navigation Links: Collections & Store (Cols 6-8) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <span className="text-xs font-light text-bone-white/40 tracking-[0.25em] uppercase block">
              THE DROPS
            </span>
            <ul className="flex flex-col gap-3 text-xs sm:text-sm font-light tracking-wider">
              <li>
                <LocalizedClientLink
                  href="/store"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  All Products
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/store"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  The Chapters
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/store"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  Baggy Denim
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/store"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  Streetwear Essentials
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Customer Care & Info (Cols 9-10) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <span className="text-xs font-light text-bone-white/40 tracking-[0.25em] uppercase block">
              ACCOUNT
            </span>
            <ul className="flex flex-col gap-3 text-xs sm:text-sm font-light tracking-wider">
              <li>
                <LocalizedClientLink
                  href="/account"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  My Profile
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/account/orders"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  Orders
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/account/wishlist"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  Wishlist
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/cart"
                  className="text-bone-white/70 hover:text-bone-white transition-colors uppercase"
                >
                  Cart
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Connect & Socials (Cols 11-12) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <span className="text-xs font-light text-bone-white/40 tracking-[0.25em] uppercase block">
              STAY LOCKED IN
            </span>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:support@theaddict.store"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-normal text-bone-white/70 hover:text-bone-white transition-colors uppercase tracking-wider group"
              >
                <HugeiconsIcon icon={Mail01Icon} size={16} />
                <span>EMAIL SUPPORT</span>
              </a>
              <a
                href="https://www.instagram.com/theaddict.store"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-normal text-bone-white/70 hover:text-bone-white transition-colors uppercase tracking-wider group"
              >
                <HugeiconsIcon icon={InstagramIcon} size={16} />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs font-light text-bone-white/50 tracking-wider">
          <p className="uppercase">
            &copy; {year} THE ADDICT STORE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6 uppercase">
            <span>REFUSE TO BLEND IN</span>
            <span>&bull;</span>
            <span>BUILT DIFFERENT</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
